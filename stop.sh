#!/bin/bash

# 이미지 편집기 종료 스크립트
echo "이미지 편집기를 종료합니다..."

# PID 파일 확인
if [ ! -f "vite.pid" ]; then
    echo "실행 중인 서버를 찾을 수 없습니다."
    echo "PID 파일이 존재하지 않습니다."
    
    # 포트 4000을 사용하는 프로세스 확인
    PORT_PID=$(lsof -ti:4000 2>/dev/null)
    if [ -n "$PORT_PID" ]; then
        echo "포트 4000을 사용하는 프로세스를 발견했습니다 (PID: $PORT_PID)"
        read -p "이 프로세스를 종료하시겠습니까? (y/N): " -n 1 -r
        echo
        if [[ $REPLY =~ ^[Yy]$ ]]; then
            kill $PORT_PID
            echo "프로세스 $PORT_PID를 종료했습니다."
        fi
    fi
    exit 0
fi

# PID 파일에서 프로세스 ID 읽기
SERVER_PID=$(cat vite.pid)

# 프로세스가 실행 중인지 확인
if ! kill -0 $SERVER_PID 2>/dev/null; then
    echo "서버가 이미 종료되어 있습니다."
    rm vite.pid
    exit 0
fi

# 프로세스 종료
echo "서버 프로세스를 종료합니다 (PID: $SERVER_PID)..."
kill $SERVER_PID

# 종료 확인 (최대 10초 대기)
for i in {1..10}; do
    if ! kill -0 $SERVER_PID 2>/dev/null; then
        echo "✅ 서버가 성공적으로 종료되었습니다."
        rm vite.pid
        exit 0
    fi
    echo "종료 대기 중... ($i/10)"
    sleep 1
done

# 강제 종료
echo "일반 종료에 실패했습니다. 강제 종료를 시도합니다..."
kill -9 $SERVER_PID 2>/dev/null

# 최종 확인
if ! kill -0 $SERVER_PID 2>/dev/null; then
    echo "✅ 서버가 강제로 종료되었습니다."
    rm vite.pid
else
    echo "❌ 서버 종료에 실패했습니다."
    echo "수동으로 종료해주세요: kill -9 $SERVER_PID"
    exit 1
fi