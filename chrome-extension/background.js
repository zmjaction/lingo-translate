// Lingo 翻译扩展 - 后台服务

const API_BASE = 'http://localhost:3001/api'

// 初始化
chrome.runtime.onInstalled.addListener((details) => {
  console.log('Lingo 翻译扩展已安装')
  
  // 创建右键菜单
  createContextMenus()
  
  // 初始化设置
  chrome.storage.local.get(['settings'], (result) => {
    if (!result.settings) {
      const defaultSettings = {
        defaultTargetLang: 'zh-CN',
        autoTranslate: false,
        showPronunciation: true,
        translationMode: 'replace', // replace, bilingual, popup
        shortcut: {
          translate: 'Alt+T',
          toggleBilingual: 'Alt+S'
        },
        blacklist: [],
        whitelist: [],
        apiEndpoint: API_BASE
      }
      chrome.storage.local.set({ settings: defaultSettings })
    }
  })
})

// 创建右键菜单
function createContextMenus() {
  // 移除现有菜单
  chrome.contextMenus.removeAll(() => {
    // 创建父菜单
    chrome.contextMenus.create({
      id: 'lingo-translate',
      title: 'Lingo翻译',
      contexts: ['all']
    })
    
    // 划词翻译
    chrome.contextMenus.create({
      id: 'translate-selection',
      parentId: 'lingo-translate',
      title: '翻译选中文本',
      contexts: ['selection']
    })
    
    // 整页翻译
    chrome.contextMenus.create({
      id: 'translate-page',
      parentId: 'lingo-translate',
      title: '翻译整个页面',
      contexts: ['page']
    })
    
    // 双语对照
    chrome.contextMenus.create({
      id: 'toggle-bilingual',
      parentId: 'lingo-translate',
      title: '切换双语对照',
      contexts: ['page']
    })
    
    // 分隔线
    chrome.contextMenus.create({
      id: 'separator',
      parentId: 'lingo-translate',
      type: 'separator',
      contexts: ['all']
    })
    
    // 设置
    chrome.contextMenus.create({
      id: 'open-settings',
      parentId: 'lingo-translate',
      title: '设置...',
      contexts: ['all']
    })
  })
}

// 处理右键菜单点击
chrome.contextMenus.onClicked.addListener((info, tab) => {
  switch (info.menuItemId) {
    case 'translate-selection':
      translateSelection(info.selectionText, tab)
      break
    case 'translate-page':
      translatePage(tab)
      break
    case 'toggle-bilingual':
      toggleBilingual(tab)
      break
    case 'open-settings':
      openSettings()
      break
  }
})

// 处理快捷键
chrome.commands.onCommand.addListener((command, tab) => {
  switch (command) {
    case 'translate-page':
      translatePage(tab)
      break
    case 'toggle-bilingual':
      toggleBilingual(tab)
      break
    case 'translate-selection':
      getSelectedText(tab).then(text => {
        if (text) translateSelection(text, tab)
      })
      break
  }
})

// 处理扩展图标点击
chrome.action.onClicked.addListener((tab) => {
  // 获取当前标签页的翻译状态
  chrome.tabs.sendMessage(tab.id, { action: 'getState' }, (response) => {
    if (chrome.runtime.lastError) {
      // 内容脚本未加载，注入并翻译
      injectContentScript(tab).then(() => {
        setTimeout(() => translatePage(tab), 100)
      })
    } else if (response && response.isTranslated) {
      // 已翻译，还原
      restorePage(tab)
    } else {
      // 未翻译，翻译
      translatePage(tab)
    }
  })
})

// 处理来自内容脚本和弹窗的消息
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  switch (request.action) {
    case 'translateText':
      translateTextAPI(request.text, request.target)
        .then(result => sendResponse({ success: true, data: result }))
        .catch(error => sendResponse({ success: false, error: error.message }))
      return true // 异步响应
      
    case 'translatePage':
      translatePage(sender.tab)
      sendResponse({ success: true })
      break
      
    case 'restorePage':
      restorePage(sender.tab)
      sendResponse({ success: true })
      break
      
    case 'getSettings':
      chrome.storage.local.get(['settings'], (result) => {
        sendResponse({ settings: result.settings })
      })
      return true
      
    case 'saveSettings':
      chrome.storage.local.set({ settings: request.settings }, () => {
        sendResponse({ success: true })
      })
      return true
      
    case 'addToHistory':
      addToHistory(request.data)
      sendResponse({ success: true })
      break
      
    case 'getHistory':
      chrome.storage.local.get(['history'], (result) => {
        sendResponse({ history: result.history || [] })
      })
      return true
  }
})

// 翻译选中文本
async function translateSelection(text, tab) {
  try {
    const settings = await getSettings()
    const result = await translateTextAPI(text, settings.defaultTargetLang)
    
    // 发送翻译结果到内容脚本显示
    chrome.tabs.sendMessage(tab.id, {
      action: 'showTranslationPopup',
      data: {
        original: text,
        translated: result.translatedText,
        pronunciation: result.pronunciation,
        target: settings.defaultTargetLang
      }
    })
    
    // 添加到历史
    addToHistory({
      sourceText: text,
      translatedText: result.translatedText,
      sourceLang: result.source,
      targetLang: settings.defaultTargetLang,
      timestamp: Date.now()
    })
  } catch (error) {
    console.error('Translation error:', error)
    chrome.tabs.sendMessage(tab.id, {
      action: 'showError',
      message: '翻译失败，请稍后重试'
    })
  }
}

// 翻译整个页面
async function translatePage(tab) {
  try {
    const settings = await getSettings()
    
    // 检查是否在黑名单中
    const url = new URL(tab.url)
    if (settings.blacklist.some(site => url.hostname.includes(site))) {
      return
    }
    
    // 注入内容脚本
    await injectContentScript(tab)
    
    // 发送翻译命令
    chrome.tabs.sendMessage(tab.id, {
      action: 'translatePage',
      settings: settings
    })
    
    // 更新图标状态
    chrome.action.setBadgeText({ text: '译', tabId: tab.id })
    chrome.action.setBadgeBackgroundColor({ color: '#667eea' })
  } catch (error) {
    console.error('Translate page error:', error)
  }
}

// 还原页面
function restorePage(tab) {
  chrome.tabs.sendMessage(tab.id, { action: 'restorePage' })
  chrome.action.setBadgeText({ text: '', tabId: tab.id })
}

// 切换双语对照模式
function toggleBilingual(tab) {
  chrome.tabs.sendMessage(tab.id, { action: 'toggleBilingual' })
}

// 获取选中的文本
async function getSelectedText(tab) {
  try {
    const [{ result }] = await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: () => window.getSelection().toString()
    })
    return result
  } catch (error) {
    return null
  }
}

// 注入内容脚本
async function injectContentScript(tab) {
  try {
    await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      files: ['content.js']
    })
    await chrome.scripting.insertCSS({
      target: { tabId: tab.id },
      files: ['content.css']
    })
  } catch (error) {
    // 可能已注入，忽略错误
  }
}

// 调用翻译 API
async function translateTextAPI(text, target) {
  const settings = await getSettings()
  const apiEndpoint = settings.apiEndpoint || API_BASE
  
  const response = await fetch(`${apiEndpoint}/extension/selection`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text, target })
  })
  
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`)
  }
  
  const data = await response.json()
  if (data.code !== 0) {
    throw new Error(data.message)
  }
  
  return data.data
}

// 获取设置
function getSettings() {
  return new Promise((resolve) => {
    chrome.storage.local.get(['settings'], (result) => {
      resolve(result.settings || {})
    })
  })
}

// 添加到历史
function addToHistory(item) {
  chrome.storage.local.get(['history'], (result) => {
    const history = result.history || []
    history.unshift(item)
    // 限制历史记录数量
    if (history.length > 100) {
      history.pop()
    }
    chrome.storage.local.set({ history })
  })
}

// 打开设置页面
function openSettings() {
  chrome.runtime.openOptionsPage?.() || chrome.tabs.create({
    url: chrome.runtime.getURL('options.html')
  })
}

// 标签页更新时检查是否需要自动翻译
chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (changeInfo.status === 'complete' && tab.url) {
    chrome.storage.local.get(['settings'], (result) => {
      const settings = result.settings || {}
      if (settings.autoTranslate) {
        const url = new URL(tab.url)
        const isBlacklisted = settings.blacklist.some(site => 
          url.hostname.includes(site)
        )
        if (!isBlacklisted) {
          // 延迟执行，等待页面完全加载
          setTimeout(() => translatePage(tab), 1500)
        }
      }
    })
  }
})
