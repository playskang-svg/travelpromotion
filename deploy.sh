#!/usr/bin/env bash
set -e

echo "🔨 React + Vite 프로덕션 빌드를 시작합니다..."
pnpm run build

echo "🚀 Firebase 글로벌 클라우드 호스팅 배포를 시작합니다..."
firebase deploy --only hosting

echo "✅ 배포가 성공적으로 완료되었습니다!"
