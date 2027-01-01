// Усі тексти сайту. Порядок у кожному рядку: українська, англійська, російська.
export const LANGS = ['uk', 'en', 'ru'];
export const FILES = { uk: '', en: 'en.html', ru: 'ru.html' };
const t = (uk, en, ru) => ({ uk, en, ru });

export const UI = {
  name: t('Андрій Дутчак', 'Andrii Dutchak', 'Андрей Дутчак'),
  title: t('Сайти, Telegram-боти й програми на замовлення. Андрій Дутчак', 'Websites, Telegram bots and software to order. Andrii Dutchak', 'Сайты, Telegram-боты и программы на заказ. Андрей Дутчак'),
  desc: t('Роботи, послуги й ціни в євро. Порахуйте вартість сайту, бота чи застосунку за хвилину й надішліть замовлення в Telegram.', 'Work, services and prices in euros. Estimate a website, bot or app in a minute and send the order in Telegram.', 'Работы, услуги и цены в евро. Посчитайте стоимость сайта, бота или приложения за минуту и отправьте заказ в Telegram.'),
  skip: t('До робіт', 'Skip to work', 'К работам'),
  langLabel: t('Мова сайту', 'Site language', 'Язык сайта'),
  navLabel: t('Розділи', 'Sections', 'Разделы'),
  navWork: t('Роботи', 'Work', 'Работы'),
  navServices: t('Послуги', 'Services', 'Услуги'),
  navCalc: t('Ціна', 'Price', 'Цена'),
  navContact: t('Контакти', 'Contact', 'Контакты'),
  h1: t('Сайти, боти й програми для вашої справи', 'Websites, bots and software for your business', 'Сайты, боты и программы для вашего дела'),
  lead: t('Я Андрій Дутчак, веброзробник. Роблю сайти, Telegram-боти й застосунки, пов’язую сервіси між собою й сам запускаю все це на сервері.', 'I’m Andrii Dutchak, a web developer. I build websites, Telegram bots and apps, connect services to each other, and put it all live on a server myself.', 'Я Андрей Дутчак, веб-разработчик. Делаю сайты, Telegram-боты и приложения, связываю сервисы между собой и сам запускаю всё это на сервере.'),
  ctaCalc: t('Порахувати ціну', 'Estimate the price', 'Посчитать цену'),
  ctaWork: t('Подивитися роботи', 'See the work', 'Посмотреть работы'),
  altMovnyk: t('Головна сторінка сайту Мовник', 'Movnyk website home page', 'Главная страница сайта Мовник'),
  altPhrases: t('Розмовник у застосунку Мовник: фрази для лікаря', 'Movnyk app phrasebook: phrases for a doctor’s visit', 'Разговорник в приложении Мовник: фразы для врача'),
  altLessons: t('Уроки в застосунку Мовник', 'Lessons in the Movnyk app', 'Уроки в приложении Мовник'),
  workH: t('Роботи', 'Work', 'Работы'),
  workP: t('Тут лише справжні роботи. Де є посилання, можна зайти й спробувати самому.', 'Only real projects here. Where there’s a link, you can go in and try it yourself.', 'Здесь только настоящие работы. Где есть ссылка, можно зайти и попробовать самому.'),
  task: t('Завдання', 'The task', 'Задача'),
  done: t('Що зроблено', 'What I built', 'Что сделано'),
  servicesH: t('Послуги', 'Services', 'Услуги'),
  servicesP: t('Ціни орієнтовні, у євро. Точну назву після короткої розмови, коли зрозумію вашу задачу.', 'Prices are estimates in euros. You get the exact one after a short talk, once I understand what you need.', 'Цены ориентировочные, в евро. Точную назову после короткого разговора, когда пойму вашу задачу.'),
  sample: t('Приклад:', 'Example:', 'Пример:'),
  forYou: t('Зробимо під вас', 'Built around your needs', 'Сделаем под вас'),
  count: t('Порахувати', 'Estimate', 'Посчитать'),
  calcH: t('Порахуйте свою ціну', 'Work out your price', 'Посчитайте свою цену'),
  calcP: t('Три питання, і сума готова. Її можна одразу надіслати мені.', 'Three questions and the total is ready. You can send it to me right away.', 'Три вопроса, и сумма готова. Её можно сразу отправить мне.'),
  step1: t('Що потрібно?', 'What do you need?', 'Что нужно?'),
  step2: t('Якого розміру?', 'How big is it?', 'Какого размера?'),
  step3: t('Що додати?', 'Anything to add?', 'Что добавить?'),
  step4: t('Разом', 'Total', 'Итого'),
  noJs: t('Щоб порахувати ціну тут, увімкніть JavaScript. Або просто напишіть мені в Telegram: @in_tern.', 'Turn on JavaScript to use the calculator, or just message me on Telegram: @in_tern.', 'Чтобы посчитать цену здесь, включите JavaScript. Или просто напишите мне в Telegram: @in_tern.'),
  contactH: t('Розкажіть, що потрібно', 'Tell me what you need', 'Расскажите, что нужно'),
  contactP: t('Напишіть двома реченнями, що маєте й чого хочете. Відповім, чи візьмуся, скільки це коштує й коли буде готово.', 'Write a couple of sentences about what you have and what you want. I’ll tell you if I can take it on, what it costs and when it’ll be ready.', 'Напишите в двух предложениях, что есть и чего хотите. Отвечу, возьмусь ли, сколько это стоит и когда будет готово.'),
  tgBtn: t('Написати в Telegram', 'Message me on Telegram', 'Написать в Telegram'),
  mail: t('Пошта', 'Email', 'Почта'),
  resume: t('Резюме', 'Resume', 'Резюме'),
  resumeText: t('досвід і навички на dutchak.site', 'experience and skills at dutchak.site', 'опыт и навыки на dutchak.site'),
  toTop: t('Вгору', 'Back to top', 'Наверх'),
};

export const WORKS = {
  movnyk: {
    name: t('Мовник', 'Movnyk', 'Мовник'),
    what: t('Сайт, застосунок у Telegram і бот для тих, хто переїхав і вчить мову країни.', 'A website, a Telegram app and a bot for people who have moved and are learning the local language.', 'Сайт, приложение в Telegram и бот для тех, кто переехал и учит язык страны.'),
    task: t('Дати людині заговорити в лікаря, у банку чи на роботі, не встановлюючи ще одну програму.', 'Help people speak up at the doctor’s, the bank or work without installing one more app.', 'Помочь человеку заговорить у врача, в банке или на работе, не устанавливая ещё одну программу.'),
    done: t('Короткі уроки, розмовна практика й розмовник на 13 ситуацій. Працює в Telegram і в браузері, сайт чотирма мовами, оплата просто в Telegram. Сервер, щоденні копії й сповіщення про збої теж на мені.', 'Short lessons, speaking practice and a phrasebook for 13 situations. It runs in Telegram and in the browser, the site is in four languages, and payment happens inside Telegram. The server, daily backups and failure alerts are mine too.', 'Короткие уроки, разговорная практика и разговорник на 13 ситуаций. Работает в Telegram и в браузере, сайт на четырёх языках, оплата прямо в Telegram. Сервер, ежедневные копии и уведомления о сбоях тоже на мне.'),
    stack: 'React, TypeScript, Python, FastAPI, Docker',
    links: [['https://movnyk.fun', t('Відкрити сайт', 'Open the website', 'Открыть сайт')], ['https://t.me/Limba_Teacher_bot', t('Відкрити в Telegram', 'Open in Telegram', 'Открыть в Telegram')]],
  },
  adm: {
    name: t('ADM Tools', 'ADM Tools', 'ADM Tools'),
    what: t('Сайт з інструментами для веброзробників і системних адміністраторів.', 'A website with everyday tools for web developers and system administrators.', 'Сайт с инструментами для веб-разработчиков и системных администраторов.'),
    task: t('Не шукати щоразу окремий сайт для кожної перевірки.', 'Stop hunting for a separate site every time something needs checking.', 'Не искать каждый раз отдельный сайт для каждой проверки.'),
    done: t('Вставляєте домен, підмережу чи рядок cron, і сайт сам підбирає інструмент. Є перевірка DNS, IP і швидкості, калькулятор підмереж, JSON, паролі.', 'You paste a domain, a subnet or a cron line and the site picks the tool. It covers DNS, IP and speed checks, a subnet calculator, JSON and passwords.', 'Вставляете домен, подсеть или строку cron, и сайт сам подбирает инструмент. Есть проверка DNS, IP и скорости, калькулятор подсетей, JSON, пароли.'),
    stack: 'JavaScript, Node.js, Docker, Caddy',
    alt: t('Головна сторінка ADM Tools', 'ADM Tools home page', 'Главная страница ADM Tools'),
    links: [['https://adm-tools.top', t('Відкрити сайт', 'Open the website', 'Открыть сайт')]],
  },
  bots: {
    name: t('Telegram-боти', 'Telegram bots', 'Telegram-боты'),
    what: t('Троє моїх ботів, якими користуюся сам. Такого ж можна зробити під вашу роботу.', 'Three bots I made and use myself. One like these can be built for your work.', 'Три моих бота, которыми пользуюсь сам. Такого же можно сделать под вашу работу.'),
  },
  vdent: {
    name: t('V_Dent', 'V_Dent', 'V_Dent'),
    badge: t('Незабаром запуск', 'Launching soon', 'Скоро запуск'),
    what: t('Новий сайт стоматологічної клініки в Братиславі.', 'A new website for a dental clinic in Bratislava.', 'Новый сайт стоматологической клиники в Братиславе.'),
    task: t('Оновити застарілий сайт так, щоб ціни клініка міняла сама, без розробника.', 'Replace a dated site with one where the clinic changes its prices without a developer.', 'Обновить устаревший сайт так, чтобы цены клиника меняла сама, без разработчика.'),
    done: t('Дизайн і розробка з нуля. Закрита сторінка на 118 цін із чернеткою, переглядом перед публікацією й копіями. Повзунок «до і після», форма звернення, зручна версія для телефона.', 'Design and development from scratch. A private page for 118 prices with drafts, a review step before publishing and backups. A before and after slider, a contact form and a proper phone version.', 'Дизайн и разработка с нуля. Закрытая страница на 118 цен с черновиком, просмотром перед публикацией и копиями. Ползунок «до и после», форма обращения, удобная версия для телефона.'),
    stack: 'HTML, CSS, JavaScript, PHP',
    alt: t('Перший екран сайту клініки на комп’ютері й телефоні', 'The clinic website on a computer and a phone', 'Первый экран сайта клиники на компьютере и телефоне'),
    links: [],
  },
  nadiia: {
    name: t('Надія', 'Nadiia', 'Надия'),
    what: t('Інтернет-магазин білизни, домашнього одягу й спортивних костюмів.', 'An online store for lingerie, homewear and tracksuits.', 'Интернет-магазин белья, домашней одежды и спортивных костюмов.'),
    task: t('Щоб покупець сам знайшов річ і замовив її онлайн.', 'Let shoppers find an item and order it online on their own.', 'Чтобы покупатель сам нашёл вещь и заказал её онлайн.'),
    done: t('Каталог із категоріями, пошук, кошик, кабінет покупця, відгуки про товари й новини.', 'A catalog with categories, search, a cart, customer accounts, product reviews and news.', 'Каталог с категориями, поиск, корзина, кабинет покупателя, отзывы о товарах и новости.'),
    stack: 'OpenCart, PHP, MySQL',
    alt: t('Головна сторінка магазину Надія', 'Nadiia store home page', 'Главная страница магазина Надия'),
    links: [['https://nadiyya.com.ua/', t('Відкрити магазин', 'Open the store', 'Открыть магазин')]],
  },
  farbalak: {
    name: t('Фарба-Лак', 'FarbaLak', 'Фарба-Лак'),
    what: t('Інтернет-магазин фарб і лаків у Калуші, роздріб і гурт.', 'An online store for paints and varnishes in Kalush, retail and wholesale.', 'Интернет-магазин красок и лаков в Калуше, розница и опт.'),
    task: t('Щоб серед багатьох марок і підкатегорій легко було знайти потрібну фарбу.', 'Make the right paint easy to find among many brands and subcategories.', 'Чтобы среди многих марок и подкатегорий легко было найти нужную краску.'),
    done: t('Увесь магазин від початку до кінця: каталог із підкатегоріями, пошук і сортування, сторінки брендів, порівняння товарів, кошик і кабінет.', 'The whole store from start to finish: a catalog with subcategories, search and sorting, brand pages, product comparison, a cart and accounts.', 'Весь магазин от начала до конца: каталог с подкатегориями, поиск и сортировка, страницы брендов, сравнение товаров, корзина и кабинет.'),
    stack: 'OpenCart, PHP, MySQL',
    alt: t('Головна сторінка магазину Фарба-Лак', 'FarbaLak store home page', 'Главная страница магазина Фарба-Лак'),
    links: [['https://farbalak.if.ua/', t('Відкрити магазин', 'Open the store', 'Открыть магазин')]],
  },
};

export const BOTS = [
  {
    id: 'server', name: 'Server Manager', stack: 'Python, aiogram, SQLite',
    text: t('Перевіряє сервери щохвилини, а сайти кожні п’ять хвилин. Пише, коли щось упало, коли піднялося й коли закінчується сертифікат.', 'Checks servers every minute and websites every five. Writes when something goes down, when it’s back and when a certificate is about to expire.', 'Проверяет серверы каждую минуту, а сайты каждые пять минут. Пишет, когда что-то упало, когда поднялось и когда заканчивается сертификат.'),
    msgs: [[t('web-01 не відповідає', 'web-01 is not responding', 'web-01 не отвечает'), t('Перевіряю далі й напишу, коли підніметься.', 'I’ll keep checking and write when it’s back.', 'Проверяю дальше и напишу, когда поднимется.'), '03:12'], [t('web-01 знову працює', 'web-01 is back up', 'web-01 снова работает'), t('Простій тривав 4 хвилини.', 'It was down for 4 minutes.', 'Простой длился 4 минуты.'), '03:16']],
    note: t('Приватний бот', 'Private bot', 'Приватный бот'),
  },
  {
    id: 'seo', name: t('SEO і контент', 'SEO and content', 'SEO и контент'), stack: 'Python, aiogram, Docker',
    text: t('Перевіряє сайт на помилки, добирає ключові слова й публікує дописи в Telegram за розкладом.', 'Checks a website for errors, finds keywords and publishes Telegram posts on a schedule.', 'Проверяет сайт на ошибки, подбирает ключевые слова и публикует посты в Telegram по расписанию.'),
    search: [t('кава в зернах', 'coffee beans', 'кофе в зёрнах'), t('Ваш сайт', 'Your website', 'Ваш сайт'), t('Кава в зернах свіжого обсмаження', 'Freshly roasted coffee beans', 'Кофе в зёрнах свежей обжарки')],
    note: t('Приватний бот', 'Private bot', 'Приватный бот'),
  },
  {
    id: 'wallet', name: 'Wallet Watch', stack: 'Python, aiogram, PostgreSQL, Redis',
    text: t('Стежить за криптогаманцями й пише, коли рухаються кошти. Потрібна лише публічна адреса, без ключів.', 'Watches crypto wallets and writes when money moves. It only needs a public address, never the keys.', 'Следит за криптокошельками и пишет, когда движутся средства. Нужен только публичный адрес, без ключей.'),
    coins: [['+0.25 ETH', t('Основний гаманець', 'Main wallet', 'Основной кошелёк'), '10:24'], ['−120 USDT', t('Робочий гаманець', 'Work wallet', 'Рабочий кошелёк'), '14:07'], ['+0.004 BTC', t('Заощадження', 'Savings', 'Сбережения'), '18:51']],
    link: ['https://t.me/CryptoWALLET_WATCH_Bot', t('Відкрити бота', 'Open the bot', 'Открыть бота')],
  },
];

// sample: [посилання на кейс, назва]; own: власна програма без посилання
export const GROUPS = [
  { id: 'sites', name: t('Сайти', 'Websites', 'Сайты'), items: ['landing', 'company', 'store', 'virus', 'speed'] },
  { id: 'telegram', name: t('Telegram', 'Telegram', 'Telegram'), items: ['tgbot', 'tgapp'] },
  { id: 'apps', name: t('Застосунки й програми', 'Apps and software', 'Приложения и программы'), items: ['android', 'desktop', 'chrome'] },
  { id: 'auto', name: t('Автоматизація', 'Automation', 'Автоматизация'), items: ['assistant', 'integration', 'data', 'dashboard'] },
];

const talkSize = [];
const SITE_X = ['lang2', 'lang3', 'edit', 'notify', 'pay', 'seo', 'host'];
export const SERVICES = {
  landing: {
    name: t('Лендинг', 'Landing page', 'Лендинг'),
    text: t('Одна сторінка під одну пропозицію: товар, послугу чи подію.', 'One page for one offer: a product, a service or an event.', 'Одна страница под одно предложение: товар, услугу или событие.'),
    sizes: [t('Одна тема, до 5 блоків', 'One topic, up to 5 blocks', 'Одна тема, до 5 блоков'), t('До 8 блоків і форма заявки', 'Up to 8 blocks and a request form', 'До 8 блоков и форма заявки'), t('Довга сторінка з анімацією', 'A long page with animation', 'Длинная страница с анимацией')],
    extras: SITE_X,
  },
  company: {
    name: t('Сайт компанії', 'Company website', 'Сайт компании'),
    text: t('Кілька сторінок: послуги, ціни, роботи, контакти. За бажання тексти й ціни мінятимете самі.', 'Several pages: services, prices, work, contacts. You can change texts and prices yourself if you like.', 'Несколько страниц: услуги, цены, работы, контакты. При желании тексты и цены будете менять сами.'),
    sizes: [t('До 5 сторінок', 'Up to 5 pages', 'До 5 страниц'), t('До 10 сторінок', 'Up to 10 pages', 'До 10 страниц'), t('До 20 сторінок', 'Up to 20 pages', 'До 20 страниц')],
    extras: SITE_X, samples: [['vdent', 'V_Dent']],
  },
  store: {
    name: t('Інтернет-магазин', 'Online store', 'Интернет-магазин'),
    text: t('Каталог, пошук, кошик і замовлення. Товарами керуєте самі.', 'A catalog, search, cart and orders. You manage the products yourself.', 'Каталог, поиск, корзина и заказы. Товарами управляете сами.'),
    sizes: [t('До 50 товарів', 'Up to 50 products', 'До 50 товаров'), t('До 300 товарів', 'Up to 300 products', 'До 300 товаров'), t('Понад 300, фільтри й імпорт', 'Over 300, with filters and import', 'Более 300, фильтры и импорт')],
    extras: ['lang2', 'lang3', 'notify', 'pay', 'seo', 'host'], samples: [['nadiia', t('Надія', 'Nadiia', 'Надия')], ['farbalak', t('Фарба-Лак', 'FarbaLak', 'Фарба-Лак')]],
  },
  virus: {
    name: t('Чистка сайту від вірусів', 'Website virus clean-up', 'Чистка сайта от вирусов'),
    text: t('Приберу шкідливий код, закрию діру, через яку він зайшов, і поверну сайт до роботи.', 'I remove the malicious code, close the hole it came through and get the site working again.', 'Уберу вредоносный код, закрою дыру, через которую он зашёл, и верну сайт к работе.'),
    sizes: [], extras: [], noSample: true,
  },
  speed: {
    name: t('Прискорення сайту', 'Website speed-up', 'Ускорение сайта'),
    text: t('Знайду, що гальмує, і зроблю так, щоб сторінки відкривалися швидше.', 'I find what slows the site down and make the pages open faster.', 'Найду, что тормозит, и сделаю так, чтобы страницы открывались быстрее.'),
    sizes: [], extras: [], noSample: true,
  },
  tgbot: {
    name: t('Telegram-бот', 'Telegram bot', 'Telegram-бот'),
    text: t('Приймає заявки, записує на час, нагадує й відповідає на часті питання.', 'Takes requests, books appointments, sends reminders and answers common questions.', 'Принимает заявки, записывает на время, напоминает и отвечает на частые вопросы.'),
    sizes: [t('Меню й готові відповіді', 'A menu and ready answers', 'Меню и готовые ответы'), t('Заявки, запис, нагадування', 'Requests, bookings, reminders', 'Заявки, запись, напоминания'), t('Кілька ролей і база даних', 'Several roles and a database', 'Несколько ролей и база данных')],
    extras: ['lang2', 'lang3', 'pay', 'panel', 'host'], samples: [['bots', t('мої боти', 'my bots', 'мои боты')]],
  },
  tgapp: {
    name: t('Застосунок у Telegram', 'Telegram app', 'Приложение в Telegram'),
    text: t('Повноцінний застосунок, який відкривається прямо в Telegram. Встановлювати нічого не треба.', 'A full app that opens right inside Telegram. Nothing to install.', 'Полноценное приложение, которое открывается прямо в Telegram. Устанавливать ничего не нужно.'),
    sizes: [t('Один головний екран', 'One main screen', 'Один главный экран'), t('Кілька розділів і профілі', 'Several sections and profiles', 'Несколько разделов и профили'), t('Ролі, база даних, керування', 'Roles, a database, an admin area', 'Роли, база данных, управление')],
    extras: ['lang2', 'lang3', 'pay', 'host'], samples: [['movnyk', t('Мовник', 'Movnyk', 'Мовник')]],
  },
  android: {
    name: t('Застосунок для Android', 'Android app', 'Приложение для Android'),
    text: t('Окрема програма для телефона з вашою назвою та іконкою.', 'A separate phone app with your own name and icon.', 'Отдельная программа для телефона с вашим названием и иконкой.'),
    sizes: talkSize, extras: [],
  },
  desktop: {
    name: t('Програма для комп’ютера', 'Computer program', 'Программа для компьютера'),
    text: t('Бере на себе роботу, яку зараз робите вручну у файлах, таблицях чи кількох програмах.', 'Takes over the work you now do by hand in files, spreadsheets or several programs.', 'Берёт на себя работу, которую сейчас делаете вручную в файлах, таблицах или нескольких программах.'),
    sizes: talkSize, extras: [], own: t('DA.vid, моя програма для створення відео', 'DA.vid, my own program for making videos', 'DA.vid, моя программа для создания видео'),
  },
  chrome: {
    name: t('Розширення для Chrome', 'Chrome extension', 'Расширение для Chrome'),
    text: t('Кнопка або панель у браузері, що прибирає повторювані кліки.', 'A button or panel in the browser that takes repeated clicks away.', 'Кнопка или панель в браузере, которая убирает повторяющиеся клики.'),
    sizes: talkSize, extras: [],
  },
  assistant: {
    name: t('Помічник на сайт', 'Website assistant', 'Помощник на сайт'),
    text: t('Відповідає відвідувачам за вашими матеріалами вдень і вночі, а складне передає вам.', 'Answers visitors from your own materials day and night, and passes the hard questions to you.', 'Отвечает посетителям по вашим материалам днём и ночью, а сложное передаёт вам.'),
    sizes: [t('Часті питання', 'Common questions', 'Частые вопросы'), t('За вашими матеріалами', 'From your own materials', 'По вашим материалам'), t('Ще й приймає заявки', 'Also takes requests', 'Ещё и принимает заявки')],
    extras: ['lang2', 'lang3', 'notify', 'host'],
  },
  integration: {
    name: t('Зв’язок між сервісами', 'Connecting services', 'Связь между сервисами'),
    text: t('Заявка із сайту сама потрапляє в таблицю, CRM чи Telegram. Без копіювання вручну.', 'A request from your site goes straight to a spreadsheet, CRM or Telegram. No copying by hand.', 'Заявка с сайта сама попадает в таблицу, CRM или Telegram. Без копирования вручную.'),
    sizes: [t('Два сервіси, проста передача', 'Two services, a simple link', 'Два сервиса, простая передача'), t('Кілька сервісів, складна логіка', 'Several services, complex logic', 'Несколько сервисов, сложная логика')],
    extras: ['notify'],
  },
  data: {
    name: t('Збір даних', 'Data collection', 'Сбор данных'),
    text: t('Збирає ціни, товари чи оголошення з відкритих сайтів у зручну таблицю.', 'Collects prices, products or listings from public websites into a tidy spreadsheet.', 'Собирает цены, товары или объявления с открытых сайтов в удобную таблицу.'),
    sizes: [t('Один сайт, один раз', 'One site, once', 'Один сайт, один раз'), t('Один сайт за розкладом', 'One site on a schedule', 'Один сайт по расписанию'), t('Кілька сайтів за розкладом', 'Several sites on a schedule', 'Несколько сайтов по расписанию')],
    extras: ['notify', 'host'],
  },
  dashboard: {
    name: t('Панель для бізнесу', 'Business dashboard', 'Панель для бизнеса'),
    text: t('Продажі, заявки й витрати на одному екрані замість п’яти таблиць.', 'Sales, requests and costs on one screen instead of five spreadsheets.', 'Продажи, заявки и расходы на одном экране вместо пяти таблиц.'),
    sizes: talkSize, extras: [],
  },
};

export const EXTRAS = {
  lang2: t('Друга мова', 'A second language', 'Второй язык'),
  lang3: t('Третя мова', 'A third language', 'Третий язык'),
  edit: t('Самі міняєте тексти й ціни', 'You edit texts and prices yourself', 'Сами меняете тексты и цены'),
  notify: t('Сповіщення в Telegram', 'Telegram notifications', 'Уведомления в Telegram'),
  pay: t('Онлайн-оплата', 'Online payment', 'Онлайн-оплата'),
  seo: t('Базове SEO', 'Basic SEO', 'Базовое SEO'),
  panel: t('Керування ботом через сайт', 'Web control panel for the bot', 'Управление ботом через сайт'),
  host: t('Запуск на хостингу чи сервері', 'Launch on hosting or a server', 'Запуск на хостинге или сервере'),
};

// Рядки для app.js
export const APP = {
  from: t('від {n}', 'from {n}', 'от {n}'),
  complex: t('складний від {n}', 'complex from {n}', 'сложная от {n}'),
  talk: t('після розмови', 'after a talk', 'после разговора'),
  talkTotal: t('Ціну назву після розмови', 'I’ll name the price after a talk', 'Цену назову после разговора'),
  days: t('{d} робочих днів', '{d} working days', '{d} рабочих дней'),
  days2: t('{d} робочі дні', '{d} working days', '{d} рабочих дня'),
  days1: t('{d} робочий день', '{d} working days', '{d} рабочий день'),
  daysTalk: t('Термін узгодимо в розмові', 'We’ll agree the timing when we talk', 'Срок согласуем в разговоре'),
  noSize: t('Розмір уточнимо в розмові.', 'We’ll work out the size when we talk.', 'Размер уточним в разговоре.'),
  noExtras: t('Для цієї послуги додаткове обговоримо окремо.', 'For this service we’ll discuss extras separately.', 'Для этой услуги дополнительное обсудим отдельно.'),
  send: t('Надіслати в Telegram', 'Send on Telegram', 'Отправить в Telegram'),
  copy: t('Скопіювати текст', 'Copy the text', 'Скопировать текст'),
  copied: t('Скопійовано', 'Copied', 'Скопировано'),
  copyFail: t('Не вдалося скопіювати', 'Couldn’t copy', 'Не удалось скопировать'),
  note: t('Це орієнтовна ціна за роботу. Точну ціну й термін назву після розмови. Домен і хостинг оплачуються окремо.', 'This is an estimate for the work. You get the exact price and timing after we talk. Domain and hosting are paid separately.', 'Это ориентировочная цена за работу. Точную цену и срок назову после разговора. Домен и хостинг оплачиваются отдельно.'),
  hint: t('Telegram відкриється з готовим текстом. Перед надсиланням його можна змінити.', 'Telegram opens with the text ready. You can change it before sending.', 'Telegram откроется с готовым текстом. Перед отправкой его можно изменить.'),
  mTotal: t('До суми', 'See total', 'К сумме'),
  msgHi: t('Добрий день! Хочу замовити: {x}.', 'Hello! I’d like to order: {x}.', 'Здравствуйте! Хочу заказать: {x}.'),
  msgSize: t('Розмір: {x}.', 'Size: {x}.', 'Размер: {x}.'),
  msgExtra: t('Додатково: {x}.', 'Extras: {x}.', 'Дополнительно: {x}.'),
  msgTotal: t('На сайті вийшло: {x}.', 'The site’s estimate: {x}.', 'На сайте получилось: {x}.'),
};
