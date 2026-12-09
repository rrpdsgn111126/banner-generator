# -*- coding: utf-8 -*-
"""Генератор догонялок: 9 кадров на шаги воронки × бренд × язык (Ник 15.11.2026).

Бренд задаётся только данными с живой сборки: акцент (--brand), текст на акценте (--brand-ink),
светлые --acc-bg и --acc-ink, лица карт трёх видов, способы пополнения. Всё остальное
(блики, свечение, щит, кромки) выводится из них здесь, в brand_vars().

    python3 make.py                 → Alt RU: png/ и лист sheets/
    python3 make.py alt ru kyc      → один кадр
    python3 make.py alt all         → все доступные языки Alt
"""
import argparse, colorsys, json, os, shutil, sys, threading
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from functools import partial
from contextlib import contextmanager
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
from playwright.sync_api import sync_playwright

HERE = os.path.dirname(os.path.abspath(__file__))
FRAMES = ['kyc', 'why', 'retry', 'topup', 'issue', 'pick', 'first', 'back', 'first-online']
# Первые касания (28.11.2026): welcome — картинка над описанием бота (BotFather), hello — приветствие после
# «Старт», start — шаг «Нажал «Старт» в боте». Номера 10–12 — после кадров шагов, как KIT у сервера
# (wlfunnel/pics.py: FRAMES + BOT, BOT = welcome, hello); start сервер ставит сам.
FRAMES += ['welcome', 'hello', 'start']
FRAMES += ['coins']      # 13: приветствие без текста для Telegram-бота — карта и монеты в сетях (Ник 29.11)
# Воронка v2 (Ник 30.11): 14 вход по номеру, 15 что внутри кошелька, 16 условия до регистрации,
# 17 подписки картой «Онлайн» (только у бренда с этой картой)
FRAMES += ['login', 'inside', 'terms', 'subs']
# Пополнение набора (ТЗ Alt 01.12.2026): 18 — «карта и монеты» с текстом, 19–34 — новые баннеры цепочки.
# sbp, qr — только русская версия и только у бренда со СБП; rent — с «Пластиком»,
# travelpay — с «Путешествиями».
FRAMES += ['stable', 'sale', 'news', 'waiting', 'help', 'travelpay', 'global', 'docs', 'next', 'data',
           'rent', 'sbp', 'howmuch', 'esim', 'usd', 'qr', 'abroad']
CAMPAIGN_FRAMES = ['sale-10', 'ny-raffle', 'gift-purchase', 'sale-20', 'sale-30', 'sale-50', 'sale-generic', 'ny-steps', 'ny-reminder', 'gift-coffee', 'gift-reminder', 'gift-news']
FRAMES += CAMPAIGN_FRAMES
RU_ONLY = {'sbp', 'qr'}   # «Пополнит близкий» (family) Ник убрал 02.12
LANGS = ['ru', 'en', 'es', 'pt', 'fr', 'th']   # языки воронки (backend/internal/i18n/funnel.go)


def frames_for(bid, lang='ru'):
    """Кадры, которые есть у бренда (ЗАДАЧА-dogon-generator-1115.md §2): «Какую карту» — от двух видов
    карт, «Первая покупка» — если есть «Путешествия» или «Пластик», её вариант «Онлайн» — если есть «Онлайн»."""
    t = BRANDS[bid]['types']
    skip = set()
    if len(t) < 2:
        skip.add('pick')
    if not {'travel', 'plastic'} & set(t):
        skip.add('first')
    if 'online' not in t:
        skip.add('first-online')
        skip.add('subs')
    if 'plastic' not in t:
        skip.add('rent')
    if 'travel' not in t:
        skip.add('travelpay')
    if lang != 'ru' or 'sbp' not in BRANDS[bid]['methods']:
        skip |= RU_ONLY
    if lang != 'ru':
        skip.update(CAMPAIGN_FRAMES)
    return [f for f in FRAMES if f not in skip]

# Снято с живых сборок 15.11.2026 (fetch.py → site-*/index.html, светлая тема).
BRANDS = {
    'alt':   dict(name='alt.vu', acc='#cbf14a', on='#161514', soft='#f7fde2', deep='#607a09',
                  types=['online', 'travel', 'plastic'], methods=['sbp', 'usdt', 'usdc']),
    'mts':   dict(name='МТС Оплата', acc='#4577e7', on='#ffffff', soft='#e1e9fb', deep='#215de2',
                  types=['online', 'travel', 'plastic'], methods=['sbp', 'usdt', 'usdc']),
    'magic': dict(name='Magic', acc='#ff5b11', on='#ffffff', soft='#ffe5d9', deep='#be3b00',
                  types=['online', 'travel', 'plastic'], methods=['sbp', 'usdt', 'usdc']),
    # Karton на живой сборке ещё нет. Акцент — как в их превью визарда (mockups-karton-1111/shoot.py),
    # ink белый (ПЕРЕДАЧА-KARTON §«Настройки»). Обложки: тёмная — «Путешествия» и «Пластик»,
    # светлая — «Онлайн»; какая основная, Ник не решал. Способы пополнения — как у всех, не сверено.
    'karton': dict(name='karton', acc='#4a3628', on='#ffffff', soft=None, deep=None,
                   types=['online', 'travel', 'plastic'], methods=['sbp', 'usdt', 'usdc']),
    # APRIORI (29.11, баннер бота): живой сборки снаружи нет — акцент и ink по сборке из
    # mockups-apriori-landing-2311/live/site-apr (#ff6633, чёрный ink), лица карт — тёплая тройка
    # лендинга (admin-card-faces), знак — визард 15.11.
    'apriori': dict(name='APRIORI', acc='#ff6633', on='#000000', soft=None, deep=None,
                    types=['online', 'travel', 'plastic'], methods=['sbp', 'usdt', 'usdc']),
    # AURUM (29.11, баннер бота): лица карт «Расплав» и знак — визард 11.11 (mockups-aurum-1111),
    # акцент #ff6600, ink белый (память aurum-element-cell-melt-sun); с aurum.la карты не скачались.
    'aurum': dict(name='AURUM', acc='#ff6600', on='#ffffff', soft=None, deep=None,
                  types=['online', 'travel', 'plastic'], methods=['sbp', 'usdt', 'usdc']),
}


def badge_tokens(accent):
    """--acc-bg и --acc-ink светлой темы — та же формула, что в сборке (ALT.VU-server/src/accent.py)."""
    a = rgb(accent); bg = tuple(x * .16 + 1 * .84 for x in a)
    h, l, s = colorsys.rgb_to_hls(*a); ink = a
    while contrast(ink, bg) < 4.5 and 0 <= l <= 1:
        l -= .01; ink = colorsys.hls_to_rgb(h, max(0, min(1, l)), min(1, s))
    return hexc(bg), hexc(ink)


def rgb(h):
    h = h.lstrip('#'); return tuple(int(h[i:i + 2], 16) / 255 for i in (0, 2, 4))


def hexc(c):
    return '#%02x%02x%02x' % tuple(max(0, min(255, round(v * 255))) for v in c)


def lum(c):
    f = lambda v: v / 12.92 if v <= .04045 else ((v + .055) / 1.055) ** 2.4
    r, g, b = (f(v) for v in c); return .2126 * r + .7152 * g + .0722 * b


def contrast(a, b):
    x, y = sorted((lum(a), lum(b)), reverse=True); return (x + .05) / (y + .05)


def shade(c, dl, ds=0):
    h, l, s = colorsys.rgb_to_hls(*c)
    return colorsys.hls_to_rgb(h, max(0, min(1, l + dl)), max(0, min(1, s + ds)))


def face_ink(path):
    """Цвет подписи на лице карты — по яркости низа слева, где она стоит."""
    im = Image.open(path).convert('RGB').resize((154, 97))
    px = [im.getpixel((x, y)) for x in range(8, 62) for y in range(72, 92)]
    L = sum(lum(tuple(v / 255 for v in p)) for p in px) / len(px)
    return '#161514' if L > .42 else '#ffffff'


def brand_vars(bid):
    b = dict(BRANDS[bid])
    if not b['soft']:
        b['soft'], b['deep'] = badge_tokens(b['acc'])
    acc, on, soft, deep = rgb(b['acc']), rgb(b['on']), rgb(b['soft']), rgb(b['deep'])
    hue = colorsys.rgb_to_hls(*acc)[0] * 360
    near_green = min(abs(hue - 135), 360 - abs(hue - 135)) < 75
    on_dark = lum(on) < .3
    v = {'acc': b['acc'], 'on-acc': b['on'], 'acc-soft': b['soft'], 'acc-deep': b['deep'],
         'acc-hi': hexc(shade(acc, .12, .05)), 'acc-lo': hexc(shade(acc, -.16))}
    # Щит и «успех». Зелёный, как у образца, — если бренд сам не зелёный.
    # Бренду рядом с зелёным (лайм alt.vu) — графит со знаком цветом бренда: чёрное с лаймом.
    if near_green:
        v.update({'sec': '#2a2a2e', 'sec-hi': '#5d5d64', 'sec-lo': '#101012', 'sec-glyph': b['acc'],
                  'sec-glow': 'rgba(20,20,24,.30)', 'ok': '#161514', 'dot': b['acc'],
                  'pill-bg': b['soft'], 'pill-line': 'color-mix(in srgb,%s 70%%,transparent)' % b['acc'],
                  'pill-text': b['on'] if on_dark else b['deep']})
    else:
        v.update({'sec': '#2fb34c', 'sec-hi': '#8fe395', 'sec-lo': '#16772e', 'sec-glyph': '#ffffff',
                  'sec-glow': 'rgba(47,179,76,.42)', 'ok': '#22a046', 'dot': '#2fb34c',
                  'pill-bg': '#e8f6e7', 'pill-line': 'rgba(47,179,76,.34)', 'pill-text': '#1b6a2d'})
    # Значки: цвет бренда, если он читается на белом; иначе текст на акценте или глубокий тон.
    white = (1, 1, 1)
    v['icon'] = b['acc'] if contrast(acc, white) >= 3 else (b['on'] if on_dark else b['deep'])
    v['swoosh'] = b['acc']
    # Свечение (неон, круг, фон): у тёмного акцента — тот же тон, но светлее, иначе грязь.
    glow = acc if lum(acc) >= .1 else colorsys.hls_to_rgb(colorsys.rgb_to_hls(*acc)[0], .52, max(.62, colorsys.rgb_to_hls(*acc)[2]))
    v['glow'], v['glow-hi'] = hexc(glow), hexc(shade(glow, .12, .05))
    v['spark'] = b['acc'] if contrast(acc, white) >= 1.8 else hexc(shade(acc, -.12, .1))
    faces = {}
    for t in ('travel', 'online', 'plastic'):
        f = [x for x in os.listdir(os.path.join(HERE, 'brands', bid)) if x.startswith('face-' + t)][0]
        faces[t] = clean_face(bid, t, os.path.join(HERE, 'brands', bid, f))
    return {'id': bid, 'name': b['name'], 'vars': v, 'faces': faces,
            'faceInk': {t: face_ink(os.path.join(HERE, p)) for t, p in faces.items()},
            'types': b['types'], 'methods': b['methods']}


def clean_face(bid, t, src):
    """Лицо без знака платёжной системы (ТЗ Alt 01.12: «на карте нет логотипа») — nologo.py, тот же,
    что у сервера. Копия в clean/ (вне git), пересобирается, если лицо новее."""
    from nologo import strip
    rel = 'clean/%s-%s.png' % (bid, t)
    dst = os.path.join(HERE, rel)
    if not os.path.exists(dst) or os.path.getmtime(dst) < max(os.path.getmtime(src), os.path.getmtime(os.path.join(HERE, 'nologo.py'))):
        os.makedirs(os.path.join(HERE, 'clean'), exist_ok=True)
        strip(Image.open(src)).save(dst, 'PNG')
    return rel


def write_brands():
    data = {k: brand_vars(k) for k in BRANDS}
    with open(os.path.join(HERE, 'brands.js'), 'w', encoding='utf-8') as f:
        f.write('// Собирается make.py из BRANDS — руками не править.\nwindow.BRANDS = ')
        json.dump(data, f, ensure_ascii=False, indent=1)
        f.write(';\n')
    return data


@contextmanager
def local_server():
    class QuietHandler(SimpleHTTPRequestHandler):
        def log_message(self, *args):
            pass
    server = ThreadingHTTPServer(('127.0.0.1', 0), partial(QuietHandler, directory=HERE))
    thread = threading.Thread(target=server.serve_forever, daemon=True)
    thread.start()
    try:
        yield 'http://127.0.0.1:%d' % server.server_port
    finally:
        server.shutdown()
        server.server_close()
        thread.join()


def shoot(jobs):
    os.makedirs(os.path.join(HERE, 'png'), exist_ok=True)
    out, errs = [], []
    with local_server() as base, sync_playwright() as p:
        executable = os.environ.get("CHROMIUM_PATH")
        if not executable and not os.path.isfile(p.chromium.executable_path):
            executable = shutil.which("chromium") or shutil.which("google-chrome")
        br = p.chromium.launch(**({"executable_path": executable} if executable else {}))
        pg = br.new_page(viewport={'width': 1700, 'height': 916}, device_scale_factor=1)
        pg.on('console', lambda m: m.type == 'error' and errs.append(m.text))
        pg.on('pageerror', lambda e: errs.append(str(e)))
        for b, l, f in jobs:
            pg.goto(base + '/tpl.html?b=%s&l=%s&f=%s' % (b, l, f))
            pg.wait_for_selector('body[data-ready="1"]', timeout=15000)
            for o in json.loads(pg.get_attribute('body', 'data-bounds') or '[]'):
                errs.append('%s-%s-%s: за краем кадра — %s' % (b, l, f, o))
            n = FRAMES.index(f) + 1
            dst = os.path.join(HERE, 'png', '%s-%s-%d-%s.png' % (b, l, n, f))
            pg.screenshot(path=dst, clip={'x': 0, 'y': 0, 'width': 1700, 'height': 916})
            out.append(dst)
        br.close()
    if errs:
        print('ОШИБКИ:', *errs, sep='\n  ')
        sys.exit(1)
    return out


def sheets(data, pairs=None):
    os.makedirs(os.path.join(HERE, 'sheets'), exist_ok=True)
    font = ImageFont.truetype(os.path.join(HERE, 'fonts-ttf', 'Inter-SemiBold.ttf'), 30) \
        if os.path.exists(os.path.join(HERE, 'fonts-ttf', 'Inter-SemiBold.ttf')) else ImageFont.load_default()
    W, H, G = 840, 453, 28
    for b, l in pairs or [(b, l) for b in BRANDS for l in LANGS]:
        fs = frames_for(b, l)
        rows = (len(fs) + 1) // 2
        if True:
            sh = Image.new('RGB', (2 * W + 3 * G, rows * (H + 50) + G + 70), (236, 236, 240))
            d = ImageDraw.Draw(sh)
            d.text((G, 24), '%s · %s · %d кадров воронки' % (data[b]['name'], l.upper(), len(fs)), fill=(20, 20, 24), font=font)
            for i, f in enumerate(fs):
                im = Image.open(os.path.join(HERE, 'png', '%s-%s-%d-%s.png' % (b, l, FRAMES.index(f) + 1, f))).convert('RGB').resize((W, H), Image.LANCZOS)
                x, y = G + (i % 2) * (W + G), 80 + (i // 2) * (H + 50)
                sh.paste(im, (x, y + 40))
                d.text((x, y + 4), '%d · %s' % (FRAMES.index(f) + 1, f), fill=(90, 90, 100), font=font)
            sh.save(os.path.join(HERE, 'sheets', 'sheet-%s-%s.png' % (b, l)), optimize=True)


def existing_brands():
    src = Path(HERE, 'brands.js').read_text(encoding='utf-8')
    return json.loads(src.split('window.BRANDS = ', 1)[1].strip().rstrip(';'))


def main():
    parser = argparse.ArgumentParser(description='Генератор баннеров Alt: PNG 1700×916')
    parser.add_argument('brand', nargs='?', default='alt', choices=sorted(BRANDS))
    parser.add_argument('lang', nargs='?', default='ru', choices=LANGS + ['all'])
    parser.add_argument('frame', nargs='?', choices=FRAMES)
    parser.add_argument('--refresh-brand', action='store_true', help='Пересобрать данные только выбранного бренда')
    args = parser.parse_args()
    b = args.brand
    if not Path(HERE, 'brands', b).is_dir():
        parser.error('В исходном архиве отсутствуют ассеты бренда ' + b)
    data = existing_brands()
    if args.refresh_brand:
        data[b] = brand_vars(b)
        Path(HERE, 'brands.js').write_text('// Собирается make.py из BRANDS — руками не править.\nwindow.BRANDS = ' + json.dumps(data, ensure_ascii=False, indent=1) + ';\n', encoding='utf-8')
    pairs = [(b, l) for l in (LANGS if args.lang == 'all' else [args.lang])]
    if args.frame and any(args.frame not in frames_for(b, l) for b, l in pairs):
        parser.error('Кадр недоступен для выбранного бренда или языка')
    jobs = [(b, l, f) for b, l in pairs for f in ([args.frame] if args.frame else frames_for(b, l))]
    print('\n'.join(shoot(jobs)))
    if not args.frame:
        sheets(data, pairs)
    print('готово:', len(jobs), 'кадров')


if __name__ == '__main__':
    main()
