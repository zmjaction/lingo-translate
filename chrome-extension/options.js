// Lingo 翻译扩展 - 设置页面脚本

// 默认设置
const defaultSettings = {
  defaultTargetLang: 'zh-CN',
  autoTranslate: false,
  showPronunciation: true,
  enableSelection: true,
  translationMode: 'replace',
  shortcut: {
    translate: 'Alt+T',
    bilingual: 'Alt+S',
    selection: 'Alt+C'
  },
  blacklist: [],
  apiEndpoint: 'http://localhost:3001/api'
}

// 当前设置
let currentSettings = { ...defaultSettings }

// 初始化
document.addEventListener('DOMContentLoaded', async () => {
  await loadSettings()
  bindEvents()
  renderBlacklist()
})

// 加载设置
async function loadSettings() {
  const { settings } = await chrome.storage.local.get(['settings'])
  currentSettings = { ...defaultSettings, ...settings }
  
  // 应用设置到 UI
  document.getElementById('defaultTargetLang').value = currentSettings.defaultTargetLang
  document.getElementById('translationMode').value = currentSettings.translationMode
  
  // 开关状态
  document.getElementById('autoTranslate').classList.toggle('active', currentSettings.autoTranslate)
  document.getElementById('showPronunciation').classList.toggle('active', currentSettings.showPronunciation)
  document.getElementById('enableSelection').classList.toggle('active', currentSettings.enableSelection)
  
  // 快捷键
  document.getElementById('shortcutTranslate').textContent = formatShortcut(currentSettings.shortcut.translate)
  document.getElementById('shortcutBilingual').textContent = formatShortcut(currentSettings.shortcut.bilingual)
  document.getElementById('shortcutSelection').textContent = formatShortcut(currentSettings.shortcut.selection)
}

// 绑定事件
function bindEvents() {
  // 开关
  document.getElementById('autoTranslate').addEventListener('click', function() {
    this.classList.toggle('active')
    currentSettings.autoTranslate = this.classList.contains('active')
  })
  
  document.getElementById('showPronunciation').addEventListener('click', function() {
    this.classList.toggle('active')
    currentSettings.showPronunciation = this.classList.contains('active')
  })
  
  document.getElementById('enableSelection').addEventListener('click', function() {
    this.classList.toggle('active')
    currentSettings.enableSelection = this.classList.contains('active')
  })
  
  // 选择框
  document.getElementById('defaultTargetLang').addEventListener('change', function() {
    currentSettings.defaultTargetLang = this.value
  })
  
  document.getElementById('translationMode').addEventListener('change', function() {
    currentSettings.translationMode = this.value
  })
  
  // 保存按钮
  document.getElementById('saveBtn').addEventListener('click', saveSettings)
  
  // 重置按钮
  document.getElementById('resetBtn').addEventListener('click', async () => {
    if (confirm('确定要恢复默认设置吗？')) {
      currentSettings = { ...defaultSettings }
      await chrome.storage.local.set({ settings: currentSettings })
      await loadSettings()
      renderBlacklist()
      showNotification('已恢复默认设置')
    }
  })
  
  // 添加域名
  document.getElementById('addDomain').addEventListener('click', addDomain)
  document.getElementById('newDomain').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addDomain()
  })
}

// 保存设置
async function saveSettings() {
  try {
    await chrome.storage.local.set({ settings: currentSettings })
    
    // 同步到后台脚本
    chrome.runtime.sendMessage({
      action: 'saveSettings',
      settings: currentSettings
    })
    
    showNotification('设置已保存')
  } catch (error) {
    showNotification('保存失败', 'error')
    console.error(error)
  }
}

// 渲染黑名单
function renderBlacklist() {
  const container = document.getElementById('blacklist')
  container.innerHTML = ''
  
  if (currentSettings.blacklist.length === 0) {
    container.innerHTML = '<span style="color: #c0c4cc; font-size: 13px;">暂无黑名单网站</span>'
    return
  }
  
  currentSettings.blacklist.forEach((domain, index) => {
    const tag = document.createElement('div')
    tag.className = 'domain-tag'
    tag.innerHTML = `
      <span>${escapeHtml(domain)}</span>
      <button data-index="${index}">&times;</button>
    `
    tag.querySelector('button').addEventListener('click', () => {
      currentSettings.blacklist.splice(index, 1)
      renderBlacklist()
    })
    container.appendChild(tag)
  })
}

// 添加域名
function addDomain() {
  const input = document.getElementById('newDomain')
  const domain = input.value.trim().toLowerCase()
  
  if (!domain) return
  
  if (currentSettings.blacklist.includes(domain)) {
    showNotification('该域名已在黑名单中', 'error')
    return
  }
  
  currentSettings.blacklist.push(domain)
  input.value = ''
  renderBlacklist()
}

// 显示通知
function showNotification(message, type = 'success') {
  const notification = document.getElementById('notification')
  notification.textContent = message
  notification.style.background = type === 'error' ? '#f56c6c' : '#67c23a'
  notification.classList.add('show')
  
  setTimeout(() => {
    notification.classList.remove('show')
  }, 3000)
}

// 格式化快捷键显示
function formatShortcut(shortcut) {
  return shortcut.replace(/\+/g, ' + ')
}

// HTML 转义
function escapeHtml(text) {
  const div = document.createElement('div')
  div.textContent = text
  return div.innerHTML
}
