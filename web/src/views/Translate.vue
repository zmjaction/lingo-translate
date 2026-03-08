<template>
  <div class="translate-page">
    <div class="translate-container">
      <!-- Language Selector -->
      <div class="lang-bar">
        <div class="lang-selectors">
          <el-select v-model="sourceLang" class="lang-select" popper-class="lang-dropdown">
            <el-option
              v-for="lang in languages"
              :key="lang.code"
              :label="lang.name"
              :value="lang.code"
            />
          </el-select>
          <el-button class="swap-btn" circle @click="swapLanguages">
            <el-icon><Switch /></el-icon>
          </el-button>
          <el-select v-model="targetLang" class="lang-select" popper-class="lang-dropdown">
            <el-option
              v-for="lang in languages"
              :key="lang.code"
              :label="lang.name"
              :value="lang.code"
            />
          </el-select>
        </div>
        <div class="translate-modes">
          <el-radio-group v-model="translateMode" size="small">
            <el-radio-button label="text">文本</el-radio-button>
            <el-radio-button label="webpage">网页</el-radio-button>
            <el-radio-button label="document">文档</el-radio-button>
          </el-radio-group>
        </div>
      </div>

      <!-- Translate Area -->
      <div class="translate-area" v-if="translateMode === 'text'">
        <div class="text-boxes">
          <div class="text-box source-box">
            <div class="box-header">
              <span class="box-label">原文</span>
              <div class="box-actions">
                <el-button text size="small" @click="clearText">
                  <el-icon><Delete /></el-icon>
                  清空
                </el-button>
                <el-button text size="small" @click="pasteText">
                  <el-icon><DocumentCopy /></el-icon>
                  粘贴
                </el-button>
              </div>
            </div>
            <textarea
              v-model="sourceText"
              class="text-input"
              placeholder="请输入要翻译的文本..."
              @input="handleInput"
            ></textarea>
            <div class="box-footer">
              <span class="char-count">{{ sourceText.length }} / 5000</span>
              <el-button type="primary" class="translate-btn" :loading="isTranslating" @click="translate">
                <el-icon><Promotion /></el-icon>
                翻译
              </el-button>
            </div>
          </div>

          <div class="text-box target-box">
            <div class="box-header">
              <span class="box-label">译文</span>
              <div class="box-actions" v-if="translatedText">
                <el-button text size="small" @click="copyResult">
                  <el-icon><CopyDocument /></el-icon>
                  复制
                </el-button>
                <el-button text size="small" @click="speak">
                  <el-icon><Microphone /></el-icon>
                  朗读
                </el-button>
              </div>
            </div>
            <div class="text-result" v-if="translatedText">
              <div class="result-text">{{ translatedText }}</div>
              <div class="result-meta" v-if="pronunciation">
                <span class="pronunciation">[{{ pronunciation }}]</span>
              </div>
            </div>
            <div class="empty-result" v-else>
              <div class="empty-icon">
                <el-icon><ChatLineSquare /></el-icon>
              </div>
              <p>译文将显示在这里</p>
            </div>
            <div class="box-footer" v-if="translatedText">
              <div class="result-actions">
                <el-button text size="small">
                  <el-icon><Star /></el-icon>
                  收藏
                </el-button>
                <el-button text size="small">
                  <el-icon><Share /></el-icon>
                  分享
                </el-button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Webpage Translate -->
      <div class="webpage-translate" v-else-if="translateMode === 'webpage'">
        <div class="url-input-box">
          <el-input
            v-model="webpageUrl"
            placeholder="输入网页链接，如 https://example.com"
            size="large"
            class="url-input"
          >
            <template #prefix>
              <el-icon><Link /></el-icon>
            </template>
          </el-input>
          <el-button type="primary" size="large" @click="translateWebpage">
            翻译网页
          </el-button>
        </div>
        <div class="webpage-tips">
          <h4>💡 小贴士</h4>
          <ul>
            <li>安装浏览器插件后，可直接在网页上右键翻译</li>
            <li>支持双语对照模式，原文译文同时显示</li>
            <li>翻译后的链接可分享给好友共同查看</li>
          </ul>
        </div>
      </div>

      <!-- Document Translate -->
      <div class="document-translate" v-else>
        <el-upload
          class="upload-area"
          drag
          action="/api/upload"
          accept=".pdf,.doc,.docx,.ppt,.pptx,.txt"
          :on-success="handleUploadSuccess"
        >
          <el-icon class="upload-icon"><Upload /></el-icon>
          <div class="upload-text">
            <h3>拖拽文件到此处或点击上传</h3>
            <p>支持 PDF、Word、PPT、TXT 格式，单个文件不超过 10MB</p>
          </div>
        </el-upload>
        <div class="doc-features">
          <div class="doc-feature">
            <el-icon><DocumentChecked /></el-icon>
            <span>保留原文格式</span>
          </div>
          <div class="doc-feature">
            <el-icon><Lock /></el-icon>
            <span>安全加密传输</span>
          </div>
          <div class="doc-feature">
            <el-icon><Timer /></el-icon>
            <span>快速翻译处理</span>
          </div>
        </div>
      </div>

      <!-- History -->
      <div class="history-section" v-if="translateMode === 'text' && history.length > 0">
        <h3 class="section-title">翻译历史</h3>
        <div class="history-list">
          <div
            v-for="(item, index) in history"
            :key="index"
            class="history-item"
            @click="loadHistory(item)"
          >
            <div class="history-lang">
              {{ getLangName(item.sourceLang) }} → {{ getLangName(item.targetLang) }}
            </div>
            <div class="history-text">
              <div class="history-source">{{ truncate(item.sourceText, 50) }}</div>
              <div class="history-target">{{ truncate(item.translatedText, 50) }}</div>
            </div>
            <el-button text size="small" class="delete-btn" @click.stop="removeHistory(index)">
              <el-icon><Close /></el-icon>
            </el-button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import { translateText } from '../utils/api'

// 语言列表
const languages = [
  { code: 'auto', name: '自动检测' },
  { code: 'zh-CN', name: '中文（简体）' },
  { code: 'zh-TW', name: '中文（繁体）' },
  { code: 'en', name: '英语' },
  { code: 'ja', name: '日语' },
  { code: 'ko', name: '韩语' },
  { code: 'fr', name: '法语' },
  { code: 'de', name: '德语' },
  { code: 'es', name: '西班牙语' },
  { code: 'ru', name: '俄语' },
  { code: 'it', name: '意大利语' },
  { code: 'pt', name: '葡萄牙语' },
  { code: 'ar', name: '阿拉伯语' },
  { code: 'th', name: '泰语' },
  { code: 'vi', name: '越南语' },
  { code: 'id', name: '印尼语' },
  { code: 'nl', name: '荷兰语' },
  { code: 'pl', name: '波兰语' },
  { code: 'tr', name: '土耳其语' }
]

// 状态
const sourceLang = ref('auto')
const targetLang = ref('zh-CN')
const sourceText = ref('')
const translatedText = ref('')
const pronunciation = ref('')
const isTranslating = ref(false)
const translateMode = ref('text')
const webpageUrl = ref('')
const history = ref([])

let translateTimeout = null

// 监听源文本变化，自动翻译
const handleInput = () => {
  if (translateTimeout) {
    clearTimeout(translateTimeout)
  }
  if (sourceText.value.length > 0 && sourceText.value.length < 100) {
    translateTimeout = setTimeout(() => {
      translate()
    }, 800)
  }
}

// 翻译
const translate = async () => {
  if (!sourceText.value.trim()) {
    ElMessage.warning('请输入要翻译的文本')
    return
  }

  isTranslating.value = true
  try {
    const result = await translateText({
      text: sourceText.value,
      sourceLang: sourceLang.value,
      targetLang: targetLang.value
    })
    
    translatedText.value = result.translatedText
    pronunciation.value = result.pronunciation || ''
    
    // 添加到历史
    addToHistory()
  } catch (error) {
    ElMessage.error('翻译失败，请稍后重试')
    console.error(error)
  } finally {
    isTranslating.value = false
  }
}

// 交换语言
const swapLanguages = () => {
  if (sourceLang.value === 'auto') {
    sourceLang.value = targetLang.value
    targetLang.value = 'en'
  } else {
    const temp = sourceLang.value
    sourceLang.value = targetLang.value
    targetLang.value = temp
  }
  if (sourceText.value && translatedText.value) {
    const tempText = sourceText.value
    sourceText.value = translatedText.value
    translatedText.value = tempText
  }
}

// 清空文本
const clearText = () => {
  sourceText.value = ''
  translatedText.value = ''
  pronunciation.value = ''
}

// 粘贴文本
const pasteText = async () => {
  try {
    const text = await navigator.clipboard.readText()
    sourceText.value = text
  } catch {
    ElMessage.warning('无法访问剪贴板')
  }
}

// 复制结果
const copyResult = () => {
  navigator.clipboard.writeText(translatedText.value)
  ElMessage.success('已复制到剪贴板')
}

// 朗读
const speak = () => {
  const utterance = new SpeechSynthesisUtterance(translatedText.value)
  utterance.lang = targetLang.value
  speechSynthesis.speak(utterance)
}

// 翻译网页
const translateWebpage = () => {
  if (!webpageUrl.value) {
    ElMessage.warning('请输入网页链接')
    return
  }
  window.open(`/api/proxy?url=${encodeURIComponent(webpageUrl.value)}&target=${targetLang.value}`, '_blank')
}

// 上传成功
const handleUploadSuccess = (response) => {
  ElMessage.success('文件上传成功，正在翻译...')
}

// 历史记录
const addToHistory = () => {
  const item = {
    sourceText: sourceText.value,
    translatedText: translatedText.value,
    sourceLang: sourceLang.value,
    targetLang: targetLang.value,
    timestamp: Date.now()
  }
  history.value.unshift(item)
  if (history.value.length > 10) {
    history.value = history.value.slice(0, 10)
  }
  localStorage.setItem('translateHistory', JSON.stringify(history.value))
}

const loadHistory = (item) => {
  sourceText.value = item.sourceText
  translatedText.value = item.translatedText
  sourceLang.value = item.sourceLang
  targetLang.value = item.targetLang
}

const removeHistory = (index) => {
  history.value.splice(index, 1)
  localStorage.setItem('translateHistory', JSON.stringify(history.value))
}

const getLangName = (code) => {
  const lang = languages.find(l => l.code === code)
  return lang ? lang.name : code
}

const truncate = (text, maxLength) => {
  if (text.length <= maxLength) return text
  return text.slice(0, maxLength) + '...'
}

// 加载历史
onMounted(() => {
  const saved = localStorage.getItem('translateHistory')
  if (saved) {
    try {
      history.value = JSON.parse(saved)
    } catch {}
  }
})
</script>

<style scoped>
.translate-page {
  flex: 1;
  background: #f5f7fa;
  padding: 24px;
}

.translate-container {
  max-width: 1200px;
  margin: 0 auto;
}

/* Language Bar */
.lang-bar {
  background: #fff;
  border-radius: 12px;
  padding: 16px 24px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
}

.lang-selectors {
  display: flex;
  align-items: center;
  gap: 16px;
}

.lang-select {
  width: 180px;
}

.swap-btn {
  color: #667eea;
  border-color: #dcdfe6;
}

.swap-btn:hover {
  background: #f0f2ff;
  border-color: #667eea;
}

/* Translate Area */
.text-boxes {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

.text-box {
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
  display: flex;
  flex-direction: column;
  min-height: 400px;
}

.box-header {
  padding: 16px 20px;
  border-bottom: 1px solid #ebeef5;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.box-label {
  font-size: 14px;
  font-weight: 500;
  color: #909399;
}

.box-actions {
  display: flex;
  gap: 8px;
}

.text-input {
  flex: 1;
  padding: 20px;
  border: none;
  outline: none;
  resize: none;
  font-size: 16px;
  line-height: 1.8;
  font-family: inherit;
}

.text-input::placeholder {
  color: #c0c4cc;
}

.box-footer {
  padding: 16px 20px;
  border-top: 1px solid #ebeef5;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.char-count {
  font-size: 13px;
  color: #909399;
}

.translate-btn {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border: none;
  padding: 0 24px;
  height: 40px;
  display: flex;
  align-items: center;
  gap: 6px;
}

/* Target Box */
.text-result {
  flex: 1;
  padding: 20px;
}

.result-text {
  font-size: 16px;
  line-height: 1.8;
  color: #303133;
}

.result-meta {
  margin-top: 12px;
}

.pronunciation {
  font-size: 14px;
  color: #909399;
}

.empty-result {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: #c0c4cc;
}

.empty-icon {
  font-size: 48px;
  margin-bottom: 12px;
}

.empty-result p {
  font-size: 14px;
}

.result-actions {
  display: flex;
  gap: 8px;
}

/* Webpage Translate */
.webpage-translate {
  background: #fff;
  border-radius: 12px;
  padding: 40px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
}

.url-input-box {
  display: flex;
  gap: 12px;
  margin-bottom: 32px;
}

.url-input {
  flex: 1;
}

.url-input :deep(.el-input__wrapper) {
  padding-left: 12px;
}

.webpage-tips {
  background: #f5f7fa;
  border-radius: 8px;
  padding: 24px;
}

.webpage-tips h4 {
  font-size: 16px;
  color: #303133;
  margin-bottom: 12px;
}

.webpage-tips ul {
  list-style: none;
  padding: 0;
}

.webpage-tips li {
  font-size: 14px;
  color: #606266;
  padding: 6px 0;
  padding-left: 20px;
  position: relative;
}

.webpage-tips li::before {
  content: '•';
  position: absolute;
  left: 8px;
  color: #667eea;
}

/* Document Translate */
.document-translate {
  background: #fff;
  border-radius: 12px;
  padding: 40px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
}

.upload-area :deep(.el-upload-dragger) {
  width: 100%;
  height: 200px;
  border: 2px dashed #dcdfe6;
  border-radius: 8px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.upload-area :deep(.el-upload-dragger:hover) {
  border-color: #667eea;
}

.upload-icon {
  font-size: 48px;
  color: #c0c4cc;
  margin-bottom: 16px;
}

.upload-text h3 {
  font-size: 16px;
  color: #303133;
  margin-bottom: 8px;
}

.upload-text p {
  font-size: 13px;
  color: #909399;
}

.doc-features {
  display: flex;
  justify-content: center;
  gap: 48px;
  margin-top: 32px;
}

.doc-feature {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  color: #606266;
}

.doc-feature .el-icon {
  color: #667eea;
}

/* History Section */
.history-section {
  margin-top: 24px;
  background: #fff;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
}

.section-title {
  font-size: 18px;
  font-weight: 600;
  color: #303133;
  margin-bottom: 16px;
}

.history-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.history-item {
  padding: 16px;
  border: 1px solid #ebeef5;
  border-radius: 8px;
  display: flex;
  align-items: flex-start;
  gap: 16px;
  cursor: pointer;
  transition: all 0.3s;
  position: relative;
}

.history-item:hover {
  border-color: #667eea;
  background: #f9faff;
}

.history-lang {
  font-size: 12px;
  color: #667eea;
  background: #f0f2ff;
  padding: 4px 8px;
  border-radius: 4px;
  white-space: nowrap;
}

.history-text {
  flex: 1;
}

.history-source {
  font-size: 14px;
  color: #303133;
  margin-bottom: 4px;
}

.history-target {
  font-size: 13px;
  color: #667eea;
}

.delete-btn {
  opacity: 0;
  transition: opacity 0.3s;
}

.history-item:hover .delete-btn {
  opacity: 1;
}

@media (max-width: 768px) {
  .text-boxes {
    grid-template-columns: 1fr;
  }
  
  .lang-bar {
    flex-direction: column;
    gap: 16px;
  }
  
  .lang-selectors {
    width: 100%;
    justify-content: center;
  }
  
  .url-input-box {
    flex-direction: column;
  }
  
  .doc-features {
    flex-direction: column;
    gap: 16px;
  }
}
</style>
