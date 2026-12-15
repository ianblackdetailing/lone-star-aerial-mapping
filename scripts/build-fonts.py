"""Cut static Saira instances from the variable font (one-off; outputs are committed).

  python3 scripts/build-fonts.py      (needs: pip install fonttools brotli)

public/fonts/*.woff2  - served to browsers
brand/fonts/*.ttf     - used by scripts/generate-brand-assets.mjs (opentype.js cannot read woff2)
"""
from pathlib import Path
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

root = Path(__file__).resolve().parent.parent
src = root / "node_modules/@fontsource-variable/saira/files/saira-latin-standard-normal.woff2"
instances = {
    "saira-expanded-800": {"wdth": 125, "wght": 800},
    "saira-expanded-700": {"wdth": 125, "wght": 700},
    "saira-700": {"wdth": 100, "wght": 700},
}
for name, axes in instances.items():
    font = instantiateVariableFont(TTFont(src), axes, updateFontNames=False)
    font.flavor = None
    font.save(root / "brand/fonts" / f"{name}.ttf")
    font.flavor = "woff2"
    font.save(root / "public/fonts" / f"{name}.woff2")
    print(name, (root / "public/fonts" / f"{name}.woff2").stat().st_size, "bytes")
