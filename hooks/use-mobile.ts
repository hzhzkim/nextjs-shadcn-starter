import { useMediaQuery } from "usehooks-ts"

const MOBILE_BREAKPOINT = 768

/**
 * 모바일 화면(768px 미만)인지 여부를 반환합니다.
 * shadcn이 생성한 직접 구현 대신 usehooks-ts의 useMediaQuery를 사용합니다.
 * SSR에서는 false로 시작하고 마운트 후 실제 값으로 바뀝니다.
 */
export function useIsMobile() {
  return useMediaQuery(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`, {
    initializeWithValue: false,
  })
}
