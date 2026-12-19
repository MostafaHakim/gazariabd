from PIL import Image
import glob, os

logos = {'logo': 480, 'logog': 480, 'logo2': 256}

for f in glob.glob('src/assets/*.*'):
    if f.endswith(('.svg', '.webp', 'hero.png')):
        continue
    name = os.path.splitext(os.path.basename(f))[0]
    im = Image.open(f)
    w = logos.get(name, 1600)
    if im.width > w:
        im = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
    q = 90 if name in logos else 80
    im = im.convert('RGBA' if im.mode in ('RGBA', 'P') else 'RGB')
    im.save(f'src/assets/{name}.webp', 'WEBP', quality=q, method=6)
    print('done:', name)