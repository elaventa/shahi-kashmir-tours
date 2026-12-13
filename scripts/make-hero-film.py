"""
Stitch the hero clips into seamless looping films with soft dissolves (needs ffmpeg + Python 3).

Put source clips in public/video/raw/1.mp4 ... (landscape, in order) and public/video/raw/v/1.mp4 ... (vertical),
adjust the in-points below if needed, then run:   python scripts/make-hero-film.py
Outputs public/video/hero-film-1080p.mp4, hero-film-720p.mp4, hero-film-vertical.mp4 (+ posters).
The last clip dissolves back into the first and the film is trimmed so the loop has no visible jump.
"""
import subprocess, sys
import os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
R = os.path.join(ROOT, 'public', 'video', 'raw') + os.sep
OUT = os.path.join(ROOT, 'public', 'video') + os.sep
SEG, F = 6.5, 1.5
MAXRATE, BUF = '3M', '6M'
def build(files, ins, W, H, out, crf, fps=30):
    global MAXRATE, BUF
    MAXRATE, BUF = RATES.get((W,H), ('3M','6M'))
    clips = list(zip(files, ins)) + [(files[0], ins[0])]   # repeat first clip to close the loop
    args = ['ffmpeg','-y','-v','error','-stats']
    for f, s in clips:
        dur = SEG + F + 0.5
        args += ['-ss', str(s), '-t', str(dur), '-i', R + f]
    flt = []
    for k in range(len(clips)):
        flt.append(f'[{k}:v]scale={W}:{H}:force_original_aspect_ratio=increase,crop={W}:{H},fps={fps},format=yuv420p,setsar=1,setpts=PTS-STARTPTS[v{k}]')
    prev, off = '[v0]', 0.0
    for k in range(1, len(clips)):
        off += SEG - F
        flt.append(f'{prev}[v{k}]xfade=transition=fade:duration={F}:offset={off:.3f}[x{k}]'); prev = f'[x{k}]'
    end = off + F          # first clip fully back
    flt.append(f'{prev}trim=start={F}:end={end:.3f},setpts=PTS-STARTPTS[out]')
    args += ['-filter_complex', ';'.join(flt), '-map', '[out]', '-an', '-c:v', 'libx264', '-preset', 'slow',
             '-crf', str(crf), '-maxrate', MAXRATE, '-bufsize', BUF, '-profile:v', 'high', '-pix_fmt', 'yuv420p', '-g', str(fps*2), '-movflags', '+faststart', out]
    subprocess.run(args, check=True)
    subprocess.run(['ffmpeg','-y','-v','error','-ss','0','-i',out,'-frames:v','1','-q:v','3',out.replace('.mp4','-poster.jpg')], check=True)
RATES = {(1920,1080): ('3.2M','6.4M'), (1280,720): ('1.6M','3.2M'), (810,1440): ('1.9M','3.8M')}
mode = sys.argv[1] if len(sys.argv) > 1 else 'all'
L = (['1.mp4','2.mp4','3.mp4','4.mp4','5.mp4'], [0.5, 1.0, 0.5, 8.0, 2.0])
def run(mode):
  if mode == 'land':
    build(*L, 1920, 1080, OUT + 'hero-film-1080p.mp4', 26)
  elif mode == 'land720':
    build(*L, 1280, 720, OUT + 'hero-film-720p.mp4', 26)
  else:
    build(['v/1.mp4','v/2.mp4','v/3.mp4'], [0.3, 0.3, 0.5], 810, 1440, OUT + 'hero-film-vertical.mp4', 26)

for m in (['land','land720','vert'] if mode == 'all' else [mode]):
    run(m)
    print('done', m)
