// Усі тексти сайту. Кожен текст має український (uk) та англійський (en) варіант.
// Щоб змінити текст на сайті, достатньо змінити його тут.

export type Lang = 'uk' | 'en'

// Текст двома мовами
export type Text = Record<Lang, string>

// Загальні дані про мене (плейсхолдери: замініть на свої)
export const profile = {
  name: { uk: "[Ваше ім'я]", en: '[Your Name]' } as Text,
  role: { uk: 'Front-end розробник (Junior)', en: 'Front-end Developer (Junior)' } as Text,
  // Одне речення під посадою на головному екрані
  tagline: {
    uk: '[Одне речення про себе: що ви робите і що шукаєте]',
    en: '[One sentence about yourself: what you do and what you are looking for]',
  } as Text,
  // Фото лежить у папці public. Замініть файл на своє фото (квадратне, від 400×400)
  photo: '/photo-placeholder.svg',
  photoAlt: { uk: "Фото: [Ваше ім'я]", en: 'Photo: [Your Name]' } as Text,
}

// Кнопки на головному екрані
export const heroButtons = {
  projects: { uk: 'Проєкти', en: 'Projects' } as Text,
  contacts: { uk: 'Контакти', en: 'Contacts' } as Text,
}

// Пункти меню. id має збігатися з id секції на сторінці
export const navItems: { id: string; label: Text }[] = [
  { id: 'about', label: { uk: 'Про мене', en: 'About' } },
  { id: 'skills', label: { uk: 'Навички', en: 'Skills' } },
  { id: 'projects', label: { uk: 'Проєкти', en: 'Projects' } },
  { id: 'education', label: { uk: 'Освіта', en: 'Education' } },
  { id: 'contacts', label: { uk: 'Контакти', en: 'Contacts' } },
]

// Дрібні написи інтерфейсу (кнопки, підказки для скрінрідерів)
export const ui = {
  skipToContent: { uk: 'Перейти до змісту', en: 'Skip to content' } as Text,
  mainNav: { uk: 'Основна навігація', en: 'Main navigation' } as Text,
  openMenu: { uk: 'Відкрити меню', en: 'Open menu' } as Text,
  closeMenu: { uk: 'Закрити меню', en: 'Close menu' } as Text,
  switchLang: { uk: 'Switch to English', en: 'Перейти на українську' } as Text,
  themeToDark: { uk: 'Увімкнути темну тему', en: 'Switch to dark theme' } as Text,
  themeToLight: { uk: 'Увімкнути світлу тему', en: 'Switch to light theme' } as Text,
  newTab: { uk: '(відкривається в новій вкладці)', en: '(opens in a new tab)' } as Text,
}

// Секція «Про мене». Кожен елемент масиву paragraphs — окремий абзац
export const about = {
  title: { uk: 'Про мене', en: 'About me' } as Text,
  paragraphs: [
    {
      uk: '[Абзац 1: хто ви і як прийшли у front-end розробку]',
      en: '[Paragraph 1: who you are and how you got into front-end development]',
    },
    {
      uk: '[Абзац 2: що вам подобається в роботі, над чим зараз працюєте або що вивчаєте]',
      en: '[Paragraph 2: what you enjoy about the work, what you are building or learning now]',
    },
    {
      uk: '[Абзац 3: яку роботу шукаєте (формат, рівень) і чим можете бути корисні команді]',
      en: '[Paragraph 3: what kind of job you are looking for and how you can help a team]',
    },
  ] as Text[],
}

// Секція «Навички». Назви технологій однакові обома мовами, тому це просто рядки.
// Щоб додати групу, додайте ще один об'єкт у масив groups
export const skills = {
  title: { uk: 'Навички', en: 'Skills' } as Text,
  groups: [
    {
      title: { uk: 'Мови', en: 'Languages' } as Text,
      items: ['[Навичка 1]', '[Навичка 2]', '[Навичка 3]'],
    },
    {
      title: { uk: 'Фреймворки та бібліотеки', en: 'Frameworks & libraries' } as Text,
      items: ['[Навичка 1]', '[Навичка 2]', '[Навичка 3]'],
    },
    {
      title: { uk: 'Інструменти', en: 'Tools' } as Text,
      items: ['[Навичка 1]', '[Навичка 2]', '[Навичка 3]'],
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
  title: { uk: 'Проєкти', en: 'Projects' } as Text,
  demo: { uk: 'Демо', en: 'Live demo' } as Text,
  code: { uk: 'Код', en: 'Code' } as Text,
  screenshotAlt: { uk: 'Скриншот проєкту', en: 'Project screenshot' } as Text,
}

// Список проєктів. Новий проєкт = ще один об'єкт у цьому масиві
export const projects: Project[] = [
  {
    title: '[Назва проєкту]',
    description: {
      uk: 'Застосунок, у якому можна додавати теми, зберігати їх і згодом читати. Є реєстрація користувачів і роутинг між сторінками. [Додайте деталі: що саме ви зробили, що було найскладніше]',
      en: 'An app where you can add topics, save them and read them later. It has user registration and routing between pages. [Add details: what exactly you built, what was the hardest part]',
    },
    tech: ['[Технологія 1]', '[Технологія 2]', '[Технологія 3]'],
    screenshot: '/screenshots/placeholder.svg',
    demoUrl: '', // вставте посилання на демо
    codeUrl: '', // вставте посилання на репозиторій
  },
]

// Один запис про освіту або курс
export type EducationItem = {
  place: Text // навчальний заклад або платформа курсу
  field: Text // спеціальність або назва курсу
  years: string // наприклад '2021 – 2025'
}

// Секція «Освіта». Новий запис = ще один об'єкт у масиві items
export const education = {
  title: { uk: 'Освіта', en: 'Education' } as Text,
  items: [
    {
      place: { uk: '[Навчальний заклад]', en: '[Institution]' },
      field: { uk: '[Спеціальність, ступінь]', en: '[Field of study, degree]' },
      years: '[Роки]',
    },
    {
      place: { uk: '[Курс або платформа]', en: '[Course or platform]' },
      field: { uk: '[Назва курсу]', en: '[Course name]' },
      years: '[Рік]',
    },
  ] as EducationItem[],
}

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
  title: { uk: 'Контакти', en: 'Contacts' } as Text,
  intro: {
    uk: '[Коротке запрошення: наприклад, якою роботою ви цікавитесь і як з вами краще звʼязатися]',
    en: '[A short invitation: e.g. what kind of work you are interested in and how best to reach you]',
  } as Text,
  items: [
    // приклад заповнення: value: 'name@example.com', href: 'mailto:name@example.com'
    { label: { uk: 'Email', en: 'Email' }, value: '[your@email.com]', href: '', isEmail: true },
    { label: { uk: 'GitHub', en: 'GitHub' }, value: '[github.com/username]', href: '' },
    { label: { uk: 'LinkedIn', en: 'LinkedIn' }, value: '[linkedin.com/in/username]', href: '' },
    { label: { uk: 'Telegram', en: 'Telegram' }, value: '[@username]', href: '' },
  ] as ContactItem[],
}

// Футер унизу сторінки
export const footer = {
  text: { uk: "[Ваше ім'я]", en: '[Your Name]' } as Text,
}
