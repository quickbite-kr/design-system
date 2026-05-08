# dolharupang-design-system

돌하루팡(Dolharupang) 디자인 시스템의 공개 Storybook 전시용 레포지토리.

## 운영 원칙

- **원본(source of truth)은 `dolharupang-next` 모노레포의 `apps/web/shared/ui`, `apps/web/shared/ui-patterns`, `apps/web/shared/lib`** 입니다.
- 이 레포는 **Storybook 전시 전용 스냅샷**이므로 컴포넌트 코드를 이 레포에서 직접 수정하지 마세요.
- 변경은 항상 web 레포에서 먼저 하고, 아래 동기화 절차로 반영합니다.

## 개발

```bash
pnpm install
pnpm storybook          # http://localhost:6006
pnpm build-storybook    # storybook-static/ 생성
```

## 동기화

web 레포에서 DS 변경 후:

```bash
# 기본 경로: ../dolharupang-next
pnpm sync

# 또는 경로 지정
pnpm sync -- /path/to/dolharupang-next
```

스크립트는 다음을 덮어씁니다:

- `shared/ui/*`
- `shared/ui-patterns/*`
- `shared/lib/*`
- `app/globals.css`
- `public/fonts/*`

## 스택

- Storybook 8 (`@storybook/nextjs-vite`) — next/image, next/link 지원
- Tailwind CSS v4 (`@tailwindcss/vite`)
- React 19, TypeScript 5
- Radix UI, shadcn, CVA, lucide-react

## 배포

- Vercel: 루트 디렉토리로 연결, build command `pnpm build-storybook`, output `storybook-static`
