import { format } from "date-fns"
import { ko } from "date-fns/locale"

/** 날짜를 한국어 형식으로 포맷합니다. (예: 2026.11.30 14:05) */
export function formatDate(
  date: Date | string | number,
  pattern = "yyyy.MM.dd HH:mm"
) {
  return format(new Date(date), pattern, { locale: ko })
}

/** 숫자를 천 단위 구분 기호로 포맷합니다. (예: 12,345) */
export function formatNumber(value: number, options?: Intl.NumberFormatOptions) {
  return new Intl.NumberFormat("ko-KR", options).format(value)
}
