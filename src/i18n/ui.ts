export const locales = ['pt', 'en', 'es'] as const;
export type Locale = (typeof locales)[number];

export const localeLabels: Record<Locale, string> = {
  pt: 'Português',
  en: 'English',
  es: 'Español',
};

export const htmlLang: Record<Locale, string> = {
  pt: 'pt-BR',
  en: 'en',
  es: 'es',
};

/** Prefixo de rota: o português fica na raiz para preservar as URLs já publicadas. */
export function localePrefix(locale: Locale): string {
  return locale === 'pt' ? '' : `${locale}/`;
}

export const ui = {
  pt: {
    siteDescription: 'Cheatsheets open-source de programação em português, inglês e espanhol.',
    home: 'Página inicial',
    cheatsheets: 'Cheatsheets',
    interview: 'Entrevistas',
    interviewPath: 'entrevistas/',
    trainTopic: 'Treinar perguntas deste tema',
    trainTopicText: (n: number) =>
      `Este tema tem ${n} perguntas de entrevista cadastradas. Treine com flashcards, sem cronômetro.`,
    github: 'Repositório LuwiCheats no GitHub',
    theme: 'Tema',
    themeLabel: 'Alternar tema',
    language: 'Idioma',
    footer: 'LuwiCheats, cheatsheets open-source de programação. Licença MIT.',
    heroTitle: 'Cheatsheets de programação, direto ao ponto.',
    heroText: (n: number) =>
      `${n} referências rápidas em MDX, do HTML ao Kubernetes. Busque um conceito, ache o comando, copie e siga.`,
    searchPlaceholder: 'Buscar: hooks, container, JOIN, goroutine...',
    searchLabel: 'Buscar cheatsheets',
    allCategories: 'Todas as categorias',
    categoryLabel: 'Filtrar por categoria',
    count: (n: number) => `${n} cheatsheet(s)`,
    empty: 'Nada encontrado. Que tal contribuir com esse cheatsheet? Veja o CONTRIBUTING.md.',
    notTranslatedBadge: 'PT',
    notTranslatedTitle: 'Ainda não traduzido; conteúdo em português',
    source: 'Fonte',
    updatedAt: 'atualizado em',
    fallbackNotice:
      'Este cheatsheet ainda não foi traduzido. Você está vendo a versão em português.',
    fallbackHelp: 'Quer ajudar a traduzir? Veja como contribuir',
    pageTitle: 'LuwiCheats | Cheatsheets de programação',
  },
  en: {
    siteDescription: 'Open-source programming cheatsheets in Portuguese, English and Spanish.',
    home: 'Home page',
    cheatsheets: 'Cheatsheets',
    interview: 'Interviews',
    interviewPath: 'interviews/',
    trainTopic: 'Train questions on this topic',
    trainTopicText: (n: number) =>
      `This topic has ${n} interview questions available. Train with flashcards, no timer.`,
    github: 'LuwiCheats repository on GitHub',
    theme: 'Theme',
    themeLabel: 'Toggle theme',
    language: 'Language',
    footer: 'LuwiCheats, open-source programming cheatsheets. MIT License.',
    heroTitle: 'Programming cheatsheets, straight to the point.',
    heroText: (n: number) =>
      `${n} quick MDX references, from HTML to Kubernetes. Search a concept, find the command, copy it and move on.`,
    searchPlaceholder: 'Search: hooks, container, JOIN, goroutine...',
    searchLabel: 'Search cheatsheets',
    allCategories: 'All categories',
    categoryLabel: 'Filter by category',
    count: (n: number) => `${n} cheatsheet(s)`,
    empty: 'Nothing found. How about contributing this cheatsheet? See CONTRIBUTING.md.',
    notTranslatedBadge: 'PT',
    notTranslatedTitle: 'Not translated yet; content in Portuguese',
    source: 'Source',
    updatedAt: 'updated on',
    fallbackNotice:
      'This cheatsheet has not been translated yet. You are reading the Portuguese version.',
    fallbackHelp: 'Want to help translate it? See how to contribute',
    pageTitle: 'LuwiCheats | Programming cheatsheets',
  },
  es: {
    siteDescription: 'Cheatsheets open-source de programación en portugués, inglés y español.',
    home: 'Página de inicio',
    cheatsheets: 'Cheatsheets',
    interview: 'Entrevistas',
    interviewPath: 'entrevistas/',
    trainTopic: 'Entrenar preguntas de este tema',
    trainTopicText: (n: number) =>
      `Este tema tiene ${n} preguntas de entrevista disponibles. Entrena con flashcards, sin cronómetro.`,
    github: 'Repositorio LuwiCheats en GitHub',
    theme: 'Tema',
    themeLabel: 'Cambiar tema',
    language: 'Idioma',
    footer: 'LuwiCheats, cheatsheets open-source de programación. Licencia MIT.',
    heroTitle: 'Cheatsheets de programación, directo al grano.',
    heroText: (n: number) =>
      `${n} referencias rápidas en MDX, de HTML a Kubernetes. Busca un concepto, encuentra el comando, cópialo y sigue.`,
    searchPlaceholder: 'Buscar: hooks, container, JOIN, goroutine...',
    searchLabel: 'Buscar cheatsheets',
    allCategories: 'Todas las categorías',
    categoryLabel: 'Filtrar por categoría',
    count: (n: number) => `${n} cheatsheet(s)`,
    empty: 'No se encontró nada. ¿Te animas a contribuir con este cheatsheet? Mira CONTRIBUTING.md.',
    notTranslatedBadge: 'PT',
    notTranslatedTitle: 'Aún no traducido; contenido en portugués',
    source: 'Fuente',
    updatedAt: 'actualizado el',
    fallbackNotice:
      'Este cheatsheet aún no ha sido traducido. Estás viendo la versión en portugués.',
    fallbackHelp: '¿Quieres ayudar a traducirlo? Mira cómo contribuir',
    pageTitle: 'LuwiCheats | Cheatsheets de programación',
  },
} as const;
