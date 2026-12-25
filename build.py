"""把 src/ 併成單一 index.html，並把用到的字從 Noto Serif TC（SIL OFL 1.1）切成小字型內嵌。
用法：python3 build.py <放著 Noto Serif TC 600／900 ttf 的資料夾>"""
import base64, io, pathlib, re, sys
from fontTools import subset
from fontTools.ttLib import TTFont
R = pathlib.Path(__file__).parent; S = R / "src"; F = pathlib.Path(sys.argv[1])
art, audio, game, page = [(S / n).read_text("utf8") for n in ("art.js", "audio.js", "game.js", "index.html")]
text = re.sub(r"/\*[\s\S]*?\*/|(?<!\S)// .*", "", "\n".join((art, game, page)))  # 註解裡的字不會顯示，不必放進字型
chars = sorted(set(text) | set("0123456789"))
def cut(path):
    f = TTFont(path); o = subset.Options(); o.flavor = "woff2"; o.layout_features = ["kern"]; o.name_IDs = [0, 1, 2, 13, 14]
    s = subset.Subsetter(o); s.populate(text="".join(chars)); s.subset(f); f.flavor = "woff2"; b = io.BytesIO(); f.save(b); return base64.b64encode(b.getvalue()).decode()
f9 = cut(next(F.rglob("*900Black.ttf"))); f6 = cut(next(F.rglob("*600SemiBold.ttf")))
out = page.replace("/*ART*/", art).replace("/*AUDIO*/", audio).replace("/*GAME*/", game).replace("/*FONT900*/", f9).replace("/*FONT600*/", f6)
(R / "index.html").write_text(out, "utf8"); print("index.html", len(out.encode()) // 1024, "KB", len(chars), "字")
