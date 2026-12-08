"""Optional delivery-asset regeneration: pip install Pillow fonttools brotli.
Original artwork and credentials are never overwritten. Inspect before accepting.
"""
from pathlib import Path
from PIL import Image
from fontTools.ttLib import TTFont
scene_delivery = Path('assets/scenes/delivery')
scene_delivery.mkdir(exist_ok=True)
for source in ('assets/scenes/desk-canonical-margin-extended.webp',
               'assets/scenes/phase3a/open-labels-clean.webp',
               'assets/scenes/phase3a/object-bed.webp'):
    path = Path(source)
    Image.open(path).save(scene_delivery / path.name, 'WEBP', quality=92, method=6)
credential_delivery = Path('assets/certifications/delivery')
credential_delivery.mkdir(exist_ok=True)
for path in Path('assets/certifications').glob('*.png'):
    image = Image.open(path)
    image.thumbnail((320, 280))
    image.save(credential_delivery / (path.stem.strip().replace(' ', '-').lower() + '.webp'), 'WEBP', quality=90, method=6)
font = TTFont('assets/fonts/Inter-Variable.ttf')
font.flavor = 'woff2'
font.save('assets/fonts/Inter-Variable.woff2')
