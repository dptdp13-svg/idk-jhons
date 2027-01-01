"""Paints the 64x32 armour textures for one hero: layer 1 (mask, suit, boots) and layer 2 (leggings)."""
import zlib
from PIL import Image, ImageDraw

CLEAR = (0, 0, 0, 0)

def rgba(h):
    return tuple(int(h[i:i + 2], 16) for i in (1, 3, 5)) + (255,)

def shade(c, f):
    return tuple(max(0, min(255, int(v * f))) for v in c[:3]) + (255,)

# head gear and torso cut that suit each hero; anyone not listed gets one picked from their id
HEADS = ["visor", "goggles", "cowl", "hood", "crest", "band", "domino"]
CUTS = ["chevron", "split", "sash", "plates", "stripes", "yoke", "circuit"]
HEAD_FOR = {"lanternfox": "ears", "cragwolf": "ears", "razorpelt": "ears", "bramble": "crown", "ashregent": "crown",
            "pyrrha": "visor", "sunsmith": "visor", "warforge": "crest", "brassbound": "goggles", "gearfist": "goggles",
            "kestrel": "goggles", "sparrow": "goggles", "nightjar": "hood", "gravewalker": "hood", "hexley": "hood",
            "lastward": "crest", "zephyrking": "crown", "riftqueen": "crown", "anviladisa": "band", "tinkerjack": "goggles"}
CUT_FOR = {"boulderheart": "plates", "ironquill": "plates", "obsidia": "plates", "lastward": "plates", "warforge": "plates",
           "colossa": "chevron", "voltcourier": "circuit", "threadrunner": "circuit", "anviladisa": "yoke",
           "tidewarden": "stripes", "eclipsa": "split", "tempest": "split", "patchwork": "split", "ricochet": "sash"}

def pick(table, options, hero, salt):
    return table.get(hero["id"]) or options[zlib.crc32((salt + hero["id"]).encode()) % len(options)]

def box(d, x, y, w, h, c):
    d.rectangle([x, y, x + w - 1, y + h - 1], fill=c)

def depth(img, faces):
    """Light from above, darker edges and a faint weave, so flat colour reads as a costume."""
    px = img.load()
    for fx, fy, w, h in faces:
        for x in range(fx, fx + w):
            for y in range(fy, fy + h):
                c = px[x, y]
                if not c[3]:
                    continue
                f = 1.12 - 0.26 * (y - fy) / max(1, h - 1)
                if x in (fx, fx + w - 1):
                    f *= 0.86
                f *= 1.035 if (x * 3 + y * 5) % 7 == 0 else 0.97 if (x + y * 3) % 5 == 0 else 1
                px[x, y] = shade(c, f)

def head(d, hero, p, s, a):
    style = pick(HEAD_FOR, HEADS, hero, "head")
    dark = shade(p, .55)
    box(d, 8, 0, 8, 8, p); box(d, 16, 0, 8, 8, dark); box(d, 0, 8, 32, 8, p)
    front = lambda x, y, w, h, c: box(d, 8 + x, 8 + y, w, h, c)
    sides = lambda y, h, c: (box(d, 0, 8 + y, 8, h, c), box(d, 16, 8 + y, 16, h, c))
    face = lambda y, h: front(1, y, 6, h, CLEAR)
    if style == "visor":
        front(1, 2, 6, 3, shade(a, .65)); front(1, 2, 6, 1, a); front(2, 3, 2, 1, (255, 255, 255, 255))
        front(2, 6, 4, 2, dark); front(3, 6, 2, 1, s); sides(3, 1, s); box(d, 11, 0, 2, 8, s)
    elif style == "goggles":
        face(5, 3); sides(3, 1, dark); front(0, 3, 8, 1, dark)
        for x in (1, 5):
            front(x, 2, 2, 3, s); front(x, 3, 2, 1, a)
        box(d, 10, 0, 4, 8, s)
    elif style == "cowl":
        face(5, 2); front(0, 2, 8, 2, dark); front(1, 3, 2, 1, a); front(5, 3, 2, 1, a)
        front(3, 0, 2, 3, s); box(d, 11, 0, 2, 8, s); sides(6, 2, s)
    elif style == "hood":
        face(2, 5); front(1, 2, 6, 2, shade(p, .3)); front(2, 3, 1, 1, a); front(5, 3, 1, 1, a)
        front(0, 0, 8, 1, s); front(0, 1, 1, 7, s); front(7, 1, 1, 7, s); box(d, 24, 13, 8, 3, dark)
    elif style == "crest":
        face(4, 3); front(0, 3, 8, 1, s); front(3, 3, 2, 2, s); front(3, 0, 2, 3, a); box(d, 11, 0, 2, 8, a)
        box(d, 27, 8, 2, 6, a); sides(5, 1, s); front(1, 4, 1, 1, dark); front(6, 4, 1, 1, dark)
    elif style == "ears":
        face(4, 3); front(0, 0, 2, 3, s); front(6, 0, 2, 3, s); front(0, 1, 1, 2, a); front(7, 1, 1, 2, a)
        front(1, 3, 2, 1, dark); front(5, 3, 2, 1, dark); front(2, 6, 4, 2, CLEAR); sides(7, 1, s)
    elif style == "crown":
        face(3, 4); front(0, 2, 8, 1, a)
        for x in (0, 2, 5, 7):
            front(x, 0, 1, 2, a)
        front(3, 1, 2, 1, s); sides(2, 1, a); box(d, 24, 10, 8, 1, a); sides(3, 5, shade(p, .75))
    elif style == "band":
        face(0, 7); front(0, 0, 8, 2, s); front(0, 1, 8, 1, a); sides(0, 2, s); sides(2, 6, CLEAR)
        box(d, 24, 8, 8, 2, s); box(d, 24, 10, 8, 6, CLEAR); box(d, 8, 0, 8, 8, CLEAR); box(d, 27, 10, 2, 4, s)
    else:  # domino
        face(5, 2); face(1, 2); front(0, 3, 8, 2, s); front(1, 3, 2, 1, a); front(5, 3, 2, 1, a)
        box(d, 10, 0, 4, 8, s); sides(3, 1, s)

def torso(d, hero, p, s, a):
    cut = pick(CUT_FOR, CUTS, hero, "cut")
    dark, light = shade(p, .68), shade(p, 1.25)
    box(d, 20, 16, 8, 4, p); box(d, 16, 20, 24, 12, p)
    box(d, 16, 20, 4, 12, dark); box(d, 28, 20, 4, 12, dark)
    for bx in (20, 32):  # the same cut on front and back
        front = lambda x, y, w, h, c: box(d, bx + x, 20 + y, w, h, c)
        if cut == "chevron":
            for i in range(4):
                front(i, i, 1, 2, s); front(7 - i, i, 1, 2, s)
        elif cut == "split":
            front(4, 0, 4, 9, s); front(3, 0, 1, 9, a)
        elif cut == "sash":
            for i in range(8):
                front(i, i, 1, 2, s); front(i, i + 2, 1, 1, a) if i < 7 else None
        elif cut == "plates":
            front(0, 0, 3, 4, s); front(5, 0, 3, 4, s); front(0, 3, 8, 1, dark)
            for y in (5, 7):
                front(1, y, 2, 1, light); front(5, y, 2, 1, light); front(0, y + 1, 8, 1, dark)
        elif cut == "stripes":
            for x in (1, 6):
                front(x, 0, 1, 9, s)
            front(0, 6, 8, 1, a)
        elif cut == "yoke":
            front(0, 0, 8, 3, s); front(1, 3, 6, 1, s); front(0, 4, 8, 1, a)
        else:  # circuit
            front(1, 0, 1, 4, a); front(2, 3, 2, 1, a); front(6, 0, 1, 6, a); front(4, 5, 2, 1, a); front(1, 7, 3, 1, a)
        front(3, 0, 2, 1, dark)  # collar
        front(0, 9, 8, 2, shade(s, .6)); front(0, 11, 8, 1, dark)  # belt
        front(3, 9, 2, 2, a)
    box(d, 16, 29, 4, 2, shade(s, .6)); box(d, 28, 29, 4, 2, shade(s, .6))

def paint(hero, emblems):
    p, s, a = (rgba(c) for c in hero["colors"])
    one = Image.new("RGBA", (64, 32), CLEAR)
    two = one.copy()
    d = ImageDraw.Draw(one)
    head(d, hero, p, s, a)
    torso(d, hero, p, s, a)
    # emblem on a dark badge so it stands out over any cut
    art = emblems[hero["emblem"]]
    badge = shade(p, .45) if sum(a[:3]) > 300 else (236, 236, 232, 255)
    box(d, 21, 21, 6, 7, badge)
    for y, row in enumerate(art):
        for x, dot in enumerate(row):
            if dot == "#":
                one.putpixel((21 + x, 22 + y), a)
    # arms: shoulder pads, sleeves, gauntlets
    box(d, 44, 16, 4, 4, s); box(d, 48, 16, 4, 4, shade(s, .6)); box(d, 40, 20, 16, 12, p)
    box(d, 40, 20, 16, 3, s); box(d, 40, 23, 16, 1, shade(s, .6))
    box(d, 40, 27, 16, 5, shade(s, .8)); box(d, 40, 27, 16, 1, a); box(d, 45, 29, 2, 2, a)
    # boots with a cuff and a thick sole
    box(d, 8, 16, 4, 4, shade(s, .4)); box(d, 0, 26, 16, 6, s); box(d, 0, 26, 16, 1, a)
    box(d, 0, 31, 16, 1, shade(s, .4)); box(d, 5, 28, 2, 2, shade(s, .65))
    # leggings: side stripe, knee pads, hips
    e = ImageDraw.Draw(two)
    box(e, 4, 16, 4, 4, shade(p, .6)); box(e, 0, 20, 16, 12, shade(p, .82))
    box(e, 1, 20, 2, 12, s); box(e, 9, 20, 2, 12, s)
    box(e, 4, 25, 4, 3, shade(s, .75)); box(e, 5, 25, 2, 1, a)
    box(e, 16, 28, 24, 4, shade(p, .82)); box(e, 16, 28, 24, 1, shade(s, .6)); box(e, 23, 28, 2, 2, a)
    depth(one, [(8, 8, 8, 8), (0, 8, 8, 8), (16, 8, 8, 8), (24, 8, 8, 8), (20, 20, 8, 12), (32, 20, 8, 12),
                (16, 20, 4, 12), (28, 20, 4, 12), (40, 20, 4, 12), (44, 20, 4, 12), (48, 20, 4, 12),
                (52, 20, 4, 12), (0, 20, 4, 12), (4, 20, 4, 12), (8, 20, 4, 12), (12, 20, 4, 12)])
    depth(two, [(0, 20, 4, 12), (4, 20, 4, 12), (8, 20, 4, 12), (12, 20, 4, 12), (20, 28, 8, 4), (32, 28, 8, 4)])
    return one, two
