"""Camera moves on the table shot (the take's third set-up, from the whip pan at 26.4 s to the end), asked for by Batu:
"zooming in n stuff, cool camera movement". The moves are digital (the take is 1080x1920, so every zoom enlarges it), done on the
decoded YUV 4:2:0 planes with Lanczos and sub-pixel precision (no stepping), with real motion blur on the fast moves (the frame is
averaged over sub-frame positions, a 180-degree shutter). Frames with no move are passed through byte for byte. Zoom stays at or
under about 1.5x so the picture stays sharp enough.
The take was filmed mirrored (the front camera: the Hippo books read backwards), so it is flipped back first, in the decode (an
exact swap of pixels, nothing re-sampled). All coordinates here are in the flipped frame.

  26.4  the whip pan lands and the camera carries on into a push-in onto her (1.0 -> 1.22)
  then  a slow drift in while she talks about the placement test
  33.4  "26" a punch in, 33.8 "27" a second punch in
  35.7  "2-оос 6 цагийн" a pull back and slide, so the table and the books come into the frame
  38.6  a slow push in again
  43.8  "будаа болгоод өгье" a crash zoom onto her (1.5x) with a short shake, then it holds

Use (from the project folder, with $LIB/.venv/bin/python):
  tools/camera.py still <frame> <out.jpg>        one frame of the take with the camera move (for the style frames)
  tools/camera.py preview <t0> <t1> <out.mp4>    the take from t0 to t1 s with the moves, sound as it is (a movement test)
  tools/camera.py pipe                           all frames: raw yuv420p on stdout (for tools/composite.sh)
"""
import os, sys, math, subprocess
import numpy as np, cv2

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, 'src', 'take.mov')
W, H, FPS, N = 1080, 1920, 30, 1362
FACE = (515, 990)                       # her face in the table shot (flipped source pixels); head top ~865, the books ~(615, 1570)

def ease_out(p): return 1 - (1 - p) ** 3
def ease_io(p): return 4 * p ** 3 if p < 0.5 else 1 - (-2 * p + 2) ** 3 / 2
def lin(p): return p

# keyframes: (time s, zoom, centre x, centre y, easing into this key). The centre is the source point put at the frame's middle.
def fc(z, oy=1070, ox=540):             # centre that puts her face at output (ox, oy) at zoom z
    return FACE[0] - (ox - 540) / z, FACE[1] - (oy - 960) / z
KEYS = [
    (26.40, 1.00, 540, 960, lin),
    (27.40, 1.22, *fc(1.22), ease_out),     # the whip's energy carries into a push-in
    (33.36, 1.30, *fc(1.30, 1060), ease_io),
    (33.58, 1.38, *fc(1.38, 1050), ease_out),   # "26"
    (33.80, 1.38, *fc(1.38, 1050), lin),
    (34.02, 1.46, *fc(1.46, 1040, 535), ease_out),   # "27"
    (35.62, 1.48, *fc(1.48, 1040, 535), lin),
    (36.40, 1.16, *fc(1.16, 1010, 610), ease_io),   # "2-оос 6 цагийн": pull back and slide
    (41.70, 1.30, *fc(1.30, 1060, 560), ease_io),   # a slow push in
    (43.78, 1.34, *fc(1.34, 1060, 545), ease_io),
    (43.96, 1.50, *fc(1.50, 1085, 540), ease_out),  # "будаа": the crash zoom
    (45.40, 1.53, *fc(1.53, 1085, 540), lin),
]
SHAKE = (43.96, 0.45, 7.0)               # start, length, pixels

def cam(t):
    """(zoom, cx, cy) at time t (seconds of the take)."""
    if t < KEYS[0][0]: return 1.0, 540.0, 960.0
    for (t0, z0, x0, y0, _), (t1, z1, x1, y1, e) in zip(KEYS, KEYS[1:]):
        if t <= t1:
            p = e((t - t0) / (t1 - t0))
            z = z0 * (z1 / z0) ** p                                   # zoom moves evenly in log space
            x, y = x0 + (x1 - x0) * p, y0 + (y1 - y0) * p
            break
    else:
        z, x, y = KEYS[-1][1:4]
    a, d, amp = SHAKE
    if a <= t < a + d:
        u = (t - a) / d; k = amp * (1 - u) ** 2 / z
        x += k * math.sin(t * 71); y += k * math.cos(t * 53)
    # never show past the edge of the take
    x = min(max(x, 540 / z), W - 540 / z); y = min(max(y, 960 / z), H - 960 / z)
    return z, x, y

def matrix(z, x, y):
    """Affine map from source to output luma pixels: the source point (x, y) goes to the frame's middle, scaled by z."""
    return np.array([[z, 0, 540 - z * x], [0, z, 960 - z * y]], np.float64)

def moved(t):
    z, x, y = cam(t)
    return abs(z - 1) > 1e-4 or abs(x - 540) > 1e-3 or abs(y - 960) > 1e-3

def warp_plane(p, samples):
    acc = None
    for (z, x, y) in samples:
        w = cv2.warpAffine(p, matrix(z, x, y), (W, H), flags=cv2.INTER_LANCZOS4, borderMode=cv2.BORDER_REFLECT).astype(np.float32)
        acc = w if acc is None else acc + w
    return np.clip(acc / len(samples) + 0.5, 0, 255).astype(np.uint8)

def process(buf, n):
    """One raw yuv420p frame (bytes) of the take, frame n -> the frame with the camera move."""
    t = n / FPS
    if not moved(t) and not moved(t + 0.5 / FPS) and not moved(t - 0.5 / FPS): return buf
    # motion blur: the corners' travel across a 180-degree shutter decides how many sub-frame samples to average
    a, b = cam(t - 0.25 / FPS), cam(t + 0.25 / FPS)
    def corner(c): z, x, y = c; return np.array([z * (0 - x) + 540, z * (0 - y) + 960])
    travel = np.abs(corner(a) - corner(b)).max()
    k = 1 if travel < 1.5 else min(9, int(math.ceil(travel / 1.5)) | 1)
    samples = [cam(t + (i / (k - 1) - 0.5) * 0.5 / FPS) for i in range(k)] if k > 1 else [cam(t)]
    f = np.frombuffer(buf, np.uint8)
    Y = f[:W * H].reshape(H, W); U = f[W * H:W * H * 5 // 4].reshape(H // 2, W // 2); V = f[W * H * 5 // 4:].reshape(H // 2, W // 2)
    out = [warp_plane(Y, samples)]
    for P in (U, V):
        # chroma: the same move at half scale (sample positions follow the plane's own grid)
        acc = None
        for (z, x, y) in samples:
            M = np.array([[z, 0, 270 - z * x / 2], [0, z, 480 - z * y / 2]], np.float64)
            w = cv2.warpAffine(P, M, (W // 2, H // 2), flags=cv2.INTER_LANCZOS4, borderMode=cv2.BORDER_REFLECT).astype(np.float32)
            acc = w if acc is None else acc + w
        out.append(np.clip(acc / len(samples) + 0.5, 0, 255).astype(np.uint8))
    return b''.join(o.tobytes() for o in out)

def decode(t0=None, t1=None):
    cmd = ['ffmpeg', '-nostdin', '-loglevel', 'error']
    if t0 is not None: cmd += ['-ss', f'{t0:.4f}']
    cmd += ['-i', SRC]
    if t1 is not None: cmd += ['-t', f'{t1 - t0:.4f}']
    cmd += ['-map', '0:v', '-vf', 'hflip', '-f', 'rawvideo', '-pix_fmt', 'yuv420p', '-']   # flipped back (it was filmed mirrored)
    return subprocess.Popen(cmd, stdout=subprocess.PIPE)

FB = W * H * 3 // 2
if __name__ == '__main__':
    mode = sys.argv[1]
    if mode == 'still':
        n = int(sys.argv[2]); out = sys.argv[3]
        p = decode(n / FPS - 0.001, n / FPS + 0.02); buf = p.stdout.read(FB); p.wait()
        f = np.frombuffer(process(buf, n), np.uint8)
        rgb = cv2.cvtColor(f.reshape(H * 3 // 2, W), cv2.COLOR_YUV2BGR_I420)
        cv2.imwrite(out, rgb, [cv2.IMWRITE_JPEG_QUALITY, 94])
    elif mode in ('preview', 'pipe'):
        if mode == 'preview':
            t0, t1, out = float(sys.argv[2]), float(sys.argv[3]), sys.argv[4]
            n0 = int(round(t0 * FPS)); p = decode(n0 / FPS, t1)
            enc = subprocess.Popen(['ffmpeg', '-nostdin', '-loglevel', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'yuv420p', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
                                    '-ss', f'{n0 / FPS:.4f}', '-t', f'{t1 - n0 / FPS:.4f}', '-i', SRC, '-map', '0:v', '-map', '1:a', '-c:v', 'libx264', '-preset', 'medium', '-crf', '14',
                                    '-pix_fmt', 'yuv420p', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-c:a', 'aac', '-b:a', '256k', '-shortest', '-movflags', '+faststart', out], stdin=subprocess.PIPE)
            sink = enc.stdin
        else:
            n0 = 0; p = decode(); sink = sys.stdout.buffer
        n = n0
        while True:
            buf = p.stdout.read(FB)
            if len(buf) < FB: break
            sink.write(process(buf, n)); n += 1
        sink.close(); p.wait()
        if mode == 'preview': enc.wait(); print(out, n - n0, 'frames', file=sys.stderr)
