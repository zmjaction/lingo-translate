#!/bin/bash

# Lingo 翻译平台启动脚本

echo "🚀 启动 Lingo 翻译平台..."
echo ""

# 颜色定义
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# 检查 Node.js
echo "📋 检查环境..."
if ! command -v node &> /dev/null; then
    echo "❌ Node.js 未安装，请先安装 Node.js 16+"
    exit 1
fi

NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 16 ]; then
    echo "❌ Node.js 版本过低，需要 16+"
    exit 1
fi

echo -e "${GREEN}✓ Node.js $(node -v)${NC}"
echo ""

# 安装依赖（如果需要）
install_deps() {
    local dir=$1
    local name=$2
    
    if [ ! -d "$dir/node_modules" ]; then
        echo -e "${YELLOW}📦 正在安装 $name 依赖...${NC}"
        cd "$dir" && npm install
        if [ $? -ne 0 ]; then
            echo "❌ $name 依赖安装失败"
            exit 1
        fi
        echo -e "${GREEN}✓ $name 依赖安装完成${NC}"
        cd - > /dev/null
    fi
}

install_deps "api" "后端 API"
install_deps "web" "前端网站"

echo ""

# 启动后端 API
echo -e "${BLUE}🖥️  启动后端 API 服务...${NC}"
cd api
npm start &
API_PID=$!
cd ..

# 等待后端启动
sleep 2

# 检查后端是否成功启动
if ! kill -0 $API_PID 2>/dev/null; then
    echo "❌ 后端启动失败"
    exit 1
fi

echo -e "${GREEN}✓ 后端 API 运行在 http://localhost:8080${NC}"
echo ""

# 启动前端
echo -e "${BLUE}🌐 启动前端网站...${NC}"
cd web
npm run dev &
WEB_PID=$!
cd ..

# 等待前端启动
sleep 3

echo ""
echo -e "${GREEN}✅ Lingo 翻译平台启动成功！${NC}"
echo ""
echo "┌─────────────────────────────────────────┐"
echo "│  🌐 网站首页: http://localhost:3000     │"
echo "│  📝 翻译页面: http://localhost:3000/translate │"
echo "│  🔌 插件页面: http://localhost:3000/extension │"
echo "│  📚 API 文档: http://localhost:3000/docs│"
echo "│  ⚙️  API 服务: http://localhost:8080    │"
echo "└─────────────────────────────────────────┘"
echo ""
echo "按 Ctrl+C 停止所有服务"
echo ""

# 等待中断信号
trap "
    echo ''
    echo '🛑 正在停止服务...'
    kill $WEB_PID 2>/dev/null
    kill $API_PID 2>/dev/null
    echo '✓ 服务已停止'
    exit 0
" INT

wait
