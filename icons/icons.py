from PIL import Image, ImageDraw, ImageFont, ImageFilter
S=1024
F="/usr/share/fonts/truetype/noto/NotoKufiArabic-Bold.ttf"
def grad(c1,c2,diag=True):
    im=Image.new("RGB",(S,S));px=im.load()
    for y in range(S):
        for x in range(S):
            t=(x+y)/(2*S) if diag else y/S
            px[x,y]=tuple(int(c1[i]+(c2[i]-c1[i])*t) for i in range(3))
    return im
def rr(im,r=230):
    m=Image.new("L",(S,S),0);ImageDraw.Draw(m).rounded_rectangle((0,0,S-1,S-1),r,fill=255)
    o=Image.new("RGBA",(S,S),(0,0,0,0));o.paste(im,(0,0),m);return o
def text(d,s,xy,size,fill):
    f=ImageFont.truetype(F,size);d.text(xy,s,font=f,fill=fill,anchor="mm",direction="rtl",language="ar")
def shadow(im,draw_fn,off=14,blur=18):
    sh=Image.new("RGBA",(S,S),(0,0,0,0));draw_fn(ImageDraw.Draw(sh),(0,0,0,90))
    sh=sh.filter(ImageFilter.GaussianBlur(blur));o=Image.new("RGBA",(S,S),(0,0,0,0));o.paste(sh,(0,off));return Image.alpha_composite(im,o)
# 1: blue, ascending steps with flag
def i1():
    b=rr(grad((30,64,175),(14,165,233)))
    def st(d,c):
        for i in range(4):
            x0=190+i*160;top=700-i*125
            d.rounded_rectangle((x0,top,x0+150,780),22,fill=c)
    b=shadow(b,lambda d,c:st(d,c))
    d=ImageDraw.Draw(b)
    cols=[(186,230,253),(125,211,252),(255,255,255),(250,204,21)]
    for i in range(4):
        x0=190+i*160;top=700-i*125
        d.rounded_rectangle((x0,top,x0+150,780),22,fill=cols[i])
    d.line((705,230,705,130),fill="white",width=14);d.polygon([(712,130),(800,160),(712,195)],fill=(250,204,21))
    return b
# 2: green circle badge with Arabic خطوة
def i2():
    b=rr(grad((6,95,70),(52,211,153),False))
    d=ImageDraw.Draw(b)
    d.ellipse((140,140,884,884),fill=(255,255,255,235))
    text(d,"خطوة",(512,470),250,(6,95,70,255))
    d.rounded_rectangle((330,650,694,672),11,fill=(250,176,5,255))
    d.text((512,775),"KHATWA",font=ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",70),fill=(6,95,70,255),anchor="mm")
    return b
# 3: dark purple, big white K as steps + sparkle
def i3():
    b=rr(grad((49,16,110),(168,85,247)))
    d=ImageDraw.Draw(b)
    f=ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",620)
    d.text((470,450),"K",font=f,fill="white",anchor="mm")
    for i in range(3):
        x=700+i*85;y=770-i*60
        d.rounded_rectangle((x-35,y,x+35,830),14,fill=(250,204,21))
    text(d,"خطوة",(340,820),130,(255,255,255,255))
    return b
ims=[i1(),i2(),i3()]
for i,m in enumerate(ims,1): m.save(f"icon{i}.png")
W=3*560+4*60;sheet=Image.new("RGB",(W,780),(245,246,250));d=ImageDraw.Draw(sheet)
for i,m in enumerate(ims):
    x=60+i*(560+60);sheet.paste(m.resize((560,560),Image.LANCZOS),(x,50),m.resize((560,560),Image.LANCZOS))
    sm=m.resize((96,96),Image.LANCZOS);sheet.paste(sm,(x+232,640),sm)
    d.text((x+280,610),str(i+1-1+1),font=ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",44),fill=(30,30,50),anchor="mm")
sheet.save("khatwa-icons.png")
