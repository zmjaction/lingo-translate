<template>
  <footer class="footer">
    <div class="footer-container">
      <div class="footer-top">
        <div class="footer-brand">
          <div class="footer-logo">
            <span class="logo-icon">🌐</span>
            <span class="logo-text">Lingo翻译</span>
          </div>
          <p class="footer-desc">高效、准确、智能的多语言翻译平台，<br>让沟通无国界</p>
          <div class="footer-social">
            <a href="#" class="social-link"><el-icon><Platform /></el-icon></a>
            <a href="#" class="social-link"><el-icon><ChatDotRound /></el-icon></a>
            <a href="#" class="social-link"><el-icon><Message /></el-icon></a>
          </div>
        </div>
        <div class="footer-links">
          <div class="footer-column">
            <h4>产品</h4>
            <a href="#">文本翻译</a>
            <a href="#">网页翻译</a>
            <a href="#">API服务</a>
            <a href="#">企业版</a>
          </div>
          <div class="footer-column">
            <h4>下载</h4>
            <a href="#">Chrome插件</a>
            <a href="#">Edge插件</a>
            <a href="#">Firefox插件</a>
            <a href="#">桌面客户端</a>
          </div>
          <div class="footer-column">
            <h4>支持</h4>
            <a href="#">帮助中心</a>
            <a href="#">开发者文档</a>
            <a href="#">联系我们</a>
            <a href="#">意见反馈</a>
          </div>
          <div class="footer-column">
            <h4>关于</h4>
            <a href="#">关于我们</a>
            <a href="#">加入我们</a>
            <a href="#">隐私政策</a>
            <a href="#">服务条款</a>
          </div>
        </div>
      </div>
      <div class="footer-bottom">
        <p>© 2024 Lingo翻译. All rights reserved. | ICP备XXXXXXXX号</p>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  background: #1a1a2e;
  color: #fff;
  margin-top: auto;
}

.footer-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 60px 24px 30px;
}

.footer-top {
  display: flex;
  justify-content: space-between;
  margin-bottom: 40px;
}

.footer-brand {
  max-width: 280px;
}

.footer-logo {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 16px;
}

.footer-logo .logo-icon {
  font-size: 28px;
}

.footer-logo .logo-text {
  font-size: 20px;
  font-weight: 600;
}

.footer-desc {
  color: #a0a3bd;
  font-size: 14px;
  line-height: 1.8;
  margin-bottom: 20px;
}

.footer-social {
  display: flex;
  gap: 12px;
}

.social-link {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.1);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  text-decoration: none;
  transition: all 0.3s;
}

.social-link:hover {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.footer-links {
  display: flex;
  gap: 60px;
}

.footer-column {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.footer-column h4 {
  font-size: 16px;
  font-weight: 600;
  margin-bottom: 8px;
  color: #fff;
}

.footer-column a {
  color: #a0a3bd;
  text-decoration: none;
  font-size: 14px;
  transition: color 0.3s;
}

.footer-column a:hover {
  color: #fff;
}

.footer-bottom {
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  padding-top: 20px;
  text-align: center;
}

.footer-bottom p {
  color: #a0a3bd;
  font-size: 13px;
}

@media (max-width: 768px) {
  .footer-top {
    flex-direction: column;
    gap: 40px;
  }
  
  .footer-links {
    flex-wrap: wrap;
    gap: 30px;
  }
}
</style>
