# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

# 링크나무 (Link in Bio 서비스)

## 프로젝트 개요

Linktree처럼 내 모든 링크를 한 페이지에 모아두고
하나의 URL로 공유할 수 있는 서비스입니다.
타겟 사용자: SNS에 여러 링크를 공유하고 싶은 개인 창작자, 개발자, 프리랜서.
제품 요구사항은 `PRD.md`를 기준으로 합니다.

## 명령어

- `npm install` / `npm run dev` / `npm run build` / `npm run lint`
- 테스트는 아직 없습니다.

## 구조

- 프로필과 링크 목록은 `src/data/profile.ts` 한 곳에서 관리합니다. 링크의 `id`는 클릭 수 집계 키이므로 바꾸면 집계가 새로 시작됩니다.
- 링크 클릭 시 `LinkCard`가 `sendBeacon`으로 `POST /api/click`을 보내고, 라우트는 `profile.ts`에 있는 id만 받아 MongoDB `clicks` 컬렉션에 `$inc`로 누적합니다. `MONGODB_URI`가 없으면 집계를 건너뜁니다.
- 클릭 수 표시: `LinkList`(클라이언트)가 처음 열릴 때 `GET /api/clicks`로 모든 링크의 수를 한 번에 받아 카드 오른쪽에 보여 줍니다. 받기 전에는 0회이고, 클릭하면 화면 숫자를 바로 +1 합니다.
- 다크모드는 Tailwind `darkMode: "class"` 방식입니다. `layout.tsx`의 인라인 스크립트가 첫 페인트 전에 `localStorage`/시스템 설정을 보고 `<html>`에 `dark` 클래스를 붙이고, `ThemeToggle`이 이를 전환·저장합니다.

## 기술 스택

- Next.js 14 (App Router)
- Tailwind CSS
- MongoDB Atlas (클릭 수 저장)
- Vercel (배포)

## 주요 기능

- 프로필 표시 (이름, 소개, 사진)
- 링크 카드 목록 (SNS · 블로그 링크, 클릭 가능)
- 다크모드 토글 (밝은 화면 / 어두운 화면)
- 링크 클릭 수 집계 (링크별 클릭 횟수를 MongoDB에 기록)

## 코드 규칙

- TypeScript 사용
- 컴포넌트는 src/components/ 아래에 작성
- 환경 변수(예: MongoDB 연결 문자열)는 .env.local에 저장 (절대 커밋하지 않음)
- 모바일 우선 반응형 디자인
