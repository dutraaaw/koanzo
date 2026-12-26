"""Cria, na publicação, uma página por card (site/c/ID.html) com título e imagem próprios para o WhatsApp e o Google.
A pessoa que abre o link vai direto para o card no feed. Nada daqui é guardado no repositório."""
import html, json, os, re

SITE = "https://koanzo.com.br"
try:
    from PIL import Image, ImageDraw, ImageFont
except ImportError:
    Image = None

FUNDO, CLARO, SUAVE, VERDE = "#14432c", "#eaf6ef", "#9fd0b7", "#00a76c"


def letra(tam, forte=True):
    return ImageFont.truetype(f"marca/Outfit-{'Bold' if forte else 'Regular'}.ttf", tam)


def quebra(texto, fonte, largura):
    linhas, atual = [], ""
    for p in texto.split():
        tenta = f"{atual} {p}".strip()
        if atual and fonte.getlength(tenta) > largura:
            linhas.append(atual)
            atual = p
        else:
            atual = tenta
    return linhas + [atual]


def imagem(tema, titulo, opcoes, destino):
    W, H, M = 1200, 630, 72
    img = Image.new("RGB", (W, H), FUNDO)
    d = ImageDraw.Draw(img)
    alto = H - 72 - 60 - 150 - (92 if opcoes else 0)
    for tam in range(76, 33, -2):
        f = letra(tam)
        linhas = quebra(titulo, f, W - 2 * M)
        if len(linhas) * tam * 1.16 <= alto:
            break
    d.text((M, 58), tema, font=letra(32, False), fill=SUAVE)
    y = 72 + 48 + (alto - len(linhas) * tam * 1.16) / 2
    for l in linhas:
        d.text((M, y), l, font=f, fill=CLARO)
        y += tam * 1.16
    if opcoes:
        for t in range(32, 17, -1):
            g = letra(t)
            if sum(g.getlength(o) + 48 for o in opcoes) + 16 * (len(opcoes) - 1) <= W - 2 * M:
                break
        x, y = M, H - 244
        for o in opcoes:
            w = g.getlength(o) + 48
            d.rounded_rectangle((x, y, x + w, y + 66), 10, outline=SUAVE, width=2)
            d.text((x + 24, y + 33), o, font=g, fill=CLARO, anchor="lm")
            x += w + 16
    coala = Image.open("marca/coala.png").convert("RGBA")
    coala = coala.resize((118, round(118 * coala.height / coala.width)), Image.LANCZOS)
    img.paste(coala, (M, H - 122), coala)
    d.text((M + 140, H - 80), "Koanzo", font=letra(46), fill=CLARO, anchor="lm")
    d.text((W - M, H - 80), "koanzo.com.br", font=letra(32, False), fill=SUAVE, anchor="rm")
    img.save(destino, optimize=True)


def main():
    cards = json.load(open("site/cards.json", encoding="utf-8"))
    os.makedirs("site/c", exist_ok=True)
    e = html.escape
    enderecos = [f"{SITE}/", f"{SITE}/feed/"]
    for c in cards:
        i = c["id"]
        if not re.fullmatch(r"[A-Za-z0-9_-]+", i):
            print("Id fora do padrão, sem página:", i)
            continue
        palpite = c.get("p")
        titulo = palpite[0] if palpite else c["t"]
        paragrafos = (c.get("x") or "").split("\n")
        if palpite:
            resumo = "Dê o seu palpite: " + ", ".join(palpite[1]) + "?"
        elif c["c"] == "Humor":
            resumo = "O final está no Koanzo."
        else:
            resumo = c.get("by") or paragrafos[0] or "Um card por tela, sem pressa."
            if len(resumo) > 160:
                resumo = resumo[:157].rsplit(" ", 1)[0] + "…"
        foto = f"{SITE}/og.png"
        if Image:
            try:
                imagem("Qual é o seu palpite?" if palpite else c["c"], titulo, palpite[1] if palpite else None, f"site/c/{i}.png")
                foto = f"{SITE}/c/{i}.png"
            except (OSError, ValueError) as erro:
                print("Sem imagem própria:", i, repr(erro))
        corpo = "" if palpite or c["c"] == "Humor" else "".join(f"<p>{e(p)}</p>" for p in paragrafos if p)
        url = f"{SITE}/c/{i}"
        enderecos.append(url)
        with open(f"site/c/{i}.html", "w", encoding="utf-8") as f:
            f.write(f"""<!DOCTYPE html>
<html lang="pt-BR"><head><meta charset="utf-8"><title>{e(titulo)} | Koanzo</title>
<meta name="viewport" content="width=device-width,initial-scale=1">
<script>location.replace("/feed/?via=card#{i}")</script>
<meta name="description" content="{e(resumo)}">
<link rel="canonical" href="{url}"><link rel="icon" href="/icone.svg" type="image/svg+xml">
<meta property="og:type" content="article"><meta property="og:site_name" content="Koanzo"><meta property="og:locale" content="pt_BR">
<meta property="og:url" content="{url}"><meta property="og:title" content="{e(titulo)}"><meta property="og:description" content="{e(resumo)}">
<meta property="og:image" content="{foto}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<style>body{{margin:0 auto;max-width:640px;padding:48px 24px;font:18px/1.5 system-ui,sans-serif;color:#006b45;background:#fff}}h1{{font-size:32px;line-height:1.15}}a{{color:inherit}}</style>
</head><body><noscript><h1>{e(titulo)}</h1>{corpo}<p><a href="/">Conheça o Koanzo</a></p></noscript></body></html>
""")
    with open("site/sitemap.xml", "w", encoding="utf-8") as f:
        f.write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
                + "".join(f"<url><loc>{u}</loc></url>\n" for u in enderecos) + "</urlset>\n")
    print(len(cards), "páginas de card")


if __name__ == "__main__":
    main()
