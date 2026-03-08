// 简单的图标生成脚本
// 实际项目中应该准备真实的图标文件
// 这里创建一个临时的 SVG 图标，可以通过浏览器转换

const iconSvg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
  <defs>
    <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#667eea"/>
      <stop offset="100%" style="stop-color:#764ba2"/>
    </linearGradient>
  </defs>
  <rect width="128" height="128" rx="24" fill="url(#grad)"/>
  <text x="64" y="88" font-size="72" text-anchor="middle" fill="white">译</text>
</svg>
`

// 使用说明：
// 1. 将上面的 SVG 保存为 icon.svg
// 2. 使用在线工具或 ImageMagick 转换为不同尺寸的 PNG：
//    - icon16.png (16x16)
//    - icon32.png (32x32)
//    - icon48.png (48x48)
//    - icon128.png (128x128)

console.log('Icon SVG template generated.')
console.log('Please convert this SVG to PNG files in sizes: 16, 32, 48, 128')
