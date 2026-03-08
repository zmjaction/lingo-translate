<template>
  <div class="home">
    <!-- Hero Section -->
    <section class="hero">
      <div class="hero-content">
        <h1 class="hero-title">
          <span class="gradient-text">Lingo翻译</span>
          <br>让语言不再成为障碍
        </h1>
        <p class="hero-subtitle">支持 50+ 种语言的即时翻译，网页翻译、划词翻译、双语对照，<br>为您提供最流畅的跨语言阅读体验</p>
        <div class="hero-actions">
          <el-button type="primary" size="large" class="cta-btn" @click="$router.push('/translate')">
            <el-icon><Document /></el-icon>
            开始翻译
          </el-button>
          <el-button type="default" size="large" class="extension-btn" @click="$router.push('/extension')">
            <el-icon><Download /></el-icon>
            安装浏览器插件
          </el-button>
        </div>
        <div class="hero-stats">
          <div class="stat-item">
            <div class="stat-number">50+</div>
            <div class="stat-label">支持语言</div>
          </div>
          <div class="stat-item">
            <div class="stat-number">100M+</div>
            <div class="stat-label">日翻译量</div>
          </div>
          <div class="stat-item">
            <div class="stat-number">99.9%</div>
            <div class="stat-label">服务可用性</div>
          </div>
        </div>
      </div>
      <div class="hero-visual">
        <div class="translation-demo">
          <div class="demo-card source">
            <div class="demo-header">
              <span class="demo-lang">英语</span>
              <el-icon><Microphone /></el-icon>
            </div>
            <div class="demo-text">The future belongs to those who believe in the beauty of their dreams.</div>
          </div>
          <div class="demo-arrow">
            <el-icon><Bottom /></el-icon>
          </div>
          <div class="demo-card target">
            <div class="demo-header">
              <span class="demo-lang">中文</span>
              <el-icon><CopyDocument /></el-icon>
            </div>
            <div class="demo-text">未来属于那些相信自己梦想之美的人。</div>
          </div>
        </div>
      </div>
    </section>

    <!-- Features Section -->
    <section class="features">
      <div class="section-header">
        <h2>为什么选择 Lingo翻译</h2>
        <p>强大的功能，简洁的体验</p>
      </div>
      <div class="features-grid">
        <div class="feature-card">
          <div class="feature-icon">⚡</div>
          <h3>极速翻译</h3>
          <p>采用先进的神经网络翻译引擎，毫秒级响应，实时呈现翻译结果</p>
        </div>
        <div class="feature-card">
          <div class="feature-icon">🎯</div>
          <h3>精准准确</h3>
          <p>深度学习算法持续优化，专业领域术语精准翻译，保持原文语境</p>
        </div>
        <div class="feature-card">
          <div class="feature-icon">🌐</div>
          <h3>网页翻译</h3>
          <p>一键翻译整个网页，双语对照显示，保留原网页格式和排版</p>
        </div>
        <div class="feature-card">
          <div class="feature-icon">🔤</div>
          <h3>划词翻译</h3>
          <p>选中任意文字即可翻译，支持快捷键操作，阅读外文无障碍</p>
        </div>
        <div class="feature-card">
          <div class="feature-icon">📝</div>
          <h3>文档翻译</h3>
          <p>支持 PDF、Word、PPT 等多种格式文档翻译，保留原格式</p>
        </div>
        <div class="feature-card">
          <div class="feature-icon">🔒</div>
          <h3>安全可靠</h3>
          <p>HTTPS 加密传输，敏感内容本地处理，保护您的隐私数据</p>
        </div>
      </div>
    </section>

    <!-- How It Works -->
    <section class="how-it-works">
      <div class="section-header light">
        <h2>三步开启翻译之旅</h2>
        <p>简单快捷，即刻上手</p>
      </div>
      <div class="steps">
        <div class="step">
          <div class="step-number">1</div>
          <h3>安装插件</h3>
          <p>从 Chrome 商店安装 Lingo翻译扩展</p>
        </div>
        <div class="step-arrow">→</div>
        <div class="step">
          <div class="step-number">2</div>
          <h3>浏览网页</h3>
          <p>打开任意外文网站开始阅读</p>
        </div>
        <div class="step-arrow">→</div>
        <div class="step">
          <div class="step-number">3</div>
          <h3>一键翻译</h3>
          <p>点击插件图标或选中文字翻译</p>
        </div>
      </div>
    </section>

    <!-- Extension CTA -->
    <section class="extension-cta">
      <div class="cta-content">
        <h2>立即安装浏览器插件</h2>
        <p>在 Chrome、Edge、Firefox 等主流浏览器上享受便捷的网页翻译体验</p>
        <div class="browser-badges">
          <div class="browser-badge">
            <img src="https://www.google.com/chrome/static/images/chrome-logo.svg" alt="Chrome">
            <span>Chrome</span>
          </div>
          <div class="browser-badge">
            <img src="https://edgedl.me.gvt1.com/edgedl/brand/edge-logo.svg" alt="Edge">
            <span>Edge</span>
          </div>
          <div class="browser-badge">
            <img src="https://www.mozilla.org/media/protocol/img/logos/firefox/browser/logo.eb1324e44442.svg" alt="Firefox">
            <span>Firefox</span>
          </div>
        </div>
        <el-button type="primary" size="large" class="install-btn" @click="$router.push('/extension')">
          立即安装
        </el-button>
      </div>
    </section>
  </div>
</template>

<style scoped>
.home {
  flex: 1;
}

/* Hero Section */
.hero {
  background: linear-gradient(135deg, #f5f7fa 0%, #e4e8ec 100%);
  padding: 80px 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 60px;
  max-width: 1400px;
  margin: 0 auto;
}

.hero-content {
  max-width: 560px;
}

.hero-title {
  font-size: 48px;
  font-weight: 700;
  line-height: 1.3;
  margin-bottom: 24px;
  color: #1a1a2e;
}

.gradient-text {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.hero-subtitle {
  font-size: 18px;
  color: #606266;
  line-height: 1.8;
  margin-bottom: 32px;
}

.hero-actions {
  display: flex;
  gap: 16px;
  margin-bottom: 48px;
}

.cta-btn {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border: none;
  padding: 0 32px;
  height: 48px;
  font-size: 16px;
  display: flex;
  align-items: center;
  gap: 8px;
}

.extension-btn {
  padding: 0 32px;
  height: 48px;
  font-size: 16px;
  display: flex;
  align-items: center;
  gap: 8px;
}

.hero-stats {
  display: flex;
  gap: 48px;
}

.stat-item {
  text-align: center;
}

.stat-number {
  font-size: 28px;
  font-weight: 700;
  color: #667eea;
  line-height: 1;
}

.stat-label {
  font-size: 14px;
  color: #909399;
  margin-top: 8px;
}

/* Translation Demo */
.hero-visual {
  flex-shrink: 0;
}

.translation-demo {
  width: 400px;
}

.demo-card {
  background: #fff;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
}

.demo-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
  color: #909399;
  font-size: 14px;
}

.demo-lang {
  font-weight: 500;
}

.demo-text {
  font-size: 15px;
  line-height: 1.6;
  color: #303133;
}

.demo-arrow {
  text-align: center;
  padding: 16px 0;
  color: #667eea;
  font-size: 24px;
}

.target .demo-text {
  color: #667eea;
}

/* Features Section */
.features {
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

.features-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}

.feature-card {
  background: #fff;
  border-radius: 16px;
  padding: 32px;
  text-align: center;
  transition: all 0.3s;
  border: 1px solid #ebeef5;
}

.feature-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 40px rgba(102, 126, 234, 0.15);
  border-color: #667eea;
}

.feature-icon {
  font-size: 48px;
  margin-bottom: 20px;
}

.feature-card h3 {
  font-size: 20px;
  font-weight: 600;
  color: #1a1a2e;
  margin-bottom: 12px;
}

.feature-card p {
  font-size: 14px;
  color: #606266;
  line-height: 1.7;
}

/* How It Works */
.how-it-works {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 80px 24px;
}

.section-header.light h2,
.section-header.light p {
  color: #fff;
}

.steps {
  max-width: 1000px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 40px;
}

.step {
  text-align: center;
  color: #fff;
  flex: 1;
}

.step-number {
  width: 60px;
  height: 60px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  font-weight: 700;
  margin: 0 auto 20px;
  border: 2px solid rgba(255, 255, 255, 0.4);
}

.step h3 {
  font-size: 20px;
  font-weight: 600;
  margin-bottom: 8px;
}

.step p {
  font-size: 14px;
  opacity: 0.9;
}

.step-arrow {
  color: #fff;
  font-size: 32px;
  opacity: 0.6;
  font-weight: 300;
}

/* Extension CTA */
.extension-cta {
  padding: 80px 24px;
  background: #f5f7fa;
}

.cta-content {
  max-width: 800px;
  margin: 0 auto;
  text-align: center;
}

.cta-content h2 {
  font-size: 36px;
  font-weight: 700;
  color: #1a1a2e;
  margin-bottom: 16px;
}

.cta-content p {
  font-size: 18px;
  color: #606266;
  margin-bottom: 40px;
}

.browser-badges {
  display: flex;
  justify-content: center;
  gap: 24px;
  margin-bottom: 40px;
}

.browser-badge {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 20px;
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.browser-badge img {
  width: 24px;
  height: 24px;
}

.browser-badge span {
  font-size: 14px;
  font-weight: 500;
  color: #303133;
}

.install-btn {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border: none;
  padding: 0 48px;
  height: 52px;
  font-size: 16px;
}

@media (max-width: 1024px) {
  .hero {
    flex-direction: column;
    text-align: center;
  }
  
  .hero-actions {
    justify-content: center;
  }
  
  .hero-stats {
    justify-content: center;
  }
  
  .translation-demo {
    width: 100%;
    max-width: 400px;
  }
  
  .features-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .hero-title {
    font-size: 32px;
  }
  
  .features-grid {
    grid-template-columns: 1fr;
  }
  
  .steps {
    flex-direction: column;
    gap: 30px;
  }
  
  .step-arrow {
    transform: rotate(90deg);
  }
  
  .browser-badges {
    flex-wrap: wrap;
  }
}
</style>
