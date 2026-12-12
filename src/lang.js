// ?lang=ko|en 이 있으면 그것, 없으면 브라우저 언어(ko면 한글, 그 외 영어).
export function pickLang(search, browserLang) {
  const param = new URLSearchParams(search).get('lang')
  if (param === 'ko' || param === 'en') return param
  return (browserLang || '').toLowerCase().startsWith('ko') ? 'ko' : 'en'
}
