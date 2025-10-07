from PIL import Image, ImageDraw, ImageFont, ImageFilter
import os

# Output directory inside the project
out_dir = os.path.join(os.getcwd(), 'public', 'brand')
os.makedirs(out_dir, exist_ok=True)

# Colors
BLACK = (12, 12, 12, 255)
AMBER = (247, 206, 70, 255)  # amber/yellow
WHITE = (245, 245, 245, 255)
GRAY = (32, 32, 32, 255)

def rounded_rect(draw, xy, radius, fill):
    x0, y0, x1, y1 = xy
    draw.rounded_rectangle([x0, y0, x1, y1], radius=radius, fill=fill)

def draw_helmet(draw, cx, cy, size, color):
    # Simple construction helmet icon (stylized)
    w = size
    h = int(size*0.62)
    x0 = cx - w//2
    y0 = cy - h//2
    x1 = cx + w//2
    y1 = cy + h//2

    # dome
    draw.pieslice([x0, y0, x1, y0 + int(h*1.2)], 0, 180, fill=color)
    # brim
    brim_h = int(h*0.22)
    draw.rectangle([x0, y0 + int(h*0.6), x1, y0 + int(h*0.6) + brim_h], fill=color)
    # strap line
    draw.rectangle([x0 + int(w*0.2), y0 + int(h*0.75), x1 - int(w*0.2), y0 + int(h*0.82)], fill=BLACK)

def make_icon_png(size=512, filename="tp_smart_icon_512.png"):
    img = Image.new("RGBA", (size, size), BLACK)
    draw = ImageDraw.Draw(img)

    # subtle vignette
    vignette = Image.new("L", (size, size), 0)
    vd = ImageDraw.Draw(vignette)
    vd.ellipse([int(size*0.1), int(size*0.1), int(size*0.9), int(size*0.9)], fill=255)
    vignette = vignette.filter(ImageFilter.GaussianBlur(radius=size//12))
    img = Image.composite(img, Image.new("RGBA", (size, size), GRAY), vignette.convert("L"))

    draw = ImageDraw.Draw(img)
    # Helmet
    draw_helmet(draw, size//2, int(size*0.45), int(size*0.56), AMBER)

    # TP text
    try:
        font = ImageFont.truetype("DejaVuSans-Bold.ttf", size//4)
    except:
        font = ImageFont.load_default()
    text = "TP"
    tw, th = draw.textbbox((0,0), text, font=font)[2:]
    draw.text(((size - tw)//2, int(size*0.68)), text, font=font, fill=WHITE)

    path = os.path.join(out_dir, filename)
    img.save(path)
    return path

def make_splash(w, h, filename):
    img = Image.new("RGBA", (w, h), BLACK)
    draw = ImageDraw.Draw(img)

    # gradient-ish overlay
    grad = Image.new("L", (w, h), 0)
    gd = ImageDraw.Draw(grad)
    gd.rectangle([0,0,w,h], fill=100)
    gd.ellipse([int(-0.2*w), int(-0.4*h), int(0.8*w), int(0.6*h)], fill=200)
    grad = grad.filter(ImageFilter.GaussianBlur(radius=min(w,h)//10))
    overlay = Image.new("RGBA", (w, h), AMBER)
    overlay.putalpha(grad)
    img = Image.alpha_composite(img, overlay)

    draw = ImageDraw.Draw(img)
    # central card
    pad = int(min(w,h)*0.06)
    rounded_rect(draw, (pad, pad, w-pad, h-pad), radius=int(min(w,h)*0.04), fill=(0,0,0,160))

    # helmet large
    helm_size = int(min(w,h)*0.25)
    draw_helmet(draw, w//2, int(h*0.40), helm_size, AMBER)

    # title
    try:
        title_font = ImageFont.truetype("DejaVuSans-Bold.ttf", int(min(w,h)*0.09))
        sub_font = ImageFont.truetype("DejaVuSans.ttf", int(min(w,h)*0.035))
    except:
        title_font = ImageFont.load_default()
        sub_font = ImageFont.load_default()
    title = "Compagnon TP"
    tw, th = draw.textbbox((0,0), title, font=title_font)[2:]
    draw.text(((w - tw)//2, int(h*0.62)), title, font=title_font, fill=WHITE)

    subtitle = "Votre assistant chantier (BTP)"
    stw, sth = draw.textbbox((0,0), subtitle, font=sub_font)[2:]
    draw.text(((w - stw)//2, int(h*0.62)+th+10), subtitle, font=sub_font, fill=(230,230,230,255))

    path = os.path.join(out_dir, filename)
    img.convert("RGB").save(path, quality=95)
    return path

if __name__ == '__main__':
    icon_png = make_icon_png()

    # Create ICO with multiple sizes
    ico_sizes = [16, 24, 32, 48, 64, 128, 256]
    base = Image.open(icon_png)
    icons = [base.resize((s, s), Image.LANCZOS) for s in ico_sizes]
    ico_path = os.path.join(out_dir, "tp_smart_icon.ico")
    base.save(ico_path, sizes=[(s, s) for s in ico_sizes])

    # Create splash screens
    # Create splash screens
    splash_1280 = make_splash(1280, 720, "tp_smart_splash_1280x720.jpg")
    splash_2732 = make_splash(2732, 2732, "tp_smart_splash_2732x2732.jpg")

    # Generate Android mipmap sizes
    android_dir = os.path.join(os.getcwd(), 'android_assets')
    os.makedirs(android_dir, exist_ok=True)
    mipmap_sizes = {
        'mipmap-mdpi': 48,
        'mipmap-hdpi': 72,
        'mipmap-xhdpi': 96,
        'mipmap-xxhdpi': 144,
        'mipmap-xxxhdpi': 192,
    }
    for name, size in mipmap_sizes.items():
        p = os.path.join(out_dir, f'tp_smart_icon_{name}_{size}.png')
        base.resize((size, size), Image.LANCZOS).save(p)

    # Generate iOS icon sizes (app icon set)
    ios_dir = os.path.join(os.getcwd(), 'ios_assets')
    os.makedirs(ios_dir, exist_ok=True)
    ios_sizes = [20, 29, 40, 60, 76, 83.5, 1024]
    for s in ios_sizes:
        size = int(s if s >= 1 else 0)
        p = os.path.join(out_dir, f'tp_smart_icon_ios_{int(s)}.png')
        # for retina variations we multiply by 3 for safety
        base.resize((int(s*3), int(s*3)), Image.LANCZOS).save(p)

    # Copy several sizes into src-tauri/icons for Tauri bundle
    tauri_icons_dir = os.path.join(os.getcwd(), 'src-tauri', 'icons')
    os.makedirs(tauri_icons_dir, exist_ok=True)
    for s in [32, 128, 256, 512]:
        dest = os.path.join(tauri_icons_dir, f'icon_{s}x{s}.png')
        base.resize((s, s), Image.LANCZOS).save(dest)

    # Also save Tauri expected filenames (legacy names)
    # 32x32, 128x128, 128x128@2x (use 256 as @2x) and icon.ico
    small32 = base.resize((32, 32), Image.LANCZOS)
    small32.save(os.path.join(tauri_icons_dir, '32x32.png'))
    small128 = base.resize((128, 128), Image.LANCZOS)
    small128.save(os.path.join(tauri_icons_dir, '128x128.png'))
    # 128@2x -> 256
    base.resize((256, 256), Image.LANCZOS).save(os.path.join(tauri_icons_dir, '128x128@2x.png'))
    # icon.ico: copy the ICO created in public/brand
    try:
        ico_src = ico_path
        ico_dest = os.path.join(tauri_icons_dir, 'icon.ico')
        from shutil import copyfile
        copyfile(ico_src, ico_dest)
    except Exception:
        pass

    # Create a simple JSON manifest
    manifest = {
        'icons': {
            'icon_32': 'src-tauri/icons/icon_32x32.png',
            'icon_128': 'src-tauri/icons/icon_128x128.png',
            'icon_256': 'src-tauri/icons/icon_256x256.png',
            'icon_512': 'public/brand/tp_smart_icon_512.png'
        },
        'splash': {
            '1280x720': 'public/brand/tp_smart_splash_1280x720.jpg'
        }
    }
    import json
    with open(os.path.join(out_dir, 'brand_manifest.json'), 'w', encoding='utf-8') as f:
        json.dump(manifest, f, indent=2)

    print('Generated:', icon_png, ico_path, splash_1280, splash_2732)

    # --- Generate Android mipmap folders under android_res/mipmap-*/
    android_res_root = os.path.join(os.getcwd(), 'android_res')
    mipmap_map = {
        'mipmap-mdpi': 48,
        'mipmap-hdpi': 72,
        'mipmap-xhdpi': 96,
        'mipmap-xxhdpi': 144,
        'mipmap-xxxhdpi': 192,
    }
    for folder, size in mipmap_map.items():
        path_dir = os.path.join(android_res_root, folder)
        os.makedirs(path_dir, exist_ok=True)
        img_path = os.path.join(path_dir, 'ic_launcher.png')
        base.resize((size, size), Image.LANCZOS).save(img_path)

    # Adaptive icon: put foreground/background in mipmap-anydpi-v26
    adaptive_dir = os.path.join(android_res_root, 'mipmap-anydpi-v26')
    os.makedirs(adaptive_dir, exist_ok=True)
    # foreground 432x432 recommended, background full color
    fg = base.resize((432, 432), Image.LANCZOS)
    fg.save(os.path.join(adaptive_dir, 'ic_launcher_foreground.png'))
    # background: simple amber square
    bg = Image.new('RGBA', (108, 108), AMBER)
    bg.save(os.path.join(adaptive_dir, 'ic_launcher_background.png'))

    # Copy android_res into an expected path if android/ exists
    android_dir_candidate = os.path.join(os.getcwd(), 'android', 'app', 'src', 'main', 'res')
    if os.path.isdir(os.path.join(os.getcwd(), 'android')):
        # copy files into project android res (best-effort)
        from shutil import copy2
        for folder in mipmap_map.keys():
            src = os.path.join(android_res_root, folder, 'ic_launcher.png')
            dst_dir = os.path.join(android_dir_candidate, folder)
            os.makedirs(dst_dir, exist_ok=True)
            copy2(src, os.path.join(dst_dir, 'ic_launcher.png'))
        # adaptive
        dst_adaptive = os.path.join(android_dir_candidate, 'mipmap-anydpi-v26')
        os.makedirs(dst_adaptive, exist_ok=True)
        copy2(os.path.join(adaptive_dir, 'ic_launcher_foreground.png'), os.path.join(dst_adaptive, 'ic_launcher_foreground.png'))
        copy2(os.path.join(adaptive_dir, 'ic_launcher_background.png'), os.path.join(dst_adaptive, 'ic_launcher_background.png'))

    # --- Generate iOS AppIcon.appiconset under ios_appicon/AppIcon.appiconset
    ios_appicon_root = os.path.join(os.getcwd(), 'ios_appicon', 'AppIcon.appiconset')
    os.makedirs(ios_appicon_root, exist_ok=True)

    # List of required icons for iOS (size, scale)
    ios_icons = [
        (20, 1), (20, 2), (20, 3),
        (29, 1), (29, 2), (29, 3),
        (40, 1), (40, 2), (40, 3),
        (60, 2), (60, 3),
        (76, 1), (76, 2),
        (83.5, 2),
        (1024, 1)
    ]

    images_json = []
    for size, scale in ios_icons:
        px = int(round(size * scale))
        name = f"icon_{int(size)}@{scale}x.png" if size != 83.5 else f"icon_83.5@{scale}x.png"
        path_img = os.path.join(ios_appicon_root, name)
        # generate at px x px; for non-integer base sizes use rounded
        base.resize((px, px), Image.LANCZOS).save(path_img)
        images_json.append({
            'size': str(size),
            'idiom': 'iphone',
            'filename': name,
            'scale': f"{scale}x"
        })

    contents = {
        'images': images_json,
        'info': { 'version': 1, 'author': 'xcode' }
    }
    import json
    with open(os.path.join(ios_appicon_root, 'Contents.json'), 'w', encoding='utf-8') as f:
        json.dump(contents, f, indent=2)

    # If an iOS Xcode project exists, attempt to copy
    ios_project_assets = os.path.join(os.getcwd(), 'ios', 'App', 'Assets.xcassets', 'AppIcon.appiconset')
    if os.path.isdir(os.path.join(os.getcwd(), 'ios')):
        from shutil import copy2, copytree
        # copy generated appiconset files
        for fname in os.listdir(ios_appicon_root):
            copy2(os.path.join(ios_appicon_root, fname), os.path.join(ios_project_assets, fname))

