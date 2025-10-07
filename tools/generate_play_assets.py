from PIL import Image, ImageDraw, ImageFont
import os

out = 'public/play-assets'
os.makedirs(out, exist_ok=True)

# create a feature graphic 1024x500
img = Image.new('RGB',(1024,500),'#0c0b10')
d = ImageDraw.Draw(img)
try:
    fnt = ImageFont.truetype('arial.ttf',48)
except:
    fnt = ImageFont.load_default()
d.text((40,200),'Compagnon TP',font=fnt,fill='#fbbf24')
img.save(os.path.join(out,'feature_graphic_1024x500.png'))

# create 512 icon
img = Image.new('RGBA',(512,512),'#fbbf24')
d = ImageDraw.Draw(img)
d.rectangle((60,60,452,452),fill='#0c0b10')
d.text((120,220),'CTP',font=fnt,fill='#ffffff')
img.save(os.path.join(out,'icon_512.png'))

print('Play Store assets generated to',out)
