import { Router } from 'express'
import * as cheerio from 'cheerio'
import { translateText } from '../utils/translation.js'

const router = Router()

// 获取插件配置
router.get('/config', (req, res) => {
  res.json({
    code: 0,
    data: {
      version: '1.0.0',
      apiEndpoint: '/api/translate',
      features: {
        textTranslation: true,
        webpageTranslation: true,
        bilingualMode: true,
        pdfTranslation: true,
        videoSubtitle: true
      },
      settings: {
        defaultTargetLang: 'zh-CN',
        autoTranslate: false,
        showPronunciation: true,
        translationMode: 'replace' // replace, bilingual, popup
      }
    }
  })
})

// 网页翻译 API
router.post('/webpage', async (req, res) => {
  try {
    const { url, target = 'zh-CN', mode = 'replace' } = req.body

    if (!url) {
      return res.status(400).json({
        code: 400,
        message: 'Missing required field: url'
      })
    }

    // 获取网页内容
    const response = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
      }
    })
    
    const html = await response.text()
    const $ = cheerio.load(html)

    // 提取需要翻译的文本节点
    const textNodes = []
    const selectors = 'p, h1, h2, h3, h4, h5, h6, span, a, li, td, th, div'
    
    $(selectors).each((i, elem) => {
      const $elem = $(elem)
      const text = $elem.text().trim()
      
      // 过滤掉太短或太长的文本
      if (text.length > 2 && text.length < 500 && !$elem.children().length) {
        textNodes.push({
          selector: getElementPath($, elem),
          text,
          index: i
        })
      }
    })

    // 批量翻译（这里简化处理，实际应分批处理）
    const batchSize = 50
    const translations = []
    
    for (let i = 0; i < textNodes.length; i += batchSize) {
      const batch = textNodes.slice(i, i + batchSize)
      const textsToTranslate = batch.map(n => n.text)
      
      // 调用翻译
      const translated = await Promise.all(
        textsToTranslate.map(text => translateText(text, 'auto', target))
      )
      
      batch.forEach((node, idx) => {
        translations.push({
          selector: node.selector,
          original: node.text,
          translated: translated[idx].text,
          index: node.index
        })
      })
    }

    res.json({
      code: 0,
      message: 'success',
      data: {
        url,
        target,
        mode,
        translations,
        stats: {
          total: textNodes.length,
          translated: translations.length
        }
      }
    })
  } catch (error) {
    console.error('Webpage translation error:', error)
    res.status(500).json({
      code: 500,
      message: 'Webpage translation failed',
      error: error.message
    })
  }
})

// 划词翻译
router.post('/selection', async (req, res) => {
  try {
    const { text, target = 'zh-CN', context = '' } = req.body

    if (!text) {
      return res.status(400).json({
        code: 400,
        message: 'Missing required field: text'
      })
    }

    const result = await translateText(text, 'auto', target)

    // 如果有上下文，尝试翻译更多相关文本
    let relatedTranslations = []
    if (context) {
      // 提取上下文中的句子进行翻译
      const sentences = context.match(/[^.!?。！？]+[.!?。！？]+/g) || []
      const relevantSentences = sentences.filter(s => 
        s.toLowerCase().includes(text.toLowerCase().substring(0, 10))
      ).slice(0, 3)
      
      if (relevantSentences.length > 0) {
        relatedTranslations = await Promise.all(
          relevantSentences.map(s => translateText(s.trim(), 'auto', target))
        )
      }
    }

    res.json({
      code: 0,
      message: 'success',
      data: {
        original: text,
        translated: result.text,
        pronunciation: result.pronunciation,
        target,
        related: relatedTranslations.map(r => r.text),
        alternatives: result.alternatives || []
      }
    })
  } catch (error) {
    console.error('Selection translation error:', error)
    res.status(500).json({
      code: 500,
      message: 'Translation failed',
      error: error.message
    })
  }
})

// 保存用户设置
router.post('/settings', (req, res) => {
  const { settings } = req.body
  
  // 这里应该保存到数据库，现在只是返回成功
  res.json({
    code: 0,
    message: 'Settings saved',
    data: { settings }
  })
})

// 获取用户设置
router.get('/settings', (req, res) => {
  res.json({
    code: 0,
    data: {
      defaultTargetLang: 'zh-CN',
      autoTranslate: false,
      showPronunciation: true,
      translationMode: 'replace',
      shortcut: {
        translate: 'Alt+T',
        toggleBilingual: 'Alt+S',
        copyTranslation: 'Alt+C'
      },
      blacklist: [],
      whitelist: []
    }
  })
})

// 获取翻译历史
router.get('/history', (req, res) => {
  // 这里应该从数据库获取，现在返回示例数据
  res.json({
    code: 0,
    data: {
      history: []
    }
  })
})

// 获取元素路径的辅助函数
function getElementPath($, elem) {
  const path = []
  
  while (elem && elem.name !== 'html') {
    let selector = elem.name
    if (elem.attribs?.id) {
      selector += `#${elem.attribs.id}`
    } else if (elem.attribs?.class) {
      selector += `.${elem.attribs.class.split(' ')[0]}`
    }
    path.unshift(selector)
    elem = elem.parent
  }
  
  return path.join(' > ')
}

export default router
