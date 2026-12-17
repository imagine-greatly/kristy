"""Cut static font instances from the two brand variable fonts.

Why static: a Fraunces variation that fails to apply renders silently as the file's default
instance (9pt Black). A static cut has no fvar, so there is no variation left to fail.

One cut per Swift type role (kristy-ios Kristy/DesignSystem/Typography.swift). Every cut gets
a unique family and PostScript name (name IDs 1, 2, 4, 6, 16, 17), or iOS registers only one.
Filename == PostScript name, so iOS (PS name), Android (filename) and web (useFonts key) agree.

Usage (from app/):  python scripts/cut-fonts.py [path-to-kristy-ios/Kristy/Resources/Fonts]
Needs: pip install fonttools
"""
import os
import sys

from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

HERE = os.path.dirname(os.path.abspath(__file__))
SRC = sys.argv[1] if len(sys.argv) > 1 else os.path.join(
    HERE, "..", "..", "..", "kristy-ios", "Kristy", "Resources", "Fonts")
OUT = os.path.join(HERE, "..", "assets", "fonts")

# Typography.swift pins SOFT 100 and WONK 1 on every serif role.
SOFT, WONK = 100, 1

# (PostScript name, source file, axis location). Roles each cut serves are in src/theme/type.ts.
CUTS = [
    ("KristyFraunces-Display", "Fraunces-VF.ttf", {"wght": 500, "opsz": 72, "SOFT": SOFT, "WONK": WONK}),
    ("KristyFraunces-Wordmark", "Fraunces-VF.ttf", {"wght": 500, "opsz": 96, "SOFT": SOFT, "WONK": WONK}),
    ("KristyFraunces-Lead", "Fraunces-VF.ttf", {"wght": 500, "opsz": 24, "SOFT": SOFT, "WONK": WONK}),
    ("KristyFraunces-DeckLead", "Fraunces-VF.ttf", {"wght": 600, "opsz": 17, "SOFT": SOFT, "WONK": WONK}),
    ("KristyFraunces-Voice", "Fraunces-VF.ttf", {"wght": 400, "opsz": 14, "SOFT": SOFT, "WONK": WONK}),
    # Inter's named instances (Inter-Regular, _Medium, _SemiBold) all sit at opsz 14.
    ("KristyInter-Regular", "Inter-VF.ttf", {"wght": 400, "opsz": 14}),
    ("KristyInter-Medium", "Inter-VF.ttf", {"wght": 500, "opsz": 14}),
    ("KristyInter-SemiBold", "Inter-VF.ttf", {"wght": 600, "opsz": 14}),
]


def family_of(ps):
    # "KristyFraunces-DeckLead" -> "Kristy Fraunces DeckLead": unique per cut.
    base, style = ps.split("-")
    return base.replace("Kristy", "Kristy ") + " " + style


def rename(font, ps):
    family = family_of(ps)
    name = font["name"]
    # Drop every name record that could carry the variable font's own family or instance names.
    for nid in (1, 2, 3, 4, 6, 16, 17, 21, 22, 25):
        name.removeNames(nameID=nid)
    for nid, value in ((1, family), (2, "Regular"), (3, ps), (4, family), (6, ps),
                       (16, family), (17, "Regular")):
        name.setName(value, nid, 3, 1, 0x409)  # Windows / Unicode BMP / en-US
        name.setName(value, nid, 1, 0, 0)      # Mac / Roman / English
    # Each cut is the Regular of its own family.
    os2 = font["OS/2"]
    os2.fsSelection = (os2.fsSelection & ~0b1100001) | 0b1000000  # clear italic/bold, set REGULAR
    font["head"].macStyle = 0
    for table in ("STAT",):
        if table in font:
            del font[table]


def main():
    os.makedirs(OUT, exist_ok=True)
    seen = set()
    for ps, src, loc in CUTS:
        assert ps not in seen, f"duplicate PostScript name {ps}"
        seen.add(ps)
        vf = TTFont(os.path.join(SRC, src))
        axes = {a.axisTag for a in vf["fvar"].axes}
        assert set(loc) == axes, f"{ps}: location {sorted(loc)} must pin every axis {sorted(axes)}"
        static = instantiateVariableFont(vf, loc, updateFontNames=False)
        assert "fvar" not in static, f"{ps} is still variable"
        rename(static, ps)
        path = os.path.join(OUT, ps + ".ttf")
        static.save(path)
        print(f"{ps}.ttf  {loc}")


if __name__ == "__main__":
    main()
