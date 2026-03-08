// Lingo 翻译扩展 - 内容脚本
// 注入到每个网页中，负责实际的翻译操作

(function() {
  'use strict'
  
  // 防止重复注入
  if (window.lingoTranslator) {
    return
  }
  window.lingoTranslator = true
  
  // 状态
  const state = {
    isTranslated: false,
    isBilingual: false,
    originalTexts: new Map(), // 存储原始文本
    translatedTexts: new Map(), // 存储翻译后的文本
    translationQueue: [],
    isProcessing: false
  }
  
  // 配置
  const config = {
    apiEndpoint: 'http://localhost:3001/api',
    batchSize: 50,
    excludeSelectors: [
      'script', 'style', 'code', 'pre', 'textarea', 'input',
      '[translate="no"]', '.notranslate', '.lingo-exclude'
    ]
  }
  
  // 初始化
  init()
  
  function init() {
    // 监听来自后台的消息
    chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
      switch (request.action) {
        case 'translatePage':
          translatePage(request.settings)
          sendResponse({ success: true })
          break
        case 'restorePage':
          restorePage()
          sendResponse({ success: true })
          break
        case 'toggleBilingual':
          toggleBilingual()
          sendResponse({ success: true })
          break
        case 'getState':
          sendResponse({ isTranslated: state.isTranslated, isBilingual: state.isBilingual })
          break
        case 'showTranslationPopup':
          showTranslationPopup(request.data)
          sendResponse({ success: true })
          break
        case 'showError':
          showNotification(request.message, 'error')
          sendResponse({ success: true })
          break
      }
      return true
    })
    
    // 监听选中文本变化
    document.addEventListener('mouseup', handleSelection)
    document.addEventListener('keyup', handleSelection)
  }
  
  // 翻译整个页面
  async function translatePage(settings = {}) {
    if (state.isTranslated) {
      showNotification('页面已翻译', 'info')
      return
    }
    
    showLoading(true)
    
    try {
      // 获取所有需要翻译的文本节点
      const textNodes = collectTextNodes()
      
      if (textNodes.length === 0) {
        showNotification('没有可翻译的内容', 'info')
        return
      }
      
      // 批量翻译
      await batchTranslate(textNodes, settings.defaultTargetLang || 'zh-CN')
      
      state.isTranslated = true
      showNotification('翻译完成', 'success')
      
      // 如果是双语对照模式
      if (settings.translationMode === 'bilingual') {
        toggleBilingual()
      }
    } catch (error) {
      console.error('Translation error:', error)
      showNotification('翻译失败：' + error.message, 'error')
    } finally {
      showLoading(false)
    }
  }
  
  // 收集文本节点
  function collectTextNodes() {
    const walker = document.createTreeWalker(
      document.body,
      NodeFilter.SHOW_TEXT,
      {
        acceptNode: (node) => {
          // 排除空白节点
          if (!node.textContent.trim()) {
            return NodeFilter.FILTER_REJECT
          }
          
          // 排除特殊元素内的文本
          const parent = node.parentElement
          if (!parent) return NodeFilter.FILTER_REJECT
          
          for (const selector of config.excludeSelectors) {
            if (parent.closest(selector)) {
              return NodeFilter.FILTER_REJECT
            }
          }
          
          // 排除已翻译的元素
          if (parent.dataset.lingoTranslated) {
            return NodeFilter.FILTER_REJECT
          }
          
          // 检查文本长度
          if (node.textContent.trim().length < 2) {
            return NodeFilter.FILTER_REJECT
          }
          
          return NodeFilter.FILTER_ACCEPT
        }
      }
    )
    
    const nodes = []
    let node
    while ((node = walker.nextNode())) {
      nodes.push(node)
    }
    
    return nodes
  }
  
  // 批量翻译
  async function batchTranslate(nodes, targetLang) {
    const batches = []
    for (let i = 0; i < nodes.length; i += config.batchSize) {
      batches.push(nodes.slice(i, i + config.batchSize))
    }
    
    for (const batch of batches) {
      const texts = batch.map(node => node.textContent.trim())
      
      try {
        const response = await fetch(`${config.apiEndpoint}/translate/batch`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            texts,
            target: targetLang,
            source: 'auto'
          })
        })
        
        const result = await response.json()
        
        if (result.code === 0 && result.data.translations) {
          batch.forEach((node, index) => {
            const translation = result.data.translations[index]
            if (translation) {
              applyTranslation(node, translation.translatedText)
            }
          })
        }
      } catch (error) {
        console.error('Batch translation error:', error)
      }
      
      // 小延迟，避免请求过快
      await sleep(100)
    }
  }
  
  // 应用翻译
  function applyTranslation(node, translatedText) {
    const parent = node.parentElement
    if (!parent) return
    
    // 存储原始文本
    const nodeId = generateId()
    parent.dataset.lingoId = nodeId
    parent.dataset.lingoTranslated = 'true'
    
    state.originalTexts.set(nodeId, node.textContent)
    state.translatedTexts.set(nodeId, translatedText)
    
    // 替换文本
    node.textContent = translatedText
    
    // 添加样式标记
    parent.classList.add('lingo-translated')
  }
  
  // 还原页面
  function restorePage() {
    if (!state.isTranslated) return
    
    state.originalTexts.forEach((originalText, nodeId) => {
      const element = document.querySelector(`[data-lingo-id="${nodeId}"]`)
      if (element) {
        // 找到文本节点并恢复
        const textNode = Array.from(element.childNodes).find(
          node => node.nodeType === Node.TEXT_NODE
        )
        if (textNode) {
          textNode.textContent = originalText
        }
        
        // 移除标记
        element.removeAttribute('data-lingo-id')
        element.removeAttribute('data-lingo-translated')
        element.classList.remove('lingo-translated', 'lingo-bilingual')
        
        // 移除双语对照的译文
        const translationEl = element.querySelector('.lingo-translation')
        if (translationEl) {
          translationEl.remove()
        }
      }
    })
    
    // 清理状态
    state.originalTexts.clear()
    state.translatedTexts.clear()
    state.isTranslated = false
    state.isBilingual = false
    
    showNotification('已还原原文', 'success')
  }
  
  // 切换双语对照模式
  function toggleBilingual() {
    if (!state.isTranslated) {
      showNotification('请先翻译页面', 'info')
      return
    }
    
    state.isBilingual = !state.isBilingual
    
    state.translatedTexts.forEach((translatedText, nodeId) => {
      const element = document.querySelector(`[data-lingo-id="${nodeId}"]`)
      if (!element) return
      
      if (state.isBilingual) {
        // 添加双语对照
        element.classList.add('lingo-bilingual')
        
        // 检查是否已有译文元素
        if (!element.querySelector('.lingo-translation')) {
          const translationEl = document.createElement('span')
          translationEl.className = 'lingo-translation'
          translationEl.textContent = ` [${translatedText}]`
          element.appendChild(translationEl)
        }
        
        // 恢复原文显示
        const textNode = Array.from(element.childNodes).find(
          node => node.nodeType === Node.TEXT_NODE
        )
        if (textNode) {
          textNode.textContent = state.originalTexts.get(nodeId)
        }
      } else {
        // 关闭双语对照
        element.classList.remove('lingo-bilingual')
        
        const translationEl = element.querySelector('.lingo-translation')
        if (translationEl) {
          translationEl.remove()
        }
        
        // 显示译文
        const textNode = Array.from(element.childNodes).find(
          node => node.nodeType === Node.TEXT_NODE
        )
        if (textNode) {
          textNode.textContent = translatedText
        }
      }
    })
    
    showNotification(state.isBilingual ? '已开启双语对照' : '已关闭双语对照', 'success')
  }
  
  // 显示翻译弹窗（划词翻译）
  function showTranslationPopup(data) {
    // 移除现有的弹窗
    const existing = document.querySelector('.lingo-popup')
    if (existing) existing.remove()
    
    const popup = document.createElement('div')
    popup.className = 'lingo-popup'
    popup.innerHTML = `
      <div class="lingo-popup-header">
        <span class="lingo-popup-title">🌐 Lingo翻译</span>
        <button class="lingo-popup-close">&times;</button>
      </div>
      <div class="lingo-popup-body">
        <div class="lingo-popup-source">${escapeHtml(data.original)}</div>
        <div class="lingo-popup-divider"></div>
        <div class="lingo-popup-target">${escapeHtml(data.translated)}</div>
        ${data.pronunciation ? `<div class="lingo-popup-pronunciation">[${data.pronunciation}]</div>` : ''}
      </div>
      <div class="lingo-popup-footer">
        <button class="lingo-btn lingo-btn-primary" data-action="translate-page">整页翻译</button>
        <button class="lingo-btn" data-action="copy">复制译文</button>
      </div>
    `
    
    // 定位弹窗
    const selection = window.getSelection()
    const range = selection.getRangeAt(0)
    const rect = range.getBoundingClientRect()
    
    popup.style.left = `${rect.left + window.scrollX}px`
    popup.style.top = `${rect.bottom + window.scrollY + 10}px`
    
    // 确保不超出视口
    document.body.appendChild(popup)
    const popupRect = popup.getBoundingClientRect()
    if (popupRect.right > window.innerWidth) {
      popup.style.left = `${window.innerWidth - popupRect.width - 20}px`
    }
    if (popupRect.bottom > window.innerHeight) {
      popup.style.top = `${rect.top + window.scrollY - popupRect.height - 10}px`
    }
    
    // 事件绑定
    popup.querySelector('.lingo-popup-close').addEventListener('click', () => {
      popup.remove()
    })
    
    popup.querySelector('[data-action="copy"]').addEventListener('click', () => {
      navigator.clipboard.writeText(data.translated)
      showNotification('已复制译文', 'success')
    })
    
    popup.querySelector('[data-action="translate-page"]').addEventListener('click', () => {
      translatePage()
      popup.remove()
    })
    
    // 点击外部关闭
    setTimeout(() => {
      document.addEventListener('click', function close(e) {
        if (!popup.contains(e.target)) {
          popup.remove()
          document.removeEventListener('click', close)
        }
      })
    }, 100)
  }
  
  // 处理选中文本
  function handleSelection() {
    // 由快捷键触发，不需要额外处理
  }
  
  // 显示加载状态
  function showLoading(show) {
    let loader = document.querySelector('.lingo-loader')
    
    if (show) {
      if (!loader) {
        loader = document.createElement('div')
        loader.className = 'lingo-loader'
        loader.innerHTML = `
          <div class="lingo-loader-spinner"></div>
          <span>正在翻译...</span>
        `
        document.body.appendChild(loader)
      }
    } else if (loader) {
      loader.remove()
    }
  }
  
  // 显示通知
  function showNotification(message, type = 'info') {
    const notification = document.createElement('div')
    notification.className = `lingo-notification lingo-notification-${type}`
    notification.textContent = message
    document.body.appendChild(notification)
    
    // 动画进入
    requestAnimationFrame(() => {
      notification.classList.add('show')
    })
    
    // 自动消失
    setTimeout(() => {
      notification.classList.remove('show')
      setTimeout(() => notification.remove(), 300)
    }, 3000)
  }
  
  // 工具函数
  function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms))
  }
  
  function generateId() {
    return 'lingo-' + Math.random().toString(36).substr(2, 9)
  }
  
  function escapeHtml(text) {
    const div = document.createElement('div')
    div.textContent = text
    return div.innerHTML
  }
})()
