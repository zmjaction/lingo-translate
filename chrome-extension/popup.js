// Lingo 翻译扩展 - 弹出窗口脚本

document.addEventListener('DOMContentLoaded', async () => {
  // 获取当前标签页
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true })
  
  // 获取设置
  const { settings = {} } = await chrome.storage.local.get(['settings'])
  
  // 初始化 UI
  initializeUI(settings)
  
  // 绑定事件
  bindEvents(tab)
  
  // 获取页面翻译状态
  updatePageState(tab)
})

function initializeUI(settings) {
  // 设置语言选择
  document.getElementById('sourceLang').value = settings.defaultSourceLang || 'auto'
  document.getElementById('targetLang').value = settings.defaultTargetLang || 'zh-CN'
  
  // 设置开关状态
  const autoTranslateToggle = document.getElementById('autoTranslateToggle')
  autoTranslateToggle.classList.toggle('active', settings.autoTranslate)
  
  const pronunciationToggle = document.getElementById('pronunciationToggle')
  pronunciationToggle.classList.toggle('active', settings.showPronunciation !== false)
  
  // 设置翻译模式
  const modeOptions = document.querySelectorAll('.mode-option')
  modeOptions.forEach(option => {
    option.classList.toggle('active', option.dataset.mode === (settings.translationMode || 'replace'))
  })
}

function bindEvents(tab) {
  // 翻译页面按钮
  document.getElementById('translatePageBtn').addEventListener('click', async () => {
    const btn = document.getElementById('translatePageBtn')
    btn.classList.add('active')
    
    try {
      await chrome.tabs.sendMessage(tab.id, { action: 'translatePage' })
      window.close()
    } catch (error) {
      // 内容脚本可能未加载，先注入
      await chrome.scripting.executeScript({
        target: { tabId: tab.id },
        files: ['content.js']
      })
      await chrome.scripting.insertCSS({
        target: { tabId: tab.id },
        files: ['content.css']
      })
      
      setTimeout(async () => {
        await chrome.tabs.sendMessage(tab.id, { action: 'translatePage' })
        window.close()
      }, 100)
    }
  })
  
  // 双语对照按钮
  document.getElementById('bilingualBtn').addEventListener('click', async () => {
    const btn = document.getElementById('bilingualBtn')
    btn.classList.add('active')
    
    try {
      await chrome.tabs.sendMessage(tab.id, { action: 'toggleBilingual' })
      window.close()
    } catch (error) {
      console.error('Toggle bilingual error:', error)
    }
  })
  
  // 语言交换
  document.getElementById('swapLang').addEventListener('click', () => {
    const sourceLang = document.getElementById('sourceLang')
    const targetLang = document.getElementById('targetLang')
    
    const temp = sourceLang.value
    sourceLang.value = targetLang.value
    targetLang.value = temp === 'auto' ? 'en' : temp
    
    saveSettings()
  })
  
  // 语言选择变化
  document.getElementById('sourceLang').addEventListener('change', saveSettings)
  document.getElementById('targetLang').addEventListener('change', saveSettings)
  
  // 自动翻译开关
  document.getElementById('autoTranslateToggle').addEventListener('click', function() {
    this.classList.toggle('active')
    saveSettings()
  })
  
  // 发音开关
  document.getElementById('pronunciationToggle').addEventListener('click', function() {
    this.classList.toggle('active')
    saveSettings()
  })
  
  // 翻译模式选择
  document.querySelectorAll('.mode-option').forEach(option => {
    option.addEventListener('click', function() {
      document.querySelectorAll('.mode-option').forEach(o => o.classList.remove('active'))
      this.classList.add('active')
      saveSettings()
    })
  })
  
  // 更多设置链接
  document.getElementById('optionsLink').addEventListener('click', (e) => {
    e.preventDefault()
    chrome.runtime.openOptionsPage?.() || chrome.tabs.create({
      url: chrome.runtime.getURL('options.html')
    })
    window.close()
  })
}

async function saveSettings() {
  const { settings = {} } = await chrome.storage.local.get(['settings'])
  
  const newSettings = {
    ...settings,
    defaultSourceLang: document.getElementById('sourceLang').value,
    defaultTargetLang: document.getElementById('targetLang').value,
    autoTranslate: document.getElementById('autoTranslateToggle').classList.contains('active'),
    showPronunciation: document.getElementById('pronunciationToggle').classList.contains('active'),
    translationMode: document.querySelector('.mode-option.active')?.dataset.mode || 'replace'
  }
  
  await chrome.storage.local.set({ settings: newSettings })
}

async function updatePageState(tab) {
  try {
    const response = await chrome.tabs.sendMessage(tab.id, { action: 'getState' })
    
    if (response?.isTranslated) {
      document.getElementById('translatePageBtn').classList.add('active')
    }
    
    if (response?.isBilingual) {
      document.getElementById('bilingualBtn').classList.add('active')
    }
  } catch (error) {
    // 内容脚本未加载
  }
}
