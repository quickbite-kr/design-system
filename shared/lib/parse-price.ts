/**
 * 콤마 포함 가격 문자열을 숫자로 변환합니다.
 * 차량·결제·예약 등 도메인 공통 사용.
 */
export function parsePrice(rawPrice: string): number {
    return Number(rawPrice.replace(/,/g, "")) || 0;
}
