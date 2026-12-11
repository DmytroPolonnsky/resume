// Усі тексти сайту. Кожен текст має український (uk) та англійський (en) варіант.
// Щоб змінити текст на сайті, достатньо змінити його тут.

export type Lang = 'uk' | 'en'

// Текст двома мовами
export type Text = Record<Lang, string>

// Загальні дані про мене (плейсхолдери: замініть на свої)
export const profile = {
    name: {uk: "Дмитро Полоннський", en: 'Dmytro Polonnsky'} as Text,
    role: {uk: 'Front-end розробник (Junior)', en: 'Front-end Developer (Junior)'} as Text,
    // Одне речення під посадою на головному екрані
    tagline: {
        uk: 'Створюю проєкти на React і TypeScript та шукаю команду.',
        en: 'I build projects with React and TypeScript and I am looking for a team.',
    } as Text,
    // Фото лежить у папці public. Замініть файл на своє фото (квадратне, від 400×400)
    photo: '/photo-placeholder.svg',
    photoAlt: {uk: "Фото: [Ваше ім'я]", en: 'Photo: [Your Name]'} as Text,
    // PDF-портфоліо для завантаження (лежать у public/cv). Для кожної мови свій файл
    cvFile: {
        uk: '/cv/Dmytro-Polonnsky-Portfolio-UK.pdf',
        en: '/cv/Dmytro-Polonnsky-Portfolio-EN.pdf',
    } as Text,
}

// Кнопки на головному екрані
export const heroButtons = {
    projects: {uk: 'Проєкти', en: 'Projects'} as Text,
    contacts: {uk: 'Контакти', en: 'Contacts'} as Text,
    cv: {uk: 'Завантажити PDF', en: 'Download PDF'} as Text,
}

// Пункти меню. id має збігатися з id секції на сторінці
export const navItems: { id: string; label: Text }[] = [
    {id: 'about', label: {uk: 'Про мене', en: 'About'}},
    {id: 'skills', label: {uk: 'Навички', en: 'Skills'}},
    {id: 'projects', label: {uk: 'Проєкти', en: 'Projects'}},
    {id: 'contacts', label: {uk: 'Контакти', en: 'Contacts'}},
]

// Дрібні написи інтерфейсу (кнопки, підказки для скрінрідерів)
export const ui = {
    skipToContent: {uk: 'Перейти до змісту', en: 'Skip to content'} as Text,
    mainNav: {uk: 'Основна навігація', en: 'Main navigation'} as Text,
    openMenu: {uk: 'Відкрити меню', en: 'Open menu'} as Text,
    closeMenu: {uk: 'Закрити меню', en: 'Close menu'} as Text,
    switchLang: {uk: 'Switch to English', en: 'Перейти на українську'} as Text,
    themeToDark: {uk: 'Увімкнути темну тему', en: 'Switch to dark theme'} as Text,
    themeToLight: {uk: 'Увімкнути світлу тему', en: 'Switch to light theme'} as Text,
    newTab: {uk: '(відкривається в новій вкладці)', en: '(opens in a new tab)'} as Text,
}

// Секція «Про мене». Кожен елемент масиву paragraphs — окремий абзац
export const about = {
    title: {uk: 'Про мене', en: 'About me'} as Text,
    paragraphs: [
        {
            uk: 'Я front-end розробник з України. Мій попередній досвід - модерація сайту, а програмування я опановую на курсах та самостійно. Найбільше мене захоплює момент, коли написаний власноруч код починає працювати.',
            en: 'I am a front-end developer from Ukraine. I previously worked as a website moderator, and I learn programming through courses and self-study. What I enjoy most is seeing the code I wrote come to life.',
        },
        {
            uk: 'Працюю з HTML, JavaScript, TypeScript та React. У розробці мені найцікавіші логіка та швидкодія. Зараз створюю невеликі проєкти для портфоліо, які можна переглянути на цьому сайті.',
            en: 'I work with HTML, JavaScript, TypeScript and React. I am most interested in application logic and performance. Right now I am building small portfolio projects, which you can see on this site.',
        },
        {
            uk: 'Шукаю позицію Junior Front-end Developer. Відповідально ставлюся до задач: якщо команда на мене розраховує, докладаю всіх зусиль, щоб виконати роботу якісно.',
            en: 'I am looking for a Junior Front-end Developer position. I take my tasks seriously: when a team relies on me, I do my best to deliver good work.',
        },
    ] as Text[],
}
// Секція «Навички». Назви технологій однакові обома мовами, тому це просто рядки.
// Щоб додати групу, додайте ще один об'єкт у масив groups
export const skills = {
    title: {uk: 'Навички', en: 'Skills'} as Text,
    groups: [
        {
            title: {uk: 'Мови', en: 'Languages'} as Text,
            items: ['English', 'Ukrainian'],
        },
        {
            title: {uk: 'Мови програмування та вебтехнології', en: 'Programming languages & web'} as Text,
            items: ['HTML', 'CSS', 'JS',
                'TS', 'C#']
        },
        {
            title: {uk: 'Фреймворки та бібліотеки', en: 'Frameworks & libraries'} as Text,
            items: ['React', 'React Router', 'React Hook Form', 'Redux', 'Tailwind CSS'],
        },
        {
            title: {uk: 'Інструменти', en: 'Tools'} as Text,
            items: ['Git', 'GitHub', 'npm', 'Vite', 'Claude Code', 'Firebase', 'Cloudflare', 'Chrome DevTools', 'Redux DevTools', 'Terminal'],
        },
    ],
}

// Один проєкт. Знак ? означає, що поле необов'язкове:
// якщо посилання немає, кнопка просто не показується
export type Project = {
    title: string
    description: Text
    tech: string[]
    screenshot: string // шлях до файлу в папці public
    demoUrl?: string
    codeUrl?: string
}

// Секція «Проєкти»
export const projectsSection = {
    title: {uk: 'Проєкти', en: 'Projects'} as Text,
    demo: {uk: 'Демо', en: 'Live demo'} as Text,
    code: {uk: 'Код', en: 'Code'} as Text,
    screenshotAlt: {uk: 'Скриншот проєкту', en: 'Project screenshot'} as Text,
}

// Список проєктів. Новий проєкт = ще один об'єкт у цьому масиві
export const projects: Project[] = [
    {
        title: 'CardBox',
        description: {
            uk: 'Застосунок, у якому можна додавати теми, зберігати їх і згодом читати. Є реєстрація користувачів і роутинг між сторінками.',
            en: 'An app where you can add topics, save them and read them later. It has user registration and routing between pages.',
        },
        tech: ['HTML', 'CSS', 'JS', 'TS', 'React', 'React Router', 'React Hook Form', 'Tailwind CSS', 'Firebase', 'Vite'],
        screenshot: '/screenshots/placeholder.svg',
        demoUrl: 'https://interview-prep-8oy.pages.dev/', // вставте посилання на демо
        codeUrl: 'https://github.com/DmytroPolonnsky/interview-prep', // вставте посилання на репозиторій
    },
    {
        title: 'Business Card',
        description: {
            uk: 'Односторінковий сайт-візитка: коротко про мене, послуги та контакти. Є перемикач мови (українська / англійська) і світла та темна теми.',
            en: 'A one-page business card website: a short intro, services and contacts. It has a language switch (Ukrainian / English) and light and dark themes.',
        },
        tech: ['HTML', 'CSS', 'TS', 'React', 'Tailwind CSS', 'Vite'],
        screenshot: '/screenshots/placeholder.svg',
        demoUrl: 'https://business-card-2d0.pages.dev/',
        codeUrl: 'https://github.com/DmytroPolonnsky/business-card',
    },
]

// Один контакт.
// value — що бачить відвідувач, href — куди веде посилання.
// Поки href порожній, контакт показується звичайним текстом без посилання
export type ContactItem = {
    label: Text
    value: string
    href: string
    isEmail?: boolean // для email показуємо іконку листа
}

// Секція «Контакти»
export const contacts = {
    title: {uk: 'Контакти', en: 'Contacts'} as Text,
    intro: {
        uk: 'Як зі мною зв’язатися',
        en: 'How to Contact Me',
    } as Text,
    items: [
        // приклад заповнення: value: 'name@example.com', href: 'mailto:name@example.com'
        {value: 'Dmytropolonnskywork@gmail.com', href: 'mailto:Dmytropolonnskywork@gmail.com', isEmail: true},
        {label: {uk: 'GitHub', en: 'GitHub'}, value: 'GitHub', href: 'https://github.com/DmytroPolonnsky'},
        {
            label: {uk: 'LinkedIn', en: 'LinkedIn'},
            value: 'LinkedIn',
            href: 'https://www.linkedin.com/in/dmytro-polonnsky-0281bb455'
        },
        {label: {uk: 'Telegram', en: 'Telegram'}, value: 'Telegram', href: 'https://t.me/Dmytro_123okorok'},
        {
            label: {uk: 'Сайт-візитка', en: 'Business card'},
            value: 'business-card-2d0.pages.dev',
            href: 'https://business-card-2d0.pages.dev/'
        },
    ] as ContactItem[],
}

// Футер унизу сторінки
export const footer = {
    text: {uk: "Дмитро Полоннський", en: 'Dmytro Polonnsky'} as Text,
}
