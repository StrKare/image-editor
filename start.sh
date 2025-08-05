#!/bin/bash

# 이미지 편집기 시작 스크립트
echo "이미지 편집기를 시작합니다..."

# 현재 디렉토리 확인
if [ ! -f "package.json" ]; then
    echo "오류: package.json 파일을 찾을 수 없습니다."
    echo "이미지 편집기 프로젝트 디렉토리에서 실행해주세요."
    exit 1
fi

# 의존성 설치 확인
if [ ! -d "node_modules" ]; then
    echo "의존성을 설치합니다..."
    npm install
fi

# PID 파일이 있으면 기존 프로세스 확인
if [ -f "vite.pid" ]; then
    OLD_PID=$(cat vite.pid)
    if kill -0 $OLD_PID 2>/dev/null; then
        echo "이미 실행 중인 서버가 있습니다 (PID: $OLD_PID)"
        echo "http://localhost:4000 에서 접속할 수 있습니다."
        exit 0
    else
        # 기존 PID 파일 삭제
        rm vite.pid
    fi
fi

# 포트 4000이 사용 중인지 확인
if netstat -tuln | grep -q ":4000 "; then
    echo "경고: 포트 4000이 이미 사용 중입니다."
    echo "다른 프로세스를 종료하거나 다른 포트를 사용해주세요."
    exit 1
fi

# 백그라운드에서 개발 서버 시작
echo "개발 서버를 시작합니다..."
nohup npm run dev > vite.log 2>&1 & 
SERVER_PID=$!

# PID 저장
echo $SERVER_PID > vite.pid

# 서버 시작 대기
sleep 3

# 서버 상태 확인
if kill -0 $SERVER_PID 2>/dev/null; then
    echo "✅ 이미지 편집기가 성공적으로 시작되었습니다!"
    echo "🌐 URL: http://localhost:4000"
    echo "📝 로그: tail -f vite.log"
    echo "🛑 종료: ./stop.sh 또는 kill $SERVER_PID"
    echo "PID: $SERVER_PID"
else
    echo "❌ 서버 시작에 실패했습니다."
    echo "로그를 확인해주세요: cat vite.log"
    rm -f vite.pid
    exit 1
fi