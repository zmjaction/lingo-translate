<template>
  <div class="extension-page">
    <!-- Hero Section -->
    <section class="ext-hero">
      <div class="ext-hero-content">
        <h1>Lingo 浏览器插件</h1>
        <p>一键翻译网页，双语对照阅读，让外文网站不再难懂</p>
        <div class="ext-badges">
          <a href="#" class="store-badge" @click.prevent="installChrome">
            <img src="https://developer.chrome.com/static/docs/webstore/branding/image/ChromeWebStore_BadgeWBorder_v2_340x96.png" alt="Chrome Web Store">
          </a>
          <a href="#" class="store-badge" @click.prevent="installEdge">
            <div class="edge-badge">
              <img src="https://edgedl.me.gvt1.com/edgedl/brand/edge-logo.svg" alt="Edge">
              <span>获取 Microsoft Edge 扩展</span>
            </div>
          </a>
        </div>
        <div class="ext-stats">
          <div class="ext-stat">
            <el-icon><Download /></el-icon>
            <span>100万+ 用户</span>
          </div>
          <div class="ext-stat">
            <el-icon><StarFilled /></el-icon>
            <span>4.9 评分</span>
          </div>
          <div class="ext-stat">
            <el-icon><CircleCheckFilled /></el-icon>
            <span>100% 安全</span>
          </div>
        </div>
      </div>
      <div class="ext-hero-visual">
        <div class="browser-mockup">
          <div class="browser-header">
            <div class="browser-dots">
              <span></span>
              <span></span>
              <span></span>
            </div>
            <div class="browser-address">example.com/article</div>
          </div>
          <div class="browser-content">
            <div class="translation-popup">
              <div class="popup-header">
                <span class="popup-title">Lingo翻译</span>
                <el-icon><Close /></el-icon>
              </div>
              <div class="popup-body">
                <div class="popup-source">The quick brown fox jumps over the lazy dog.</div>
                <div class="popup-divider"></div>
                <div class="popup-target">快速的棕色狐狸跳过了懒狗。</div>
              </div>
              <div class="popup-footer">
                <el-button size="small" type="primary">整页翻译</el-button>
                <el-button size="small" text>复制</el-button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Features Grid -->
    <section class="ext-features">
      <div class="section-header">
        <h2>插件功能</h2>
        <p>多种翻译方式，满足不同场景需求</p>
      </div>
      <div class="features-list">
        <div class="feature-item">
          <div class="feature-icon-box">
            <el-icon><Mouse /></el-icon>
          </div>
          <div class="feature-content">
            <h3>划词翻译</h3>
            <p>选中任意文字，即刻显示翻译结果，支持快捷键快速触发</p>
          </div>
        </div>
        <div class="feature-item">
          <div class="feature-icon-box">
            <el-icon><Document /></el-icon>
          </div>
          <div class="feature-content">
            <h3>全文翻译</h3>
            <p>一键翻译整个网页，智能识别主要内容区域，保留页面格式</p>
          </div>
        </div>
        <div class="feature-item">
          <div class="feature-icon-box">
            <el-icon><View /></el-icon>
          </div>
          <div class="feature-content">
            <h3>双语对照</h3>
            <p>原文译文并排显示，点击对照查看，方便学习和理解</p>
          </div>
        </div>
        <div class="feature-item">
          <div class="feature-icon-box">
            <el-icon><VideoPlay /></el-icon>
          </div>
          <div class="feature-content">
            <h3>视频字幕</h3>
            <p>支持 YouTube、Bilibili 等视频网站的双语字幕翻译</p>
          </div>
        </div>
        <div class="feature-item">
          <div class="feature-icon-box">
            <el-icon><Reading /></el-icon>
          </div>
          <div class="feature-content">
            <h3>PDF 翻译</h3>
            <p>在浏览器中直接翻译 PDF 文档，无需下载转换</p>
          </div>
        </div>
        <div class="feature-item">
          <div class="feature-icon-box">
            <el-icon><Setting /></el-icon>
          </div>
          <div class="feature-content">
            <h3>个性化设置</h3>
            <p>自定义翻译样式、快捷键、黑白名单等多种选项</p>
          </div>
        </div>
      </div>
    </section>

    <!-- How to Use -->
    <section class="how-to-use">
      <div class="section-header">
        <h2>使用指南</h2>
        <p>简单三步，开始使用</p>
      </div>
      <div class="steps-timeline">
        <div class="timeline-item">
          <div class="timeline-number">1</div>
          <div class="timeline-content">
            <h3>安装插件</h3>
            <p>点击上方按钮，从 Chrome Web Store 或 Edge 商店安装插件</p>
            <div class="step-image">📦</div>
          </div>
        </div>
        <div class="timeline-item">
          <div class="timeline-number">2</div>
          <div class="timeline-content">
            <h3>固定图标</h3>
            <p>点击浏览器工具栏的扩展图标，将 Lingo翻译 固定到工具栏</p>
            <div class="step-image">📌</div>
          </div>
        </div>
        <div class="timeline-item">
          <div class="timeline-number">3</div>
          <div class="timeline-content">
            <h3>开始翻译</h3>
            <p>访问任意外文网站，点击插件图标或使用快捷键开始翻译</p>
            <div class="step-image">🚀</div>
          </div>
        </div>
      </div>
    </section>

    <!-- Shortcuts -->
    <section class="shortcuts-section">
      <div class="section-header light">
        <h2>快捷键</h2>
        <p>提升效率的键盘操作</p>
      </div>
      <div class="shortcuts-grid">
        <div class="shortcut-card">
          <div class="shortcut-keys">
            <kbd>Alt</kbd>
            <span>+</span>
            <kbd>T</kbd>
          </div>
          <div class="shortcut-desc">翻译/还原当前网页</div>
        </div>
        <div class="shortcut-card">
          <div class="shortcut-keys">
            <kbd>Alt</kbd>
            <span>+</span>
            <kbd>S</kbd>
          </div>
          <div class="shortcut-desc">切换双语对照模式</div>
        </div>
        <div class="shortcut-card">
          <div class="shortcut-keys">
            <kbd>Alt</kbd>
            <span>+</span>
            <kbd>C</kbd>
          </div>
          <div class="shortcut-desc">复制当前译文</div>
        </div>
        <div class="shortcut-card">
          <div class="shortcut-keys">
            <kbd>Esc</kbd>
          </div>
          <div class="shortcut-desc">关闭翻译弹窗</div>
        </div>
      </div>
    </section>

    <!-- FAQ -->
    <section class="faq-section">
      <div class="section-header">
        <h2>常见问题</h2>
      </div>
      <div class="faq-list">
        <el-collapse>
          <el-collapse-item title="插件是否免费？" name="1">
            <div class="faq-answer">
              Lingo翻译插件完全免费使用，无需注册即可使用基础翻译功能。高级功能如文档翻译、API 访问等可能需要订阅。
            </div>
          </el-collapse-item>
          <el-collapse-item title="翻译后的数据会被保存吗？" name="2">
            <div class="faq-answer">
              我们重视用户隐私，翻译内容仅在处理时临时存储，不会被长期保存或用于其他用途。您也可以选择使用本地翻译模式。
            </div>
          </el-collapse-item>
          <el-collapse-item title="如何关闭自动翻译？" name="3">
            <div class="faq-answer">
              点击插件图标，在设置中可以关闭"自动翻译"选项。您也可以将特定网站添加到黑名单，这些网站将不会被自动翻译。
            </div>
          </el-collapse-item>
          <el-collapse-item title="支持哪些浏览器？" name="4">
            <div class="faq-answer">
              目前支持 Chrome、Edge、Firefox、Safari 等主流浏览器。移动端浏览器（如 Kiwi、Yandex）也可以安装使用。
            </div>
          </el-collapse-item>
          <el-collapse-item title="翻译不准确怎么办？" name="5">
            <div class="faq-answer">
              您可以通过插件内的"反馈"功能提交翻译建议。我们会持续优化翻译质量，同时也会根据用户反馈改进特定领域的翻译效果。
            </div>
          </el-collapse-item>
        </el-collapse>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="ext-cta">
      <h2>立即安装，开启无障碍阅读</h2>
      <p>加入 100万+ 用户的行列，让外文网页不再是障碍</p>
      <div class="cta-buttons">
        <el-button type="primary" size="large" class="cta-btn" @click="installChrome">
          <img src="https://www.google.com/chrome/static/images/chrome-logo.svg" alt="Chrome">
          安装 Chrome 插件
        </el-button>
        <el-button type="default" size="large" class="cta-btn secondary" @click="installEdge">
          <img src="https://edgedl.me.gvt1.com/edgedl/brand/edge-logo.svg" alt="Edge">
          安装 Edge 插件
        </el-button>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ElMessage } from 'element-plus'

const installChrome = () => {
  // 实际项目中跳转到 Chrome Web Store
  window.open('https://chrome.google.com/webstore', '_blank')
  ElMessage.success('正在跳转到 Chrome 商店...')
}

const installEdge = () => {
  window.open('https://microsoftedge.microsoft.com/addons', '_blank')
  ElMessage.success('正在跳转到 Edge 商店...')
}
</script>

<style scoped>
.extension-page {
  flex: 1;
}

/* Hero Section */
.ext-hero {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 80px 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 60px;
  max-width: 1400px;
  margin: 0 auto;
}

.ext-hero-content {
  max-width: 500px;
  color: #fff;
}

.ext-hero-content h1 {
  font-size: 42px;
  font-weight: 700;
  margin-bottom: 16px;
}

.ext-hero-content p {
  font-size: 18px;
  opacity: 0.9;
  margin-bottom: 32px;
  line-height: 1.6;
}

.ext-badges {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 32px;
}

.store-badge {
  display: block;
  transition: transform 0.3s;
}

.store-badge:hover {
  transform: scale(1.02);
}

.store-badge img {
  height: 48px;
}

.edge-badge {
  display: flex;
  align-items: center;
  gap: 12px;
  background: #fff;
  padding: 10px 20px;
  border-radius: 8px;
  height: 48px;
}

.edge-badge img {
  height: 24px;
}

.edge-badge span {
  color: #333;
  font-size: 14px;
  font-weight: 500;
}

.ext-stats {
  display: flex;
  gap: 24px;
}

.ext-stat {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  opacity: 0.9;
}

/* Browser Mockup */
.ext-hero-visual {
  flex-shrink: 0;
}

.browser-mockup {
  width: 450px;
  background: #fff;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
}

.browser-header {
  background: #f0f0f0;
  padding: 12px 16px;
  display: flex;
  align-items: center;
  gap: 12px;
}

.browser-dots {
  display: flex;
  gap: 6px;
}

.browser-dots span {
  width: 12px;
  height: 12px;
  border-radius: 50%;
}

.browser-dots span:nth-child(1) { background: #ff5f56; }
.browser-dots span:nth-child(2) { background: #ffbd2e; }
.browser-dots span:nth-child(3) { background: #27c93f; }

.browser-address {
  flex: 1;
  background: #fff;
  padding: 6px 12px;
  border-radius: 4px;
  font-size: 13px;
  color: #666;
}

.browser-content {
  height: 280px;
  background: linear-gradient(135deg, #f5f7fa 0%, #e4e8ec 100%);
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
}

.translation-popup {
  width: 320px;
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
  overflow: hidden;
}

.popup-header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: #fff;
  padding: 12px 16px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.popup-title {
  font-size: 14px;
  font-weight: 600;
}

.popup-body {
  padding: 16px;
}

.popup-source {
  font-size: 14px;
  color: #666;
  margin-bottom: 12px;
}

.popup-divider {
  height: 1px;
  background: #e4e8ec;
  margin: 12px 0;
}

.popup-target {
  font-size: 14px;
  color: #667eea;
  font-weight: 500;
}

.popup-footer {
  padding: 12px 16px;
  border-top: 1px solid #e4e8ec;
  display: flex;
  gap: 8px;
}

/* Features Section */
.ext-features {
  padding: 80px 24px;
  max-width: 1200px;
  margin: 0 auto;
}

.section-header {
  text-align: center;
  margin-bottom: 60px;
}

.section-header h2 {
  font-size: 36px;
  font-weight: 700;
  color: #1a1a2e;
  margin-bottom: 12px;
}

.section-header p {
  font-size: 18px;
  color: #606266;
}

.features-list {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.feature-item {
  display: flex;
  align-items: flex-start;
  gap: 24px;
  padding: 32px;
  background: #fff;
  border-radius: 16px;
  border: 1px solid #ebeef5;
  transition: all 0.3s;
}

.feature-item:hover {
  border-color: #667eea;
  box-shadow: 0 8px 30px rgba(102, 126, 234, 0.1);
}

.feature-icon-box {
  width: 60px;
  height: 60px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-size: 28px;
  flex-shrink: 0;
}

.feature-content h3 {
  font-size: 20px;
  font-weight: 600;
  color: #1a1a2e;
  margin-bottom: 8px;
}

.feature-content p {
  font-size: 15px;
  color: #606266;
  line-height: 1.7;
}

/* How to Use */
.how-to-use {
  padding: 80px 24px;
  background: #f5f7fa;
}

.steps-timeline {
  max-width: 1000px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  position: relative;
}

.steps-timeline::before {
  content: '';
  position: absolute;
  top: 40px;
  left: 100px;
  right: 100px;
  height: 2px;
  background: linear-gradient(90deg, #667eea, #764ba2);
}

.timeline-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  flex: 1;
  position: relative;
  z-index: 1;
}

.timeline-number {
  width: 80px;
  height: 80px;
  background: #fff;
  border: 4px solid #667eea;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 28px;
  font-weight: 700;
  color: #667eea;
  margin-bottom: 24px;
}

.timeline-content h3 {
  font-size: 20px;
  font-weight: 600;
  color: #1a1a2e;
  margin-bottom: 8px;
}

.timeline-content p {
  font-size: 14px;
  color: #606266;
  max-width: 240px;
  line-height: 1.7;
  margin-bottom: 16px;
}

.step-image {
  font-size: 48px;
}

/* Shortcuts */
.shortcuts-section {
  padding: 80px 24px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.section-header.light h2,
.section-header.light p {
  color: #fff;
}

.shortcuts-grid {
  max-width: 800px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 24px;
}

.shortcut-card {
  background: rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  padding: 32px;
  text-align: center;
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.shortcut-keys {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin-bottom: 16px;
}

.shortcut-keys kbd {
  background: #fff;
  color: #667eea;
  padding: 8px 16px;
  border-radius: 6px;
  font-family: monospace;
  font-size: 16px;
  font-weight: 600;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.shortcut-keys span {
  color: #fff;
  font-size: 14px;
}

.shortcut-desc {
  color: #fff;
  font-size: 15px;
  opacity: 0.9;
}

/* FAQ */
.faq-section {
  padding: 80px 24px;
  max-width: 800px;
  margin: 0 auto;
}

.faq-list :deep(.el-collapse) {
  border: none;
}

.faq-list :deep(.el-collapse-item__header) {
  font-size: 16px;
  font-weight: 500;
  padding: 20px 0;
  border-bottom: 1px solid #ebeef5;
}

.faq-list :deep(.el-collapse-item__content) {
  padding: 16px 0;
}

.faq-answer {
  font-size: 14px;
  color: #606266;
  line-height: 1.8;
}

/* CTA */
.ext-cta {
  padding: 80px 24px;
  text-align: center;
  background: #f5f7fa;
}

.ext-cta h2 {
  font-size: 32px;
  font-weight: 700;
  color: #1a1a2e;
  margin-bottom: 12px;
}

.ext-cta p {
  font-size: 16px;
  color: #606266;
  margin-bottom: 32px;
}

.cta-buttons {
  display: flex;
  justify-content: center;
  gap: 16px;
}

.cta-btn {
  height: 52px;
  padding: 0 32px;
  font-size: 16px;
  display: flex;
  align-items: center;
  gap: 10px;
}

.cta-btn img {
  height: 24px;
}

.cta-btn:not(.secondary) {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border: none;
}

@media (max-width: 1024px) {
  .ext-hero {
    flex-direction: column;
    text-align: center;
  }
  
  .ext-stats {
    justify-content: center;
  }
  
  .browser-mockup {
    width: 100%;
    max-width: 450px;
  }
  
  .steps-timeline {
    flex-direction: column;
    gap: 40px;
  }
  
  .steps-timeline::before {
    display: none;
  }
  
  .shortcuts-grid {
    grid-template-columns: 1fr;
  }
  
  .cta-buttons {
    flex-direction: column;
    align-items: center;
  }
}
</style>
