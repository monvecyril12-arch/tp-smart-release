import os
from PIL import Image, ImageDraw, ImageFont

ASSETS = [
    ("feature_graphic_1024x500.png", (1024, 500), "TP Smart", "#0c0b10", "#fbbf24"),
    ("splash_tp_smart_1080x1920.png", (1080, 1920), "TP Smart", "#0c0b10", "#fbbf24"),
    # Also create assets labelled for Compagnon TP
    ("feature_graphic_1024x500_compagnon.png", (1024, 500), "Compagnon TP", "#0c0b10", "#fbbf24"),
    ("splash_compagnon_tp_1080x1920.png", (1080, 1920), "Compagnon TP", "#0c0b10", "#fbbf24"),
    ("bg-texture-noise.png", (1024, 1024), None, None, None),
]

BRAND_DIR = os.path.join(os.getcwd(), "public", "brand")
PUBLIC_DIR = os.path.join(os.getcwd(), "public")
os.makedirs(BRAND_DIR, exist_ok=True)
os.makedirs(PUBLIC_DIR, exist_ok=True)

def make_feature_graphic(filename, size, title, bg, accent):
    img = Image.new("RGB", size, bg)
    draw = ImageDraw.Draw(img)
    font_size = int(size[1]*0.5)
    try:
        font = ImageFont.truetype("arial.ttf", font_size)
    except:
        font = ImageFont.load_default()
    bbox = draw.textbbox((0,0), title, font=font)
    w, h = bbox[2]-bbox[0], bbox[3]-bbox[1]
    draw.text(((size[0]-w)//2, (size[1]-h)//2), title, font=font, fill=accent)
    img.save(os.path.join(BRAND_DIR, filename))

def make_splash(filename, size, title, bg, accent):
    img = Image.new("RGB", size, bg)
    draw = ImageDraw.Draw(img)
    font_size = int(size[1]*0.08)
    try:
        font = ImageFont.truetype("arial.ttf", font_size)
    except:
        font = ImageFont.load_default()
    bbox = draw.textbbox((0,0), title, font=font)
    w, h = bbox[2]-bbox[0], bbox[3]-bbox[1]
    draw.text(((size[0]-w)//2, int(size[1]*0.4)), title, font=font, fill=accent)
    img.save(os.path.join(BRAND_DIR, filename))

def make_noise_texture(filename, size):
    import numpy as np
    arr = (np.random.rand(size[1], size[0]) * 255).astype('uint8')
    img = Image.fromarray(arr, mode='L')
    img.save(os.path.join(PUBLIC_DIR, filename))

def main():
    make_feature_graphic(*ASSETS[0])
    make_splash(*ASSETS[1])
    # Pour la texture, ne passer que filename et size
    make_noise_texture(ASSETS[2][0], ASSETS[2][1])
    print("Assets générés dans public/brand/ et public/")

if __name__ == "__main__":
    main()
