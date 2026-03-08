# Lingo 翻译 - 完整的翻译平台

一个类似彩云小译的翻译平台，包含网站、API 服务和 Chrome 浏览器扩展，支持网页翻译、划词翻译等功能。

## 🚀 功能特性

### 网站功能
- ✅ 文本翻译（支持 50+ 种语言）
- ✅ 网页链接翻译
- ✅ 文档上传翻译
- ✅ 翻译历史记录
- ✅ 响应式设计

### Chrome 扩展功能
- ✅ 一键翻译整个网页
- ✅ 划词翻译（选中即译）
- ✅ 双语对照模式
- ✅ 自动翻译（可选）
- ✅ 快捷键支持
- ✅ 网站黑白名单
- ✅ 翻译历史

### API 服务
- ✅ RESTful API 设计
- ✅ 支持批量翻译
- ✅ 语言自动检测
- ✅ 限流保护

## 📁 项目结构

```
lingo-translate/
├── web/                    # 前端网站 (Vue3 + Vite)
│   ├── src/
│   │   ├── components/    # 公共组件
│   │   ├── views/         # 页面
│   │   ├── router/        # 路由
│   │   └── utils/         # 工具函数
│   └── package.json
├── api/                    # 后端 API (Node.js + Express)
│   ├── routes/            # 路由
│   ├── utils/             # 工具函数
│   └── server.js          # 入口文件
└── chrome-extension/       # Chrome 扩展
    ├── icons/             # 图标
    ├── manifest.json      # 扩展配置
    ├── background.js      # 后台脚本
    ├── content.js         # 内容脚本
    ├── content.css        # 内容样式
    ├── popup.html         # 弹出窗口
    ├── popup.js           # 弹窗脚本
    ├── options.html       # 设置页面
    └── options.js         # 设置脚本
```

## 🛠️ 快速开始

### 环境要求
- Node.js 16+
- npm 或 yarn

### 安装依赖

```bash
# 安装前端依赖
cd web
npm install

# 安装后端依赖
cd ../api
npm install
```

### 启动服务

```bash
# 使用启动脚本
chmod +x start.sh
./start.sh

# 或手动启动

# 1. 启动后端 API
cd api
npm start

# 2. 启动前端网站（新终端）
cd web
npm run dev
```

### 安装 Chrome 扩展

1. 打开 Chrome 浏览器，访问 `chrome://extensions/`
2. 开启右上角的"开发者模式"
3. 点击"加载已解压的扩展程序"
4. 选择 `chrome-extension` 文件夹
5. 扩展图标将出现在浏览器工具栏

## 🌐 访问服务

| 服务 | 地址 |
|------|------|
| 网站首页 | http://localhost:3000 |
| 翻译页面 | http://localhost:3000/translate |
| 插件页面 | http://localhost:3000/extension |
| API 文档 | http://localhost:3000/docs |
| API 服务 | http://localhost:3001 |

## 🔌 API 接口

### 文本翻译
```http
POST /api/translate
Content-Type: application/json

{
  "text": "Hello, World!",
  "source": "en",
  "target": "zh-CN"
}
```

### 响应
```json
{
  "code": 0,
  "message": "success",
  "data": {
    "translatedText": "你好，世界！",
    "pronunciation": "nǐ hǎo, shì jiè!",
    "confidence": 0.98
  }
}
```

### 批量翻译
```http
POST /api/translate/batch
Content-Type: application/json

{
  "texts": ["Hello", "World"],
  "target": "zh-CN"
}
```

### 语言检测
```http
POST /api/translate/detect
Content-Type: application/json

{
  "text": "Hello"
}
```

### 获取语言列表
```http
GET /api/translate/languages
```

## ⌨️ 快捷键

| 快捷键 | 功能 |
|--------|------|
| Alt + T | 翻译/还原当前网页 |
| Alt + S | 切换双语对照模式 |
| Alt + C | 翻译选中文本 |

## ⚙️ 配置说明

### Chrome 扩展设置

在扩展设置页面可以配置：

- **默认目标语言**：翻译时默认使用的语言
- **自动翻译**：打开外文网页时自动翻译
- **显示发音**：在翻译结果中显示音标
- **翻译模式**：替换/双语对照/弹窗
- **网站黑名单**：设置不自动翻译的网站

### API 配置

修改 `api/server.js` 中的配置：

```javascript
const PORT = process.env.PORT || 8080
```

## 📝 开发说明

### 添加新语言支持

1. 在 `web/src/views/Translate.vue` 中添加语言选项
2. 在 `api/utils/translation.js` 中更新语言列表
3. 在 Chrome 扩展的 `popup.html` 中更新语言选项

### 接入真实翻译 API

目前使用的是模拟翻译，要接入真实 API：

1. 修改 `api/utils/translation.js` 中的 `translateText` 函数
2. 调用第三方翻译 API（如 Google Translate、DeepL、百度翻译等）
3. 添加 API Key 配置

示例：
```javascript
export async function translateText(text, source, target) {
  const response = await fetch('https://api.translationservice.com/translate', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${API_KEY}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ text, source, target })
  })
  
  const data = await response.json()
  return {
    text: data.translation,
    pronunciation: data.pronunciation
  }
}
```

## 🔒 安全说明

- API 服务实现了请求限流
- 支持 HTTPS（生产环境建议配置）
- 扩展使用了内容安全策略
- 用户数据本地存储，不上传到服务器

## 🚧 后续优化方向

- [ ] 接入真实翻译 API（Google Translate、DeepL 等）
- [ ] 添加用户登录和云同步功能
- [ ] 支持更多文档格式（PDF、Word、PPT）
- [ ] 实现视频字幕翻译
- [ ] 添加翻译质量反馈机制
- [ ] 支持离线翻译（使用本地模型）
- [ ] 添加移动端适配

## 📄 许可证

MIT License

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

---

Made with ❤️ by Lingo Team
