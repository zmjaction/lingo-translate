import { Router } from 'express'
import { translateText, detectLanguage } from '../utils/translation.js'

const router = Router()

// 文本翻译
router.post('/', async (req, res) => {
  try {
    const { text, source = 'auto', target, format = 'text' } = req.body

    if (!text) {
      return res.status(400).json({
        code: 400,
        message: 'Missing required field: text'
      })
    }

    if (!target) {
      return res.status(400).json({
        code: 400,
        message: 'Missing required field: target'
      })
    }

    if (text.length > 5000) {
      return res.status(400).json({
        code: 400,
        message: 'Text too long (max 5000 characters)'
      })
    }

    // 调用翻译服务
    const result = await translateText(text, source, target)

    res.json({
      code: 0,
      message: 'success',
      data: {
        translatedText: result.text,
        pronunciation: result.pronunciation,
        source: result.detectedSource || source,
        target,
        confidence: result.confidence || 0.95
      }
    })
  } catch (error) {
    console.error('Translation error:', error)
    res.status(500).json({
      code: 500,
      message: 'Translation failed',
      error: error.message
    })
  }
})

// 语言检测
router.post('/detect', async (req, res) => {
  try {
    const { text } = req.body

    if (!text) {
      return res.status(400).json({
        code: 400,
        message: 'Missing required field: text'
      })
    }

    const result = await detectLanguage(text)

    res.json({
      code: 0,
      message: 'success',
      data: {
        language: result.lang,
        confidence: result.confidence,
        alternatives: result.alternatives || []
      }
    })
  } catch (error) {
    console.error('Detection error:', error)
    res.status(500).json({
      code: 500,
      message: 'Language detection failed',
      error: error.message
    })
  }
})

// 批量翻译
router.post('/batch', async (req, res) => {
  try {
    const { texts, source = 'auto', target } = req.body

    if (!Array.isArray(texts) || texts.length === 0) {
      return res.status(400).json({
        code: 400,
        message: 'Missing or invalid field: texts'
      })
    }

    if (texts.length > 100) {
      return res.status(400).json({
        code: 400,
        message: 'Too many texts (max 100)'
      })
    }

    const results = await Promise.all(
      texts.map(text => translateText(text, source, target))
    )

    res.json({
      code: 0,
      message: 'success',
      data: {
        translations: results.map(r => ({
          translatedText: r.text,
          pronunciation: r.pronunciation
        })),
        source: results[0]?.detectedSource || source,
        target
      }
    })
  } catch (error) {
    console.error('Batch translation error:', error)
    res.status(500).json({
      code: 500,
      message: 'Batch translation failed',
      error: error.message
    })
  }
})

// 获取支持的语言列表
router.get('/languages', (req, res) => {
  const languages = [
    { code: 'auto', name: 'Auto Detect', nameZh: '自动检测' },
    { code: 'zh-CN', name: 'Chinese (Simplified)', nameZh: '中文（简体）' },
    { code: 'zh-TW', name: 'Chinese (Traditional)', nameZh: '中文（繁体）' },
    { code: 'en', name: 'English', nameZh: '英语' },
    { code: 'ja', name: 'Japanese', nameZh: '日语' },
    { code: 'ko', name: 'Korean', nameZh: '韩语' },
    { code: 'fr', name: 'French', nameZh: '法语' },
    { code: 'de', name: 'German', nameZh: '德语' },
    { code: 'es', name: 'Spanish', nameZh: '西班牙语' },
    { code: 'ru', name: 'Russian', nameZh: '俄语' },
    { code: 'it', name: 'Italian', nameZh: '意大利语' },
    { code: 'pt', name: 'Portuguese', nameZh: '葡萄牙语' },
    { code: 'ar', name: 'Arabic', nameZh: '阿拉伯语' },
    { code: 'th', name: 'Thai', nameZh: '泰语' },
    { code: 'vi', name: 'Vietnamese', nameZh: '越南语' },
    { code: 'id', name: 'Indonesian', nameZh: '印尼语' },
    { code: 'nl', name: 'Dutch', nameZh: '荷兰语' },
    { code: 'pl', name: 'Polish', nameZh: '波兰语' },
    { code: 'tr', name: 'Turkish', nameZh: '土耳其语' }
  ]

  res.json({
    code: 0,
    message: 'success',
    data: { languages }
  })
})

export default router
