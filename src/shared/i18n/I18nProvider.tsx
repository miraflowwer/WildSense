import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { I18nContext, type I18nValue } from './context'
import {
  CATALOGS,
  readSavedLang,
  saveLangToStorage,
  translate,
  type Lang,
  type TKey,
} from './index'

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(readSavedLang)

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  const setLang = useCallback(
    (next: Lang) => {
      setLangState(next)
      saveLangToStorage(next)
      document.documentElement.lang = next
    },
    [],
  )

  const t = useCallback(
    (key: TKey, params?: Record<string, string | number>) =>
      translate(CATALOGS[lang], key, params),
    [lang],
  )

  const value = useMemo<I18nValue>(
    () => ({ lang, setLang, t, catalog: CATALOGS[lang] }),
    [lang, setLang, t],
  )

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}
