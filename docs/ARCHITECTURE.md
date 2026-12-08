# Architecture

- `app/` — Next.js App Router entrypoints (`layout.tsx`, `page.tsx`, `globals.css`).
- `components/` — Domain components (`tts-player.tsx`, `voice-customizer.tsx`, `emotion-detector.tsx`, `gesture-controller.tsx`, `noise-detector.tsx`) and `components/ui/` Radix/shadcn primitives.
- `hooks/` & `lib/` — Shared hooks (`use-mobile.tsx`, `use-toast.ts`) and class-merging utility (`utils.ts`).
