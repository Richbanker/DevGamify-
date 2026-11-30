type Dict = Record<string, string>

const en: Dict = {
  dashboard: 'Dashboard',
  quests: 'Quests',
  achievements: 'Achievements',
  history: 'History',
  settings: 'Settings',
  about: 'About',
}

const ru: Dict = {
  dashboard: 'Дашборд',
  quests: 'Квесты',
  achievements: 'Ачивки',
  history: 'История',
  settings: 'Настройки',
  about: 'О проекте',
}

export function t(key: keyof typeof en) {
  let lang: string | null = null
  try {
    lang = localStorage.getItem('lang')
  } catch {
    // Storage can be unavailable in restricted browser contexts.
  }
  const dict = lang === 'ru' ? ru : en
  return dict[key]
}
