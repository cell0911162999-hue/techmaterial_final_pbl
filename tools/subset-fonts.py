"""把 Noto Sans TC、Noto Serif TC、Fraunces 可變字型裁成只含網站用到的字，輸出到 fonts/。
用法：python3 tools/subset-fonts.py <原始字型資料夾>
原始字型來自 github.com/google/fonts（OFL 授權）。修改 js/content.js、js/app.js、index.html 的文字後要重跑。"""
import sys, pathlib
from fontTools import subset
from fontTools.ttLib import TTFont

root = pathlib.Path(__file__).resolve().parent.parent
src = pathlib.Path(sys.argv[1])
text = "".join((root / f).read_text(encoding="utf-8") for f in ["js/content.js", "js/app.js", "index.html", "resources.html"])
chars = set(text) | set(chr(c) for c in range(0x20, 0x7F)) | set("，。、；：！？「」『』（）《》〈〉…—–－～・·→←↑↓↗↺⛶＋＝％′″")
chars = "".join(sorted(c for c in chars if c >= " "))
jobs = [("NotoSansTC[wght].ttf", "sans.woff2"), ("NotoSerifTC[wght].ttf", "serif.woff2"),
        ("Fraunces[SOFT,WONK,opsz,wght].ttf", "fraunces.woff2"), ("Fraunces-Italic[SOFT,WONK,opsz,wght].ttf", "fraunces-italic.woff2")]
(root / "fonts").mkdir(exist_ok=True)
for name, out in jobs:
    opts = subset.Options(); opts.flavor = "woff2"; opts.layout_features = ["*"]; opts.name_IDs = ["*"]; opts.notdef_outline = True
    font = TTFont(src / name)
    s = subset.Subsetter(opts); s.populate(text=chars); s.subset(font)
    font.flavor = "woff2"; font.save(root / "fonts" / out)
    print(out, (root / "fonts" / out).stat().st_size // 1024, "KB")
