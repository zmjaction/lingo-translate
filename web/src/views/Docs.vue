<template>
  <div class="docs-page">
    <div class="docs-container">
      <!-- Sidebar -->
      <aside class="docs-sidebar">
        <div class="sidebar-header">
          <h3>开发者文档</h3>
        </div>
        <nav class="sidebar-nav">
          <div class="nav-group">
            <h4>快速开始</h4>
            <ul>
              <li><a href="#overview" :class="{ active: activeSection === 'overview' }">产品概述</a></li>
              <li><a href="#getting-started" :class="{ active: activeSection === 'getting-started' }">快速接入</a></li>
              <li><a href="#authentication" :class="{ active: activeSection === 'authentication' }">身份认证</a></li>
            </ul>
          </div>
          <div class="nav-group">
            <h4>API 参考</h4>
            <ul>
              <li><a href="#translate-api" :class="{ active: activeSection === 'translate-api' }">文本翻译</a></li>
              <li><a href="#detect-api" :class="{ active: activeSection === 'detect-api' }">语言检测</a></li>
              <li><a href="#webpage-api" :class="{ active: activeSection === 'webpage-api' }">网页翻译</a></li>
            </ul>
          </div>
          <div class="nav-group">
            <h4>SDK</h4>
            <ul>
              <li><a href="#js-sdk" :class="{ active: activeSection === 'js-sdk' }">JavaScript SDK</a></li>
              <li><a href="#python-sdk" :class="{ active: activeSection === 'python-sdk' }">Python SDK</a></li>
            </ul>
          </div>
          <div class="nav-group">
            <h4>插件开发</h4>
            <ul>
              <li><a href="#chrome-ext" :class="{ active: activeSection === 'chrome-ext' }">Chrome 扩展</a></li>
              <li><a href="#api-keys" :class="{ active: activeSection === 'api-keys' }">API Key 管理</a></li>
            </ul>
          </div>
        </nav>
      </aside>

      <!-- Content -->
      <main class="docs-content">
        <!-- Overview -->
        <section id="overview" class="doc-section">
          <h1>产品概述</h1>
          <p class="lead">Lingo 翻译 API 提供高效、准确的机器翻译服务，支持 50+ 种语言互译，满足网站、应用、插件等多种场景的翻译需求。</p>
          
          <h2>核心特性</h2>
          <div class="feature-grid">
            <div class="feature-box">
              <el-icon><Lightning /></el-icon>
              <h3>高性能</h3>
              <p>毫秒级响应，支持高并发请求</p>
            </div>
            <div class="feature-box">
              <el-icon><DataAnalysis /></el-icon>
              <h3>高质量</h3>
              <p>神经网络翻译，准确率高</p>
            </div>
            <div class="feature-box">
              <el-icon><Connection /></el-icon>
              <h3>易集成</h3>
              <p>RESTful API，多语言 SDK</p>
            </div>
            <div class="feature-box">
              <el-icon><Shield /></el-icon>
              <h3>安全可靠</h3>
              <p>HTTPS 加密，SLA 保障</p>
            </div>
          </div>

          <h2>支持的语言</h2>
          <div class="lang-table">
            <table>
              <thead>
                <tr>
                  <th>语言代码</th>
                  <th>语言名称</th>
                  <th>支持方向</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="lang in languages" :key="lang.code">
                  <td><code>{{ lang.code }}</code></td>
                  <td>{{ lang.name }}</td>
                  <td>{{ lang.direction }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <!-- Getting Started -->
        <section id="getting-started" class="doc-section">
          <h1>快速接入</h1>
          <p>只需三步即可开始使用 Lingo 翻译 API：</p>
          
          <h2>1. 注册账号</h2>
          <p>访问 <a href="#">控制台</a> 注册开发者账号，完成实名认证。</p>

          <h2>2. 创建应用</h2>
          <p>在控制台创建应用，获取 API Key 和 Secret。</p>

          <h2>3. 发起请求</h2>
          <p>使用获取的 API Key 发起翻译请求：</p>
          <div class="code-block">
            <div class="code-header">
              <span>cURL</span>
              <el-button text size="small" @click="copyCode">
                <el-icon><CopyDocument /></el-icon>
              </el-button>
            </div>
            <pre><code>curl -X POST https://api.lingo.translate/v1/translate \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "text": "Hello, World!",
    "source": "en",
    "target": "zh-CN"
  }'</code></pre>
          </div>

          <h2>响应示例</h2>
          <div class="code-block">
            <pre><code>{
  "code": 0,
  "message": "success",
  "data": {
    "translatedText": "你好，世界！",
    "source": "en",
    "target": "zh-CN",
    "confidence": 0.98
  }
}</code></pre>
          </div>
        </section>

        <!-- Authentication -->
        <section id="authentication" class="doc-section">
          <h1>身份认证</h1>
          <p>所有 API 请求都需要进行身份认证。我们支持以下认证方式：</p>

          <h2>API Key 认证（推荐）</h2>
          <p>在请求头中添加 Authorization 字段：</p>
          <div class="code-block">
            <pre><code>Authorization: Bearer YOUR_API_KEY</code></pre>
          </div>

          <h2>签名认证</h2>
          <p>对于更高安全要求的场景，可使用签名认证：</p>
          <div class="code-block">
            <pre><code>1. 拼接字符串：timestamp + method + path + body
2. 使用 HMAC-SHA256 签名
3. 在请求头中添加 X-Lingo-Timestamp 和 X-Lingo-Signature</code></pre>
          </div>
        </section>

        <!-- Translate API -->
        <section id="translate-api" class="doc-section">
          <h1>文本翻译 API</h1>
          <div class="api-meta">
            <span class="method post">POST</span>
            <code>/v1/translate</code>
          </div>
          <p>将文本从一种语言翻译成另一种语言。</p>

          <h2>请求参数</h2>
          <table class="params-table">
            <thead>
              <tr>
                <th>参数</th>
                <th>类型</th>
                <th>必填</th>
                <th>说明</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>text</td>
                <td>string</td>
                <td>是</td>
                <td>待翻译文本，最大 5000 字符</td>
              </tr>
              <tr>
                <td>source</td>
                <td>string</td>
                <td>否</td>
                <td>源语言代码，默认 auto</td>
              </tr>
              <tr>
                <td>target</td>
                <td>string</td>
                <td>是</td>
                <td>目标语言代码</td>
              </tr>
              <tr>
                <td>format</td>
                <td>string</td>
                <td>否</td>
                <td>文本格式：text/html，默认 text</td>
              </tr>
            </tbody>
          </table>

          <h2>响应参数</h2>
          <table class="params-table">
            <thead>
              <tr>
                <th>参数</th>
                <th>类型</th>
                <th>说明</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>translatedText</td>
                <td>string</td>
                <td>翻译后的文本</td>
              </tr>
              <tr>
                <td>pronunciation</td>
                <td>string</td>
                <td>发音（如有）</td>
              </tr>
              <tr>
                <td>confidence</td>
                <td>float</td>
                <td>置信度 0-1</td>
              </tr>
            </tbody>
          </table>
        </section>

        <!-- JavaScript SDK -->
        <section id="js-sdk" class="doc-section">
          <h1>JavaScript SDK</h1>
          <p>使用 JavaScript SDK 快速集成翻译功能到您的 Web 应用。</p>

          <h2>安装</h2>
          <div class="code-block">
            <div class="code-header">
              <span>npm</span>
            </div>
            <pre><code>npm install @lingo/translate-sdk</code></pre>
          </div>

          <h2>使用示例</h2>
          <div class="code-block">
            <div class="code-header">
              <span>JavaScript</span>
            </div>
            <pre><code>import { LingoTranslate } from '@lingo/translate-sdk';

const client = new LingoTranslate({
  apiKey: 'YOUR_API_KEY'
});

// 翻译文本
const result = await client.translate({
  text: 'Hello, World!',
  target: 'zh-CN'
});

console.log(result.translatedText); // 你好，世界！</code></pre>
          </div>

          <h2>浏览器插件 API</h2>
          <p>Chrome 扩展可以向网页注入翻译脚本：</p>
          <div class="code-block">
            <pre><code>// content.js
import { PageTranslator } from '@lingo/translate-sdk/extension';

const translator = new PageTranslator({
  apiKey: 'YOUR_API_KEY',
  mode: 'bilingual' // 双语对照模式
});

// 翻译整个页面
translator.translatePage();

// 恢复原文
translator.restorePage();</code></pre>
          </div>
        </section>

        <!-- Chrome Extension -->
        <section id="chrome-ext" class="doc-section">
          <h1>Chrome 扩展开发</h1>
          <p>开发基于 Lingo API 的 Chrome 浏览器扩展。</p>

          <h2>Manifest 配置</h2>
          <div class="code-block">
            <div class="code-header">
              <span>manifest.json</span>
            </div>
            <pre><code>{
  "manifest_version": 3,
  "name": "Lingo Translate",
  "version": "1.0.0",
  "permissions": [
    "activeTab",
    "storage",
    "contextMenus"
  ],
  "host_permissions": [
    "https://api.lingo.translate/*"
  ],
  "background": {
    "service_worker": "background.js"
  },
  "content_scripts": [{
    "matches": ["<all_urls>"],
    "js": ["content.js"],
    "css": ["styles.css"]
  }],
  "action": {
    "default_popup": "popup.html",
    "default_icon": {
      "16": "icons/icon16.png",
      "48": "icons/icon48.png",
      "128": "icons/icon128.png"
    }
  }
}</code></pre>
          </div>

          <h2>核心功能实现</h2>
          <div class="code-block">
            <div class="code-header">
              <span>content.js</span>
            </div>
            <pre><code>// 划词翻译
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'translateSelection') {
    const selection = window.getSelection().toString();
    if (selection) {
      translateText(selection).then(result => {
        showTranslationPopup(result);
      });
    }
  }
});

// 整页翻译
async function translatePage() {
  const elements = document.querySelectorAll('p, h1, h2, h3, h4, h5, h6, span, a');
  const texts = Array.from(elements).map(el => el.textContent);
  
  const results = await batchTranslate(texts);
  
  elements.forEach((el, i) => {
    if (results[i]) {
      el.dataset.original = el.textContent;
      el.textContent = results[i].translatedText;
    }
  });
}</code></pre>
          </div>
        </section>

        <!-- Footer -->
        <div class="docs-footer">
          <p>还有其他问题？<a href="#">联系技术支持</a> 或查看 <a href="#">FAQ</a></p>
        </div>
      </main>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const activeSection = ref('overview')

const languages = [
  { code: 'zh-CN', name: '中文（简体）', direction: '双向' },
  { code: 'zh-TW', name: '中文（繁体）', direction: '双向' },
  { code: 'en', name: '英语', direction: '双向' },
  { code: 'ja', name: '日语', direction: '双向' },
  { code: 'ko', name: '韩语', direction: '双向' },
  { code: 'fr', name: '法语', direction: '双向' },
  { code: 'de', name: '德语', direction: '双向' },
  { code: 'es', name: '西班牙语', direction: '双向' },
  { code: 'ru', name: '俄语', direction: '双向' },
  { code: 'it', name: '意大利语', direction: '双向' },
  { code: 'pt', name: '葡萄牙语', direction: '双向' }
]

const copyCode = () => {
  navigator.clipboard.writeText(`curl -X POST https://api.lingo.translate/v1/translate \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "text": "Hello, World!",
    "source": "en",
    "target": "zh-CN"
  }'`)
}

// 监听滚动更新当前章节
onMounted(() => {
  const sections = document.querySelectorAll('.doc-section')
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        activeSection.value = entry.target.id
      }
    })
  }, { threshold: 0.5 })
  
  sections.forEach(section => observer.observe(section))
})
</script>

<style scoped>
.docs-page {
  flex: 1;
  background: #f5f7fa;
}

.docs-container {
  max-width: 1400px;
  margin: 0 auto;
  display: flex;
  min-height: calc(100vh - 64px);
}

/* Sidebar */
.docs-sidebar {
  width: 280px;
  background: #fff;
  border-right: 1px solid #ebeef5;
  padding: 32px 0;
  position: sticky;
  top: 64px;
  height: calc(100vh - 64px);
  overflow-y: auto;
}

.sidebar-header {
  padding: 0 24px 24px;
  border-bottom: 1px solid #ebeef5;
  margin-bottom: 24px;
}

.sidebar-header h3 {
  font-size: 18px;
  font-weight: 600;
  color: #1a1a2e;
}

.nav-group {
  padding: 0 24px;
  margin-bottom: 24px;
}

.nav-group h4 {
  font-size: 12px;
  font-weight: 600;
  color: #909399;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-bottom: 12px;
}

.nav-group ul {
  list-style: none;
  padding: 0;
}

.nav-group li {
  margin-bottom: 4px;
}

.nav-group a {
  display: block;
  padding: 8px 12px;
  border-radius: 6px;
  color: #606266;
  text-decoration: none;
  font-size: 14px;
  transition: all 0.3s;
}

.nav-group a:hover,
.nav-group a.active {
  background: #f0f2ff;
  color: #667eea;
}

/* Content */
.docs-content {
  flex: 1;
  padding: 48px 64px;
  max-width: 900px;
}

.doc-section {
  margin-bottom: 64px;
}

.doc-section h1 {
  font-size: 36px;
  font-weight: 700;
  color: #1a1a2e;
  margin-bottom: 24px;
  padding-bottom: 16px;
  border-bottom: 1px solid #ebeef5;
}

.doc-section h2 {
  font-size: 24px;
  font-weight: 600;
  color: #1a1a2e;
  margin: 32px 0 16px;
}

.doc-section p {
  font-size: 15px;
  color: #606266;
  line-height: 1.8;
  margin-bottom: 16px;
}

.lead {
  font-size: 18px !important;
  color: #303133 !important;
}

/* Feature Grid */
.feature-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
  margin: 24px 0;
}

.feature-box {
  background: #fff;
  border: 1px solid #ebeef5;
  border-radius: 8px;
  padding: 24px;
}

.feature-box .el-icon {
  font-size: 32px;
  color: #667eea;
  margin-bottom: 12px;
}

.feature-box h3 {
  font-size: 16px;
  font-weight: 600;
  color: #1a1a2e;
  margin-bottom: 4px;
}

.feature-box p {
  font-size: 13px;
  color: #909399;
  margin: 0;
}

/* Tables */
.lang-table,
.params-table {
  width: 100%;
  border-collapse: collapse;
  margin: 24px 0;
  background: #fff;
  border-radius: 8px;
  overflow: hidden;
  border: 1px solid #ebeef5;
}

.lang-table th,
.lang-table td,
.params-table th,
.params-table td {
  padding: 12px 16px;
  text-align: left;
  border-bottom: 1px solid #ebeef5;
  font-size: 14px;
}

.lang-table th,
.params-table th {
  background: #f5f7fa;
  font-weight: 600;
  color: #303133;
}

.lang-table code {
  background: #f0f2ff;
  color: #667eea;
  padding: 2px 6px;
  border-radius: 4px;
  font-size: 13px;
}

/* Code Block */
.code-block {
  background: #1a1a2e;
  border-radius: 8px;
  overflow: hidden;
  margin: 24px 0;
}

.code-header {
  background: #252542;
  padding: 12px 16px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: #a0a3bd;
  font-size: 13px;
}

.code-block pre {
  padding: 16px;
  overflow-x: auto;
  margin: 0;
}

.code-block code {
  color: #e4e8ec;
  font-family: 'Fira Code', monospace;
  font-size: 13px;
  line-height: 1.6;
}

/* API Meta */
.api-meta {
  display: flex;
  align-items: center;
  gap: 12px;
  margin: 16px 0;
}

.method {
  padding: 4px 10px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 600;
}

.method.post {
  background: #67c23a;
  color: #fff;
}

.method.get {
  background: #409eff;
  color: #fff;
}

.api-meta code {
  background: #f5f7fa;
  padding: 4px 12px;
  border-radius: 4px;
  font-size: 14px;
  color: #606266;
}

/* Docs Footer */
.docs-footer {
  margin-top: 64px;
  padding-top: 32px;
  border-top: 1px solid #ebeef5;
  text-align: center;
  color: #606266;
}

.docs-footer a {
  color: #667eea;
  text-decoration: none;
}

@media (max-width: 1024px) {
  .docs-sidebar {
    display: none;
  }
  
  .docs-content {
    padding: 32px;
  }
}

@media (max-width: 768px) {
  .feature-grid {
    grid-template-columns: 1fr;
  }
  
  .lang-table,
  .params-table {
    font-size: 12px;
  }
  
  .lang-table th,
  .lang-table td,
  .params-table th,
  .params-table td {
    padding: 8px;
  }
}
</style>
