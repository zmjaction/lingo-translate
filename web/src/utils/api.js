import axios from 'axios'

const API_BASE = '/api'

// 创建 axios 实例
const api = axios.create({
  baseURL: API_BASE,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json'
  }
})

// 翻译文本
export const translateText = async ({ text, sourceLang, targetLang }) => {
  // 这里模拟翻译，实际项目中调用真实的翻译API
  // const response = await api.post('/translate', { text, sourceLang, targetLang })
  // return response.data
  
  // 模拟翻译结果
  await new Promise(resolve => setTimeout(resolve, 500))
  
  const mockTranslations = {
    'en-zh-CN': {
      text: '未来属于那些相信自己梦想之美的人。',
      pronunciation: 'wèi lái shǔ yú nà xiē xiāng xìn zì jǐ mèng xiǎng zhī měi de rén'
    },
    'zh-CN-en': {
      text: 'The future belongs to those who believe in the beauty of their dreams.',
      pronunciation: '/ðə ˈfjuːtʃər bɪˈlɒŋz tuː ðəʊz huː bɪˈliːv ɪn ðə ˈbjuːti əv ðeər driːmz/'
    },
    'ja-zh-CN': {
      text: '未来は自分の夢の美しさを信じる人々のものです。',
      pronunciation: ''
    }
  }
  
  const key = `${sourceLang === 'auto' ? 'en' : sourceLang}-${targetLang}`
  const result = mockTranslations[key] || mockTranslations['en-zh-CN']
  
  return {
    translatedText: result.text,
    pronunciation: result.pronunciation
  }
}

// 检测语言
export const detectLanguage = async (text) => {
  // const response = await api.post('/detect', { text })
  // return response.data
  
  await new Promise(resolve => setTimeout(resolve, 200))
  return { lang: 'en', confidence: 0.98 }
}

// 获取翻译历史
export const getHistory = async () => {
  const response = await api.get('/history')
  return response.data
}

// 保存翻译历史
export const saveHistory = async (data) => {
  const response = await api.post('/history', data)
  return response.data
}

export default api
