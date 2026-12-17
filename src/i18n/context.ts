import { createContext, useContext } from 'react'
import type { Catalog } from './catalog-en'
import type { Lang, TKey } from './index'

export interface I18nValue {
  lang: Lang
  setLang: (lang: Lang) => void
  t: (key: TKey, params?: Record<string, string | number>) => string
  catalog: Catalog
}

export const I18nContext = createContext<I18nValue | null>(null)

export function useI18n(): I18nValue {
  const ctx = useContext(I18nContext)
  if (!ctx) throw new Error('useI18n must be used within I18nProvider')
  return ctx
}
