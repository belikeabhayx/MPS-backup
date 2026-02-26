import 'server-only'

const dictionaries = {
    en: () => import('../../locales/en.json').then((module) => module.default),
    nl: () => import('../../locales/nl.json').then((module) => module.default),
    de: () => import('../../locales/de.json').then((module) => module.default),
    es: () => import('../../locales/es.json').then((module) => module.default),
}

export const getDictionary = async (locale: string) => {
    return dictionaries[locale as keyof typeof dictionaries]?.() ?? dictionaries.en()
}
