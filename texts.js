// Тексты догонялок: 8 кадров на шаги воронки. *слово* — подчёркивание мазком.
// Шаги и цели — ../mockups-wl-voronka-1107/ЗАДАЧА-voronka-1107.md §2.
// Названия карт — из живой сборки (FC_NAME, FC_SUB, lang-en).
// Ник 15.11, проверка в Telegram: там картинка в треть ширины, мелкий текст не читается.
// Поэтому на картинке только плашка, заголовок и 2–3 коротких пункта; подробности — в тексте сообщения.
window.TEXTS = {
  ru: {
    methods: {sbp: 'СБП', usdt: 'USDT', usdc: 'USDC'},
    cards: {online: 'Онлайн-платежи', travel: 'Путешествия', plastic: 'Пластик'},
    balance: 'Баланс',
    kyc: {
      pill: 'Регистрация пройдена',
      h: 'Остался один шаг до *карты*',
      steps: ['Фото документа', 'Селфи', 'Карта готова']
    },
    why: {
      pill: 'Стандарт всех банков мира',
      h: 'KYC — это просто проверка *личности*',
      chips: ['Документ и селфи', 'Никому не продаём']
    },
    retry: {
      pill: 'Ничего страшного',
      h: 'Переснимите *документ*',
      tips: ['Хороший свет, без бликов', 'Документ целиком в кадре', 'Данные читаются чётко']
    },
    topup: {
      pill: 'Проверка пройдена',
      h: 'Пополните счёт и выпустите *карту*',
      plus: '+250.00 $'
    },
    issue: {
      pill: 'Деньги на счету',
      h: 'Осталось выпустить *карту*',
      cta: 'Выпустить карту'
    },
    pick: {
      h: 'Какую карту *выбрать*?',
      best: 'Рекомендуем',
      online: 'Подписки и покупки онлайн',
      travel: 'Apple Pay, Google Pay и онлайн',
      plastic: 'Плюс наличные в банкоматах'
    },
    first: {
      pill: 'Карта выпущена',
      h: 'Сделайте первую *покупку*',
      chips: ['Apple Pay и Google Pay', 'Реквизиты для сайтов'],
      shop: 'Кофе', amount: '−4.50 $'
    },
    // карта «Онлайн»: в телефон не добавляется — без Apple Pay и NFC
    firstOnline: {chips: ['Реквизиты для сайтов', 'Подписки и сервисы'], shop: 'Подписка', amount: '−9.99 $'},
    // картинка над приветствием бота (BotFather, 640×360)
    welcome: {pill: 'Международная карта', h: 'Готова за пару *минут*'},
    // гифка над приветствием бота (BotFather): четыре тезиса описания
    intro: [
      {pill: 'Международная карта', h: 'Готова за пару *минут*', hm: 'Карта за пару *минут*', chips: ['Без визита в банк']},  // цена — у каждого бренда своя, в кадре её не бывает (28.11)
      {pill: 'Пополнение', h: 'Рублями и *криптой*', hc: 'Пополняйте *криптой*'},
      {pill: 'В одно касание', h: 'Платите *телефоном*', chips: ['Apple Pay', 'Google Pay']},
      {pill: 'Онлайн и в поездках', h: 'Покупки по всему *миру*', chips: ['Подписки и сервисы', 'Билеты и отели']}
    ],
    // Приветствие — картинка сообщения после «Старт» (кадр hello); h1 — у бренда одна карта
    hello: {pill: 'Добро пожаловать', h: 'Три карты на *выбор*', h1: 'Карта за пару *минут*'},
    // «Нажал «Старт» в боте» — номера нет (кадр start); btn — дословно кнопка бота (i18n funnel.go, start.Btn)
    start: {pill: 'Остался один шаг', h: 'Поделитесь *номером*', tips: ['Кнопка внизу чата', 'Номер отправит Telegram', 'Без кодов и паролей'], btn: 'Поделиться номером'},
    // воронка v2 (Ник 30.11): вход по номеру, что внутри, условия до регистрации, подписки картой «Онлайн»
    login: {pill: 'Безопасный вход', h: 'Номер — ваш *вход*', chips: ['Вход по номеру', 'Счёт и карты привязаны к нему']},
    inside: {pill: 'После регистрации', h: 'Что внутри *кошелька*', chips: ['Счёт в долларах', 'Международные карты', 'eSIM']},
    terms: {pill: 'До регистрации', h: 'Условия *открыты*', chips: ['Тарифы', 'Правила', 'Поддержка 24/7']},
    subs: {pill: 'Карта «{c}»', h: 'Подписки одной *картой*', chips: ['Музыка', 'Видео', 'ИИ-сервисы']},
    // пополнение набора (ТЗ Alt 01.12.2026): названия = заголовки; СБП, рубли и QR — только RU; «Пополнит близкий» убран (Ник 02.12)
    stable: {pill: 'USDT и USDC', h: 'Стейблкоины на *карту*', chips: ['1:1', 'Без лимита']},
    'sale-10': {pill: 'Только 24 часа', h: 'Заберите *скидку* на карту', discount: '−10%'},
    'sale-20': {pill: 'Только 24 часа', h: 'Заберите *скидку* на карту', discount: '−20%'},
    'sale-30': {pill: 'Только 24 часа', h: 'Заберите *скидку* на карту', discount: '−30%'},
    'sale-50': {pill: 'Только 24 часа', h: 'Заберите *скидку* на карту', discount: '−50%'},
    'sale-generic': {pill: 'Только 24 часа', h: 'Заберите *скидку* на карту', discount: 'Скидка'},
    'ny-raffle': {pill: 'Новогодний розыгрыш', h: 'Разыгрываем подарки к *Новому году*', chips: ['3 iPhone', '3 iPad', '3 пары наушников']},
    'gift-purchase': {pill: 'Подарки каждый день', h: 'Ваша покупка может стать *подарком*', chips: ['Платите картой как обычно', 'Случайные покупки оплатим мы', 'До 10 $'], receipt: 'Покупка', mark: 'Подарок'},
    'ny-steps': {pill: 'Как участвовать', h: 'Три шага до *розыгрыша*'},
    'ny-reminder': {pill: 'Розыгрыш скоро', h: 'Успейте принять *участие*', chips: ['iPhone', 'iPad', 'Наушники']},
    'gift-coffee': {pill: 'Подарок', h: 'Кофе за *наш счёт*', chips: ['Обычная покупка картой', 'Оплатим мы', 'Выбираем случайно'], receipt: 'Покупка', mark: 'Подарок'},
    'gift-reminder': {pill: 'Каждый день', h: 'Сегодня снова дарим *покупки*', chips: ['Новые победители каждый день', 'До 10 $ за покупку', 'Подарок виден в истории операций']},
    'gift-news': {pill: 'Новое', h: 'Дарим покупки *каждый день*', chips: ['Платите картой', 'Случайные покупки оплатим мы', 'До 10 $']},
    sale: {pill: 'Только 24 часа', h: 'Скидка на выпуск *карты*'},
    news: {pill: 'Наш канал', h: 'Будьте в *курсе*', chips: ['Новости', 'Обновления', 'Новые возможности']},
    waiting: {pill: 'Последнее напоминание', h: 'Кошелёк ждёт *вас*'},
    help: {pill: 'Поддержка 24/7', h: 'Поможем *разобраться*', chips: ['Напишите в чат', 'Ответим и поможем']},
    travelpay: {pill: 'Карта «{c}»', h: 'Платите в *поездках*', chips: ['Apple Pay и Google Pay', 'Онлайн и в магазинах']},
    global: {pill: 'Один счёт', h: 'Деньги стали *глобальными*', chips: ['Счёт в долларах', 'Карта в телефоне']},
    docs: {pill: 'Проверка личности', h: 'Подойдёт любой *документ*', chips: ['Паспорт', 'Загранпаспорт', 'ВНЖ', 'ID-карта', 'Водительское']},
    next: {pill: 'Что дальше', h: 'После проверки — *карта*', chips: ['Выпуск за пару минут', 'Три карты на выбор'], flag: 'Карта'},
    data: {pill: 'Ваши данные', h: 'Как мы работаем с *данными*', chips: ['Политика конфиденциальности', 'Поддержка 24/7']},
    rent: {pill: 'Пластиковая карта', h: 'Карта для аренды *авто*', chips: ['Прокат авто', 'Доставка включена']},
    sbp: {pill: 'Рублями', h: 'Пополнение через *СБП*', chips: ['До 250 000 ₽ за операцию', 'Число операций не ограничено']},
    howmuch: {pill: 'Пополнение', h: 'Сколько нужно на *карту*', chips: ['Цена карты', 'Плюс сумма на покупки'], mark: 'Хватает на карту'},
    esim: {pill: 'В приложении', h: 'eSIM для *поездок*', chips: ['Оплата с баланса', 'Карта не нужна']},
    usd: {pill: 'Счёт в долларах', h: 'Зачем баланс в *долларах*', chips: ['Цены сервисов в долларах', 'Видно, сколько спишется']},
    qr: {pill: 'В России', h: 'Оплата по *QR*', chips: ['Оплата с баланса']},
    abroad: {pill: 'Онлайн и в поездке', h: 'Покупки за *рубежом*', chips: ['Зарубежные магазины и сервисы', 'Списание в долларах']},
    back: {
      pill: 'Давно не виделись',
      h: 'Карта на месте и *работает*',
      live: 'Карта активна'
    }
  },
  en: {
    methods: {sbp: 'SBP', usdt: 'USDT', usdc: 'USDC'},
    cards: {online: 'Online payments', travel: 'Travel', plastic: 'Plastic'},
    balance: 'Balance',
    kyc: {
      pill: 'Sign-up complete',
      h: 'One step left to your *card*',
      steps: ['Photo of your ID', 'Selfie', 'Card is ready']
    },
    why: {
      pill: 'Standard at every bank',
      h: 'KYC is just an ID *check*',
      chips: ['ID and a selfie', 'Never sold']
    },
    retry: {
      pill: 'No big deal',
      h: 'Retake your ID *photo*',
      tips: ['Good light, no glare', 'The whole ID in frame', 'Details are sharp']
    },
    topup: {
      pill: 'ID check passed',
      h: 'Top up and get your *card*',
      plus: '+250.00 $'
    },
    issue: {
      pill: 'Money on your account',
      h: 'Time to get your *card*',
      cta: 'Issue a card'
    },
    pick: {
      h: 'Which card is *yours*?',
      best: 'Recommended',
      online: 'Subscriptions and online stores',
      travel: 'Apple Pay, Google Pay and online',
      plastic: 'Plus cash at ATMs'
    },
    first: {
      pill: 'Card issued',
      h: 'Make your first *purchase*',
      chips: ['Apple Pay and Google Pay', 'Card details for websites'],
      shop: 'Coffee', amount: '−4.50 $'
    },
    firstOnline: {chips: ['Card details for websites', 'Subscriptions and services'], shop: 'Subscription', amount: '−9.99 $'},
    welcome: {pill: 'International card', h: 'Ready in a couple of *minutes*'},
    hello: {pill: 'Welcome', h: 'Three cards to *choose from*', h1: 'Your card in a couple of *minutes*'},
    start: {pill: 'One step left', h: 'Share your *number*', tips: ['Button below the chat', 'Telegram sends it for you', 'No codes, no passwords'], btn: 'Share phone number'},
    intro: [
      {pill: 'International card', h: 'Ready in a couple of *minutes*', hm: 'Your card in *minutes*', chips: ['No bank visit']},
      {pill: 'Top up', h: 'Rubles or *crypto*', hc: 'Add funds in *crypto*'},
      {pill: 'One tap', h: 'Pay with your *phone*', chips: ['Apple Pay', 'Google Pay']},
      {pill: 'Online and on the go', h: 'Shop all over the *world*', chips: ['Subscriptions & services', 'Tickets & hotels']}
    ],
    // воронка v2 (Ник 30.11): вход по номеру, что внутри, условия до регистрации, подписки картой «Онлайн»
    login: {pill: 'Secure sign-in', h: 'Your number is your *login*', chips: ['Sign in with your number', 'Account and cards are tied to it']},
    inside: {pill: 'After sign-up', h: 'What’s inside the *wallet*', chips: ['USD account', 'International cards', 'eSIM']},
    terms: {pill: 'Before sign-up', h: 'Terms out in the *open*', chips: ['Fees', 'Rules', 'Support 24/7']},
    subs: {pill: '{c} card', h: 'All subscriptions on one *card*', chips: ['Music', 'Video', 'AI services']},
    stable: {pill: 'USDT and USDC', h: 'Stablecoins to your *card*', chips: ['1:1', 'No limit']},
    sale: {pill: '24 hours only', h: 'A discount on your *card*'},
    news: {pill: 'Our channel', h: 'Stay in the *loop*', chips: ['News', 'Updates', 'New features']},
    waiting: {pill: 'Last reminder', h: 'Your wallet is *waiting*'},
    help: {pill: 'Support 24/7', h: 'We’re here to *help*', chips: ['Message us in chat', 'We reply and help']},
    travelpay: {pill: '{c} card', h: 'Pay on your *travels*', chips: ['Apple Pay and Google Pay', 'Online and in stores']},
    global: {pill: 'One account', h: 'Money has gone *global*', chips: ['Dollar account', 'Card on your phone']},
    docs: {pill: 'ID check', h: 'Any ID *works*', chips: ['Passport', 'International passport', 'Residence permit', 'ID card', 'Driver’s license']},
    next: {pill: 'What’s next', h: 'After the check, your *card*', chips: ['Issued in minutes', 'Three cards to choose from'], flag: 'Card'},
    data: {pill: 'Your data', h: 'How we handle your *data*', chips: ['Privacy policy', 'Support 24/7']},
    rent: {pill: 'Plastic card', h: 'A card for car *rental*', chips: ['Car rental', 'Delivery included']},
    howmuch: {pill: 'Top-up', h: 'How much to put on the *card*', chips: ['Card price', 'Plus money to spend'], mark: 'Enough for the card'},
    esim: {pill: 'In the app', h: 'eSIM for your *trips*', chips: ['Pay from your balance', 'No card needed']},
    usd: {pill: 'Dollar account', h: 'Why a balance in *dollars*', chips: ['Services are priced in dollars', 'See what you’ll be charged']},
    abroad: {pill: 'Online and abroad', h: 'Shopping *abroad*', chips: ['Foreign stores and services', 'Charged in dollars']},
    back: {
      pill: 'Long time no see',
      h: 'Your card is here and *ready*',
      live: 'Card active'
    }
  }
  ,
  // Французский — на «ты», как в кошельке (lang-fr: «Ta carte est prête», «Émets ta carte»).
  // Перед ? : ! — узкий неразрывный пробел ( ), по правилам французского набора.
  fr: {
    methods: {sbp: 'SBP', usdt: 'USDT', usdc: 'USDC'},
    cards: {online: 'Paiements en ligne', travel: 'Voyages', plastic: 'Physique'},
    balance: 'Solde',
    kyc: {
      pill: 'Inscription terminée',
      h: 'Plus qu’une étape avant ta *carte*',
      steps: ['Photo du document', 'Selfie', 'Carte prête']
    },
    why: {
      pill: 'La norme dans toutes les banques',
      h: 'KYC : une simple vérification d’*identité*',
      chips: ['Document et selfie', 'Données jamais vendues']
    },
    retry: {
      pill: 'Pas de panique',
      h: 'Reprends la photo du *document*',
      tips: ['Bonne lumière, sans reflets', 'Document entier dans le cadre', 'Données bien lisibles']
    },
    topup: {
      pill: 'Vérification réussie',
      h: 'Recharge et émets ta *carte*',
      plus: '+250.00 $'
    },
    issue: {
      pill: 'L’argent est arrivé',
      h: 'Plus qu’à émettre ta *carte*',
      cta: 'Émettre la carte'
    },
    pick: {
      h: 'Quelle carte *choisir* ?',
      best: 'Recommandée',
      online: 'Abonnements et achats en ligne',
      travel: 'Apple Pay, Google Pay et en ligne',
      plastic: 'Plus les retraits aux distributeurs'
    },
    first: {
      pill: 'Carte émise',
      h: 'Fais ton premier *achat*',
      chips: ['Apple Pay et Google Pay', 'Paiement sur les sites'],
      shop: 'Café', amount: '−4.50 $'
    },
    firstOnline: {chips: ['Paiement sur les sites', 'Abonnements et services'], shop: 'Abonnement', amount: '−9.99 $'},
    welcome: {pill: 'Carte internationale', h: 'Prête en quelques *minutes*'},
    hello: {pill: 'Bienvenue', h: 'Trois cartes au *choix*', h1: 'Votre carte en quelques *minutes*'},
    start: {pill: 'Plus qu’une étape', h: 'Partagez votre *numéro*', tips: ['Bouton sous le chat', 'Telegram l’envoie pour vous', 'Ni code ni mot de passe'], btn: 'Partager mon numéro'},
    intro: [
      {pill: 'Carte internationale', h: 'Prête en quelques *minutes*', hm: 'Votre carte en quelques *minutes*', chips: ['Sans passer en agence']},
      {pill: 'Recharge', h: 'En roubles ou en *crypto*', hc: 'Rechargez en *crypto*'},
      {pill: 'D’un geste', h: 'Payez avec votre *téléphone*', chips: ['Apple Pay', 'Google Pay']},
      {pill: 'En ligne et en voyage', h: 'Achats partout dans le *monde*', chips: ['Abonnements et services', 'Billets et hôtels']}
    ],
    // воронка v2 (Ник 30.11): вход по номеру, что внутри, условия до регистрации, подписки картой «Онлайн»
    login: {pill: 'Connexion sécurisée', h: 'Votre numéro, votre *accès*', chips: ['Connexion par numéro', 'Compte et cartes y sont liés']},
    inside: {pill: 'Après l’inscription', h: 'Dans votre *portefeuille*', chips: ['Compte en dollars', 'Cartes internationales', 'eSIM']},
    terms: {pill: 'Avant l’inscription', h: 'Des conditions *claires*', chips: ['Tarifs', 'Règles', 'Support 24/7']},
    subs: {pill: 'Carte « {c} »', h: 'Vos abonnements sur une *carte*', chips: ['Musique', 'Vidéo', 'Services d’IA']},
    stable: {pill: 'USDT et USDC', h: 'Des stablecoins sur la *carte*', chips: ['1:1', 'Sans limite']},
    sale: {pill: '24 heures seulement', h: 'Une remise sur votre *carte*'},
    news: {pill: 'Notre canal', h: 'Restez *informé*', chips: ['Actualités', 'Mises à jour', 'Nouveautés']},
    waiting: {pill: 'Dernier rappel', h: 'Votre portefeuille vous *attend*'},
    help: {pill: 'Support 24/7', h: 'On est là pour vous *aider*', chips: ['Écrivez-nous dans le chat', 'On répond et on aide']},
    travelpay: {pill: 'Carte « {c} »', h: 'Payez en *voyage*', chips: ['Apple Pay et Google Pay', 'En ligne et en magasin']},
    global: {pill: 'Un seul compte', h: 'L’argent devient *mondial*', chips: ['Compte en dollars', 'Carte dans le téléphone']},
    docs: {pill: 'Vérification d’identité', h: 'Tout document *convient*', chips: ['Passeport', 'Passeport international', 'Titre de séjour', 'Carte d’identité', 'Permis de conduire']},
    next: {pill: 'Et ensuite', h: 'Après la vérification, la *carte*', chips: ['Émise en quelques minutes', 'Trois cartes au choix'], flag: 'Carte'},
    data: {pill: 'Vos données', h: 'Comment nous traitons vos *données*', chips: ['Politique de confidentialité', 'Support 24/7']},
    rent: {pill: 'Carte physique', h: 'Une carte pour louer une *voiture*', chips: ['Location de voiture', 'Livraison incluse']},
    howmuch: {pill: 'Recharge', h: 'Combien mettre sur la *carte*', chips: ['Prix de la carte', 'Plus vos achats'], mark: 'Assez pour la carte'},
    esim: {pill: 'Dans l’app', h: 'eSIM pour vos *voyages*', chips: ['Payée avec le solde', 'Pas besoin de carte']},
    usd: {pill: 'Compte en dollars', h: 'Pourquoi un solde en *dollars*', chips: ['Services facturés en dollars', 'Montant débité visible']},
    abroad: {pill: 'En ligne et en voyage', h: 'Achats à l’*étranger*', chips: ['Boutiques et services étrangers', 'Débit en dollars']},
    back: {
      pill: 'Ça fait longtemps !',
      h: 'Ta carte est là et *prête*',
      live: 'Carte active'
    }
  },
  // Испанский — на «tú», как кошелёк (i18n_es: «Emite tu tarjeta», «Tu tarjeta está lista»)
  // и тексты воронки (i18n/funnel.go). Названия карт — из кошелька: Viajes, Pagos online, Física.
  es: {
    methods: {sbp: 'SBP', usdt: 'USDT', usdc: 'USDC'},
    cards: {online: 'Pagos online', travel: 'Viajes', plastic: 'Física'},
    balance: 'Saldo',
    kyc: {
      pill: 'Registro completado',
      h: 'Te falta un paso para tu *tarjeta*',
      steps: ['Foto del documento', 'Selfie', 'Tarjeta lista']
    },
    why: {
      pill: 'Estándar en todos los bancos',
      h: 'KYC: solo verificamos tu *identidad*',
      chips: ['Documento y selfie', 'No vendemos tus datos']
    },
    retry: {
      pill: 'No pasa nada',
      h: 'Vuelve a fotografiar el *documento*',
      tips: ['Buena luz, sin reflejos', 'El documento entero', 'Datos bien legibles']
    },
    topup: {
      pill: 'Verificación completada',
      h: 'Recarga y emite tu *tarjeta*',
      plus: '+250.00 $'
    },
    issue: {
      pill: 'Dinero en tu cuenta',
      h: 'Solo falta emitir tu *tarjeta*',
      cta: 'Emitir la tarjeta'
    },
    pick: {
      h: '¿Qué tarjeta *elegir*?',
      best: 'Recomendada',
      online: 'Suscripciones y tiendas en línea',
      travel: 'Apple Pay, Google Pay y online',
      plastic: 'Y retiros en cajeros'
    },
    first: {
      pill: 'Tarjeta emitida',
      h: 'Haz tu primera *compra*',
      chips: ['Apple Pay y Google Pay', 'Datos para sitios web'],
      shop: 'Café', amount: '−4.50 $'
    },
    firstOnline: {chips: ['Datos para sitios web', 'Suscripciones y servicios'], shop: 'Suscripción', amount: '−9.99 $'},
    welcome: {pill: 'Tarjeta internacional', h: 'Lista en un par de *minutos*'},
    hello: {pill: 'Te damos la bienvenida', h: 'Tres tarjetas para *elegir*', h1: 'Tu tarjeta en un par de *minutos*'},
    start: {pill: 'Solo falta un paso', h: 'Comparte tu *número*', tips: ['Botón bajo el chat', 'Telegram lo envía solo', 'Sin códigos ni contraseñas'], btn: 'Compartir número de teléfono'},
    intro: [
      {pill: 'Tarjeta internacional', h: 'Lista en un par de *minutos*', hm: 'Tu tarjeta en *minutos*', chips: ['Sin ir al banco']},
      {pill: 'Recarga', h: 'Con rublos o *cripto*', hc: 'Recargue con *cripto*'},
      {pill: 'Con un toque', h: 'Paga con el *móvil*', chips: ['Apple Pay', 'Google Pay']},
      {pill: 'Online y de viaje', h: 'Compras en todo el *mundo*', chips: ['Suscripciones y servicios', 'Billetes y hoteles']}
    ],
    // воронка v2 (Ник 30.11): вход по номеру, что внутри, условия до регистрации, подписки картой «Онлайн»
    login: {pill: 'Acceso seguro', h: 'Su número es su *acceso*', chips: ['Acceso con su número', 'Cuenta y tarjetas vinculadas']},
    inside: {pill: 'Tras el registro', h: 'Qué hay en la *billetera*', chips: ['Cuenta en dólares', 'Tarjetas internacionales', 'eSIM']},
    terms: {pill: 'Antes del registro', h: 'Condiciones *claras*', chips: ['Tarifas', 'Reglas', 'Soporte 24/7']},
    subs: {pill: 'Tarjeta «{c}»', h: 'Suscripciones con una *tarjeta*', chips: ['Música', 'Vídeo', 'Servicios de IA']},
    stable: {pill: 'USDT y USDC', h: 'Stablecoins a tu *tarjeta*', chips: ['1:1', 'Sin límite']},
    sale: {pill: 'Solo 24 horas', h: 'Descuento en tu *tarjeta*'},
    news: {pill: 'Nuestro canal', h: 'Mantente al *día*', chips: ['Noticias', 'Actualizaciones', 'Nuevas funciones']},
    waiting: {pill: 'Último recordatorio', h: 'Tu billetera te *espera*'},
    help: {pill: 'Soporte 24/7', h: 'Te *ayudamos*', chips: ['Escríbenos en el chat', 'Respondemos y ayudamos']},
    travelpay: {pill: 'Tarjeta «{c}»', h: 'Paga en tus *viajes*', chips: ['Apple Pay y Google Pay', 'Online y en tiendas']},
    global: {pill: 'Una sola cuenta', h: 'El dinero se volvió *global*', chips: ['Cuenta en dólares', 'Tarjeta en el móvil']},
    docs: {pill: 'Verificación de identidad', h: 'Sirve cualquier *documento*', chips: ['Pasaporte', 'Pasaporte internacional', 'Permiso de residencia', 'DNI', 'Licencia de conducir']},
    next: {pill: 'Qué sigue', h: 'Tras la verificación, la *tarjeta*', chips: ['Emitida en minutos', 'Tres tarjetas para elegir'], flag: 'Tarjeta'},
    data: {pill: 'Tus datos', h: 'Cómo tratamos tus *datos*', chips: ['Política de privacidad', 'Soporte 24/7']},
    rent: {pill: 'Tarjeta física', h: 'Tarjeta para alquilar un *coche*', chips: ['Alquiler de coches', 'Envío incluido']},
    howmuch: {pill: 'Recarga', h: 'Cuánto poner en la *tarjeta*', chips: ['Precio de la tarjeta', 'Más lo que vas a gastar'], mark: 'Alcanza para la tarjeta'},
    esim: {pill: 'En la app', h: 'eSIM para tus *viajes*', chips: ['Pago con el saldo', 'Sin tarjeta']},
    usd: {pill: 'Cuenta en dólares', h: 'Por qué un saldo en *dólares*', chips: ['Servicios cobrados en dólares', 'Ves cuánto se cobra']},
    abroad: {pill: 'Online y de viaje', h: 'Compras en el *extranjero*', chips: ['Tiendas y servicios extranjeros', 'Cargo en dólares']},
    back: {
      pill: '¡Cuánto tiempo!',
      h: 'Tu tarjeta sigue aquí y *lista*',
      live: 'Tarjeta activa'
    }
  },
  // Португальский — бразильский, на «você», как кошелёк (i18n_pt: «Emita seu cartão») и тексты
  // воронки («Recarregue», «Faça sua primeira compra»). Карты: Viagens, Pagamentos online, Físico.
  pt: {
    methods: {sbp: 'SBP', usdt: 'USDT', usdc: 'USDC'},
    cards: {online: 'Pagamentos online', travel: 'Viagens', plastic: 'Físico'},
    balance: 'Saldo',
    kyc: {
      pill: 'Cadastro concluído',
      h: 'Falta um passo para o seu *cartão*',
      steps: ['Foto do documento', 'Selfie', 'Cartão pronto']
    },
    why: {
      pill: 'Padrão em todos os bancos',
      h: 'KYC é só uma verificação de *identidade*',
      chips: ['Documento e selfie', 'Nunca vendemos dados']
    },
    retry: {
      pill: 'Sem problema',
      h: 'Refaça a foto do *documento*',
      tips: ['Boa luz, sem reflexos', 'Documento inteiro na foto', 'Dados bem legíveis']
    },
    topup: {
      pill: 'Verificação concluída',
      h: 'Recarregue e emita seu *cartão*',
      plus: '+250.00 $'
    },
    issue: {
      pill: 'Dinheiro na conta',
      h: 'Só falta emitir seu *cartão*',
      cta: 'Emitir o cartão'
    },
    pick: {
      h: 'Qual cartão *escolher*?',
      best: 'Recomendado',
      online: 'Assinaturas e lojas online',
      travel: 'Apple Pay, Google Pay e online',
      plastic: 'E saques em caixas eletrônicos'
    },
    first: {
      pill: 'Cartão emitido',
      h: 'Faça sua primeira *compra*',
      chips: ['Apple Pay e Google Pay', 'Dados para sites'],
      shop: 'Café', amount: '−4.50 $'
    },
    firstOnline: {chips: ['Dados para sites', 'Assinaturas e serviços'], shop: 'Assinatura', amount: '−9.99 $'},
    welcome: {pill: 'Cartão internacional', h: 'Pronto em poucos *minutos*'},
    hello: {pill: 'Boas-vindas', h: 'Três cartões para *escolher*', h1: 'Seu cartão em poucos *minutos*'},
    start: {pill: 'Falta só um passo', h: 'Compartilhe seu *número*', tips: ['Botão abaixo do chat', 'O Telegram envia sozinho', 'Sem códigos nem senhas'], btn: 'Compartilhar número'},
    intro: [
      {pill: 'Cartão internacional', h: 'Pronto em poucos *minutos*', hm: 'Seu cartão em *minutos*', chips: ['Sem ir ao banco']},
      {pill: 'Recarga', h: 'Com rublos ou *cripto*', hc: 'Recarregue com *cripto*'},
      {pill: 'Em um toque', h: 'Pague com o *celular*', chips: ['Apple Pay', 'Google Pay']},
      {pill: 'Online e em viagens', h: 'Compras no mundo *todo*', chips: ['Assinaturas e serviços', 'Passagens e hotéis']}
    ],
    // воронка v2 (Ник 30.11): вход по номеру, что внутри, условия до регистрации, подписки картой «Онлайн»
    login: {pill: 'Acesso seguro', h: 'Seu número é seu *acesso*', chips: ['Acesso pelo número', 'Conta e cartões vinculados']},
    inside: {pill: 'Após o cadastro', h: 'O que tem na *carteira*', chips: ['Conta em dólares', 'Cartões internacionais', 'eSIM']},
    terms: {pill: 'Antes do cadastro', h: 'Condições *claras*', chips: ['Tarifas', 'Regras', 'Suporte 24/7']},
    subs: {pill: 'Cartão «{c}»', h: 'Assinaturas em um só *cartão*', chips: ['Música', 'Vídeo', 'Serviços de IA']},
    stable: {pill: 'USDT e USDC', h: 'Stablecoins no *cartão*', chips: ['1:1', 'Sem limite']},
    sale: {pill: 'Só 24 horas', h: 'Desconto no seu *cartão*'},
    news: {pill: 'Nosso canal', h: 'Fique por *dentro*', chips: ['Notícias', 'Atualizações', 'Novos recursos']},
    waiting: {pill: 'Último lembrete', h: 'Sua carteira está *esperando*'},
    help: {pill: 'Suporte 24/7', h: 'A gente te *ajuda*', chips: ['Escreva no chat', 'Respondemos e ajudamos']},
    travelpay: {pill: 'Cartão «{c}»', h: 'Pague nas *viagens*', chips: ['Apple Pay e Google Pay', 'Online e nas lojas']},
    global: {pill: 'Uma só conta', h: 'O dinheiro ficou *global*', chips: ['Conta em dólares', 'Cartão no celular']},
    docs: {pill: 'Verificação de identidade', h: 'Qualquer documento *serve*', chips: ['Passaporte', 'Passaporte internacional', 'Autorização de residência', 'RG', 'CNH']},
    next: {pill: 'O que vem depois', h: 'Depois da verificação, o *cartão*', chips: ['Emitido em minutos', 'Três cartões para escolher'], flag: 'Cartão'},
    data: {pill: 'Seus dados', h: 'Como tratamos seus *dados*', chips: ['Política de privacidade', 'Suporte 24/7']},
    rent: {pill: 'Cartão físico', h: 'Cartão para alugar *carro*', chips: ['Aluguel de carro', 'Entrega inclusa']},
    howmuch: {pill: 'Recarga', h: 'Quanto pôr no *cartão*', chips: ['Preço do cartão', 'Mais o valor das compras'], mark: 'Dá para o cartão'},
    esim: {pill: 'No app', h: 'eSIM para *viagens*', chips: ['Pago com o saldo', 'Sem precisar de cartão']},
    usd: {pill: 'Conta em dólares', h: 'Por que saldo em *dólares*', chips: ['Serviços cobrados em dólares', 'Você vê quanto vai sair']},
    abroad: {pill: 'Online e em viagem', h: 'Compras no *exterior*', chips: ['Lojas e serviços do exterior', 'Cobrança em dólares']},
    back: {
      pill: 'Quanto tempo!',
      h: 'Seu cartão está aqui e *pronto*',
      live: 'Cartão ativo'
    }
  },
  // Тайский — вежливо-нейтральный, как кошелёк (i18n_th: «ออกบัตร», «บัตรพร้อมแล้ว») и тексты
  // воронки. Карты: ท่องเที่ยว, ชำระเงินออนไลน์, พลาสติก. Пробелов между словами нет — склейки нет.
  th: {
    methods: {sbp: 'SBP', usdt: 'USDT', usdc: 'USDC'},
    cards: {online: 'ชำระเงินออนไลน์', travel: 'ท่องเที่ยว', plastic: 'พลาสติก'},
    balance: 'ยอดเงิน',
    kyc: {
      pill: 'สมัครเรียบร้อยแล้ว',
      h: 'อีกขั้นเดียวก็จะได้*บัตร*แล้ว',
      steps: ['ถ่ายรูปเอกสาร', 'เซลฟี', 'บัตรพร้อม']
    },
    why: {
      pill: 'มาตรฐานของทุกธนาคาร',
      h: 'KYC คือการยืนยัน*ตัวตน*',
      chips: ['เอกสารและเซลฟี', 'เราไม่ขายข้อมูล']
    },
    retry: {
      pill: 'ไม่เป็นไร',
      h: 'ถ่าย*เอกสาร*ใหม่',
      tips: ['แสงดี ไม่มีแสงสะท้อน', 'เอกสารอยู่ในกรอบครบ', 'ข้อมูลอ่านได้ชัด']
    },
    topup: {
      pill: 'ยืนยันตัวตนแล้ว',
      h: 'เติมเงินแล้วออก*บัตร*',
      plus: '+250.00 $'
    },
    issue: {
      pill: 'เงินเข้าบัญชีแล้ว',
      h: 'เหลือแค่ออก*บัตร*',
      cta: 'ออกบัตร'
    },
    pick: {
      h: 'เลือก*บัตร*ใบไหนดี?',
      best: 'แนะนำ',
      online: 'สมัครสมาชิกและร้านค้าออนไลน์',
      travel: 'Apple Pay, Google Pay และออนไลน์',
      plastic: 'และถอนเงินสดที่ ATM'
    },
    first: {
      pill: 'ออกบัตรให้แล้ว',
      h: 'ซื้อของ*ครั้งแรก*',
      chips: ['Apple Pay และ Google Pay', 'ข้อมูลบัตรสำหรับเว็บไซต์'],
      shop: 'กาแฟ', amount: '−4.50 $'
    },
    firstOnline: {chips: ['ข้อมูลบัตรสำหรับเว็บไซต์', 'สมัครสมาชิกและบริการ'], shop: 'ค่าสมาชิก', amount: '−9.99 $'},
    welcome: {pill: 'บัตรใช้ได้ทั่วโลก', h: 'พร้อมใช้ในไม่กี่*นาที*'},
    hello: {pill: 'ยินดีต้อนรับ', h: 'บัตรให้*เลือก* 3 แบบ', h1: 'บัตรของคุณในไม่กี่*นาที*'},
    start: {pill: 'เหลืออีกขั้นเดียว', h: 'แชร์*เบอร์โทร*ของคุณ', tips: ['ปุ่มอยู่ใต้แชท', 'Telegram ส่งให้เอง', 'ไม่ต้องใช้รหัสใดๆ'], btn: 'แชร์หมายเลขโทรศัพท์'},
    intro: [
      {pill: 'บัตรใช้ได้ทั่วโลก', h: 'พร้อมใช้ในไม่กี่*นาที*', hm: 'บัตรของคุณในไม่กี่*นาที*', chips: ['ไม่ต้องไปธนาคาร']},
      {pill: 'เติมเงิน', h: 'ด้วยรูเบิลหรือ*คริปโต*', hc: 'เติมเงินด้วย*คริปโต*'},
      {pill: 'แตะครั้งเดียว', h: 'จ่ายด้วย*โทรศัพท์*', chips: ['Apple Pay', 'Google Pay']},
      {pill: 'ออนไลน์และเดินทาง', h: 'ช้อปได้*ทั่วโลก*', chips: ['สมัครสมาชิกและบริการ', 'ตั๋วและโรงแรม']}
    ],
    // воронка v2 (Ник 30.11): вход по номеру, что внутри, условия до регистрации, подписки картой «Онлайн»
    login: {pill: 'เข้าสู่ระบบอย่างปลอดภัย', h: 'เบอร์โทรคือ*ทางเข้า*ของคุณ', chips: ['เข้าสู่ระบบด้วยเบอร์โทร', 'บัญชีและบัตรผูกกับเบอร์นี้']},
    inside: {pill: 'หลังลงทะเบียน', h: 'มีอะไรใน*กระเป๋าเงิน*', chips: ['บัญชีดอลลาร์', 'บัตรต่างประเทศ', 'eSIM']},
    terms: {pill: 'ก่อนลงทะเบียน', h: 'เงื่อนไข*โปร่งใส*', chips: ['ค่าธรรมเนียม', 'กฎการใช้งาน', 'ซัพพอร์ต 24/7']},
    subs: {pill: 'บัตร {c}', h: 'ทุกการสมัครสมาชิกใน*บัตรเดียว*', chips: ['เพลง', 'วิดีโอ', 'บริการ AI']},
    stable: {pill: 'USDT และ USDC', h: 'Stablecoin เข้า*บัตร*', chips: ['1:1', 'ไม่จำกัด']},
    sale: {pill: 'เฉพาะ 24 ชั่วโมง', h: 'ส่วนลดค่าออก*บัตร*'},
    news: {pill: 'ช่องของเรา', h: 'ไม่พลาด*ข่าวสาร*', chips: ['ข่าว', 'อัปเดต', 'ฟีเจอร์ใหม่']},
    waiting: {pill: 'แจ้งเตือนครั้งสุดท้าย', h: 'กระเป๋าเงิน*รอคุณอยู่*'},
    help: {pill: 'ซัพพอร์ต 24/7', h: 'เราพร้อม*ช่วย*', chips: ['ทักแชทได้เลย', 'เราตอบและช่วยเหลือ']},
    travelpay: {pill: 'บัตร {c}', h: 'จ่ายระหว่าง*เดินทาง*', chips: ['Apple Pay และ Google Pay', 'ออนไลน์และในร้านค้า']},
    global: {pill: 'บัญชีเดียว', h: 'เงินที่ใช้ได้*ทั่วโลก*', chips: ['บัญชีดอลลาร์', 'บัตรในมือถือ']},
    docs: {pill: 'ยืนยันตัวตน', h: 'ใช้*เอกสาร*ใดก็ได้', chips: ['พาสปอร์ต', 'หนังสือเดินทางต่างประเทศ', 'ใบอนุญาตพำนัก', 'บัตรประจำตัว', 'ใบขับขี่']},
    next: {pill: 'ขั้นต่อไป', h: 'ยืนยันแล้ว รับ*บัตร*', chips: ['ออกบัตรในไม่กี่นาที', 'บัตรให้เลือก 3 แบบ'], flag: 'บัตร'},
    data: {pill: 'ข้อมูลของคุณ', h: 'เราดูแล*ข้อมูล*อย่างไร', chips: ['นโยบายความเป็นส่วนตัว', 'ซัพพอร์ต 24/7']},
    rent: {pill: 'บัตรพลาสติก', h: 'บัตรสำหรับ*เช่ารถ*', chips: ['เช่ารถ', 'รวมค่าจัดส่ง']},
    howmuch: {pill: 'เติมเงิน', h: 'ต้องเติมเท่าไรสำหรับ*บัตร*', chips: ['ราคาบัตร', 'บวกยอดใช้จ่าย'], mark: 'พอสำหรับบัตร'},
    esim: {pill: 'ในแอป', h: 'eSIM สำหรับ*เดินทาง*', chips: ['จ่ายจากยอดเงิน', 'ไม่ต้องใช้บัตร']},
    usd: {pill: 'บัญชีดอลลาร์', h: 'ทำไมยอดเงินเป็น*ดอลลาร์*', chips: ['ราคาบริการเป็นดอลลาร์', 'รู้ยอดที่จะถูกหัก']},
    abroad: {pill: 'ออนไลน์และต่างประเทศ', h: 'ช้อปปิ้ง*ต่างประเทศ*', chips: ['ร้านค้าและบริการต่างประเทศ', 'ตัดเงินเป็นดอลลาร์']},
    back: {
      pill: 'ไม่ได้เจอกันนาน',
      h: 'บัตรยัง*พร้อมใช้*',
      live: 'บัตรพร้อมใช้งาน'
    }
  }
};
