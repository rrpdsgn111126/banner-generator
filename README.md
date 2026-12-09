# Alt · генератор баннеров

Рабочая копия папки «Шаблон» из архива alt-vu-bannery-voronki-1208.zip. 34 исходных композиции, шесть языков, ассеты Alt. Новые 12 баннеров не реализованы.

## Предпросмотр
GitHub Pages: https://rrpdsgn111126.github.io/banner-generator/ (после включения публикации main / root в Settings → Pages).
В index.html можно выбирать баннер и язык. Размер исходного рендера: 1700 × 916.

## Локальная генерация
Для точного рендера перенесите папки fonts/ и fonts-ttf/ из собственного исходного архива «Шаблон» в корень рабочей копии. В репозитории шрифтов нет; веб-предпросмотр использует системный fallback до их подключения.

```powershell
python -m pip install -r requirements.txt
python -m playwright install chromium
python -m http.server 8000 --bind 127.0.0.1
```
Откройте http://127.0.0.1:8000/. В другом терминале:
```powershell
python make.py alt ru kyc
python make.py alt ru
python make.py alt all
```
Результаты в png/ и sheets/. --refresh-brand пересобирает данные выбранного бренда. CHROMIUM_PATH позволяет указать установленный Chromium. Для остальных брендов необходимы их изображения.

## Исходники
- index.html — панель предпросмотра
- tpl.html — рендерер
- texts.js — тексты
- brands.js — настройки брендов
- make.py — генерация PNG и сводных листов
- nologo.py — подготовка карт
- brands/alt/, clean/, icons/ — оригинальные графические ассеты

## Проверка
Python и JS проверены статически; графические ассеты сверены по Git SHA. В текущем окружении Chromium блокирует локальную навигацию, визуальный тест пока не подтверждён. До разработки новых баннеров проверить рендер через Playwright и соответствие архивным PNG.
