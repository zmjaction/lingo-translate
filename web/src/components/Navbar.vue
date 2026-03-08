<template>
  <nav class="navbar">
    <div class="nav-container">
      <div class="nav-left">
        <router-link to="/" class="logo">
          <span class="logo-icon">🌐</span>
          <span class="logo-text">Lingo翻译</span>
        </router-link>
        <div class="nav-links">
          <router-link to="/translate" class="nav-link" :class="{ active: $route.path === '/translate' }">
            文本翻译
          </router-link>
          <router-link to="/extension" class="nav-link" :class="{ active: $route.path === '/extension' }">
            浏览器插件
          </router-link>
          <router-link to="/docs" class="nav-link" :class="{ active: $route.path === '/docs' }">
            开发者文档
          </router-link>
        </div>
      </div>
      <div class="nav-right">
        <el-button type="primary" class="login-btn" text>登录</el-button>
        <el-button type="primary" class="register-btn">注册</el-button>
      </div>
    </div>
  </nav>
</template>

<style scoped>
.navbar {
  background: #fff;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  position: sticky;
  top: 0;
  z-index: 100;
}

.nav-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 24px;
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.nav-left {
  display: flex;
  align-items: center;
  gap: 48px;
}

.logo {
  display: flex;
  align-items: center;
  gap: 8px;
  text-decoration: none;
  color: #303133;
}

.logo-icon {
  font-size: 28px;
}

.logo-text {
  font-size: 20px;
  font-weight: 600;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.nav-links {
  display: flex;
  gap: 32px;
}

.nav-link {
  text-decoration: none;
  color: #606266;
  font-size: 15px;
  font-weight: 500;
  padding: 8px 0;
  position: relative;
  transition: color 0.3s;
}

.nav-link:hover,
.nav-link.active {
  color: #667eea;
}

.nav-link.active::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 2px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 2px;
}

.nav-right {
  display: flex;
  gap: 12px;
}

.login-btn {
  color: #606266;
}

.register-btn {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border: none;
}
</style>
