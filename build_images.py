"""Optimise original DriveGo images -> dist/assets/img (webp, responsive sizes)."""
from PIL import Image
import os
RAW='img/raw';OUT='dist/assets/img'
os.makedirs(OUT,exist_ok=True)
def save(name,out,widths,q=78):
    im=Image.open(f'{RAW}/{name}')
    im=im.convert('RGBA') if im.mode in('P','RGBA','LA') else im.convert('RGB')
    for w in widths:
        i=im if im.width<=w else im.resize((w,round(im.height*w/im.width)),Image.LANCZOS)
        i.save(f'{OUT}/{out}-{i.width}.webp','WEBP',quality=q,method=6)
# cars (full photos): 900 + 480
cars={'lacetti-1':'image-1.png','lacetti-2':'image-2-1.png','lacetti-3':'image-3.png','lacetti-4':'image-4.png','lacetti-card':'image.png',
'aveo-red-1':'image-1.jpg','aveo-red-2':'image-2.jpg','aveo-red-3':'image-3-1.jpg','aveo-red-4':'image-4-1.jpg','aveo-red-5':'image.jpg',
'aveo-blue-1':'image-1-1.png','aveo-blue-2':'image-2-3.png','aveo-blue-3':'image-6.png',
'lanos-1':'image-1-1.jpg','lanos-2':'image-2-1.jpg','lanos-3':'image-3-2.jpg','lanos-4':'image-5.jpg','lanos-5':'image-6.jpg'}
for k,v in cars.items(): save(v,k,[900,480])
# backgrounds
for k,v in {'bg-home':'mainpage-bg.jpg','bg-city':'bg-first-section.jpg','bg-rent':'rentcar-bg-1section-compress.webp','bg-taxi':'cabdriver-bg-sec1-compress.webp','bg-movers':'section2-bg.webp','bg-road':'footer_bg-compress.webp'}.items(): save(v,k,[1920,960],72)
# banners / slides / misc
save('banner-cab-driver.webp','banner-cab',[1920,960],80); save('banner-cab-driver__mob.webp','banner-cab-mob',[900,450],80)
save('slide1-ua.jpg','slide-engine',[1415,800],78); save('slide2-ua.jpg','slide-chassis',[1415,800],78)
save('what-to-know-when-hiring-movers.jpg','movers',[600],80)

save('icon-bg-img-lp-1.png','key',[820],80)
for k,v in {'truck-box':'img-2.png','truck-van':'img-mers-3.jpg','truck-dump':'imggrmysor-4.png'}.items(): save(v,k,[198],90)
# STO services (300px sources)
sto={'sto-paint':'car_painting.jpg','sto-radiator':'cleaning-radiatora-pechki.png','sto-ac':'air-conditioning-re-gas-1.png','sto-atf':'lzQDZf0B9FcsLZvYjhDLp_DgoiU-960.jpg','sto-oil':'a1.jpg','sto-diag':'a2.jpg','sto-fluids':'a3.jpg','sto-filters':'a4.jpg','sto-engine':'g02-1.jpg','sto-alternator':'g01-1.jpg','sto-gearbox':'g05-1.jpg','sto-brakes':'g04-1.jpg','sto-steering':'g03-1.jpg','sto-injectors':'injector-1.jpg','sto-computer':'Betterimage.ai_1743706103846.jpeg','sto-electric':'a2-1.jpg','sto-gbo':'ustanovka-gbo-foto-1.jpg','sto-tyres':'g07.jpg'}
for k,v in sto.items(): save(v,k,[300],82)
# logo: dark + white variants, favicon
lg=Image.open(f'{RAW}/logo-removebg-preview.png').convert('RGBA')
lg.save(f'{OUT}/logo.png',optimize=True)
w=lg.copy();px=w.load()
for y in range(w.height):
    for x in range(w.width):
        r,g,b,a=px[x,y];px[x,y]=(255,255,255,a)
w.save(f'{OUT}/logo-white.png',optimize=True)
fv=Image.open(f'{RAW}/DriveGo-favicon-1.png').convert('RGBA');print('favicon',fv.size)
fv.resize((64,64),Image.LANCZOS).save(f'{OUT}/favicon-64.png');fv.resize((180,180),Image.LANCZOS).save(f'{OUT}/apple-touch-icon.png')
for f in ['footer-icon-clock.png','footer-icon-location.png']: pass
