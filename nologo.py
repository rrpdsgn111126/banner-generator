# -*- coding: utf-8 -*-
"""Лицо карты без знака платёжной системы (ТЗ Alt 01.12.2026, §1: «на карте нет логотипа
платёжной системы»). Бренд грузит лицо со знаком VISA в правом нижнем углу; в кадры набора оно
идёт без него. Знак ищется в правом нижнем углу как то, что заметно отличается от фона вокруг (медиана
по широкому окну), и прямоугольник вокруг него закрашивается цветом соседних пикселей.

    python3 nologo.py <вход> <выход>
Общий для UIX (make.py) и сервера (wlfunnel/pics.py): только Pillow и numpy.
"""
import sys
import numpy as np
from PIL import Image, ImageFilter

BOX = (.55, .64, .985, .975)   # доли ширины и высоты: где бывает знак (VISA, VISA Platinum)


def _box(a, r, ax):
    """Скользящее среднее шириной 2r+1 вдоль оси, края — повтором крайнего пикселя."""
    p = [(0, 0)] * a.ndim; p[ax] = (r + 1, r)
    c = np.cumsum(np.pad(a, p, mode='edge'), axis=ax, dtype=np.float64)
    n = a.shape[ax]
    hi = np.take(c, np.arange(2 * r + 1, 2 * r + 1 + n), axis=ax)
    lo = np.take(c, np.arange(0, n), axis=ax)
    return ((hi - lo) / (2 * r + 1)).astype(np.float32)


def _blur(a, r):
    """Почти гаусс: три прохода скользящего среднего по каждой оси."""
    k = max(1, int(round(r * .8)))
    for _ in range(3):
        a = _box(_box(a, k, 0), k, 1)
    return a


def strip(im):
    im = im.convert('RGBA')
    a = np.asarray(im).astype(np.float32)
    H, W = a.shape[:2]
    x0, y0, x1, y1 = int(W * BOX[0]), int(H * BOX[1]), int(W * BOX[2]), int(H * BOX[3])
    reg = a[y0:y1, x0:x1].copy()
    rgb, al = reg[..., :3], reg[..., 3]
    # фон под знаком: медиана по мелкой копии — буквы тоньше окна и в медиану не попадают
    sm = Image.fromarray(rgb.astype(np.uint8)).resize((max(1, (x1 - x0) // 8), max(1, (y1 - y0) // 8)), Image.BILINEAR)
    bg = np.asarray(sm.filter(ImageFilter.MedianFilter(9)).resize((x1 - x0, y1 - y0), Image.BILINEAR)).astype(np.float32)
    lum = lambda c: c[..., 0] * .299 + c[..., 1] * .587 + c[..., 2] * .114
    d = np.sqrt(((rgb - bg) ** 2).sum(-1))
    dl = lum(rgb) - lum(bg)
    # знак — самое контрастное в углу; порог от него, чтобы кромки рисунка и фактура (картон) не попадали
    thr = max(40, .5 * np.percentile(np.abs(dl)[al > 200], 99.5))
    mask = (d > 45) & (np.abs(dl) > thr) & (al > 200)
    # мелочь и шум фактуры (картон) — не знак: оставляем только плотные места
    m = Image.fromarray((mask * 255).astype(np.uint8))
    mask = mask & (np.asarray(m.filter(ImageFilter.BoxBlur(6))) > 60)
    ys, xs = np.nonzero(mask)
    if len(xs) < 200:
        return im                                  # знака нет — лицо как есть
    # знак целиком — прямоугольник вокруг найденного с запасом: внутренности букв и сглаженный
    # край не остаются точками; фон в прямоугольник тянется снаружи
    P = 12
    bx0, bx1 = max(0, xs.min() - P), min(x1 - x0 - 1, xs.max() + P)
    by0, by1 = max(0, ys.min() - P), min(y1 - y0 - 1, ys.max() + P)
    yy, xx = np.mgrid[0:y1 - y0, 0:x1 - x0]
    mk = ((xx >= bx0) & (xx <= bx1) & (yy >= by0) & (yy <= by1)).astype(np.float32)
    # заливка: гармоническая (как натянутая плёнка) по краю прямоугольника — без полос и ступенек
    # на градиентах; считается на копии в 4 раза мельче, потом растягивается
    q = 4
    hh, ww = (y1 - y0 + q - 1) // q, (x1 - x0 + q - 1) // q
    small = np.asarray(Image.fromarray(np.clip(rgb, 0, 255).astype(np.uint8)).resize((ww, hh), Image.BOX)).astype(np.float32)
    ms = np.asarray(Image.fromarray((mk * 255).astype(np.uint8)).resize((ww, hh), Image.BOX)) > 0
    ms |= np.asarray(Image.fromarray(((al < 250) * 255).astype(np.uint8)).resize((ww, hh), Image.BOX)) > 0
    ms[[0, -1], :] &= False; ms[:, [0, -1]] &= False
    if not ms.any():
        return im
    f = small.copy()
    f[ms] = small[~ms].mean(0)
    for _ in range(600):
        avg = (np.roll(f, 1, 0) + np.roll(f, -1, 0) + np.roll(f, 1, 1) + np.roll(f, -1, 1)) / 4
        f[ms] = avg[ms]
    fill = np.asarray(Image.fromarray(np.clip(f, 0, 255).astype(np.uint8)).resize((x1 - x0, y1 - y0), Image.BILINEAR)).astype(np.float32)
    # фактура (картон, зерно): мелкие детали берутся с такого же куска над знаком
    full = a[..., :3]
    h = int(by1 - by0) + 1
    sy = int(y0 + by0) - h - 8
    if sy >= 0:
        src = full[sy:sy + y1 - y0, x0:x1]
        hp = src - np.stack([_blur(src[..., c], 1.5) for c in range(3)], -1)   # только зерно, не рисунок
        if hp.std() > 7:                           # там рисунок (рваный картон), не зерно — не переносим
            hp = hp * 0
        sh = np.zeros_like(rgb)
        sh[int(by0):int(by0) + h] = hp[:h] if hp.shape[0] >= h else 0
        fill = fill + sh
    soft = np.clip(_blur(mk, 7) * 1.5, 0, 1)[..., None]
    reg[..., :3] = rgb * (1 - soft) + fill * soft
    a[y0:y1, x0:x1] = reg
    return Image.fromarray(np.clip(a, 0, 255).astype(np.uint8), 'RGBA')


if __name__ == '__main__':
    strip(Image.open(sys.argv[1])).save(sys.argv[2], 'PNG', optimize=True)
