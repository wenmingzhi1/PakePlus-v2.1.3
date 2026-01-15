window.addEventListener("DOMContentLoaded",()=>{const t=document.createElement("script");t.src="https://www.googletagmanager.com/gtag/js?id=G-W5GKHM0893",t.async=!0,document.head.appendChild(t);const n=document.createElement("script");n.textContent="window.dataLayer = window.dataLayer || [];function gtag(){dataLayer.push(arguments);}gtag('js', new Date());gtag('config', 'G-W5GKHM0893');",document.body.appendChild(n)});// very important, if you don't know what it is, don't touch it
// 非常重要，不懂代码不要动，这里可以解决80%的问题，也可以生产1000+的bug
const hookClick = (e) => {
    const origin = e.target.closest('a')
    const isBaseTargetBlank = document.querySelector(
        'head base[target="_blank"]'
    )
    console.log('origin', origin, isBaseTargetBlank)
    // ========== 新增：判断是否为下载链接，是则放行不拦截 ==========
    const isDownloadUrl = origin && origin.href && (origin.href.includes('.mp3') || origin.href.includes('.flac') || origin.href.includes('.jpg') || origin.href.includes('.lrc'));
    if (
        (origin && origin.href && origin.target === '_blank') ||
        (origin && origin.href && isBaseTargetBlank)
    ) {
        // 如果是下载链接，放行原生行为；否则继续拦截
        if(isDownloadUrl) {
            console.log('放行下载链接', origin.href)
            return; 
        }
        e.preventDefault()
        console.log('handle origin', origin)
        location.href = origin.href
    } else {
        console.log('not handle origin', origin)
    }
}

// ========== 重写window.open，新增判断：是下载链接则用原生方法，否则继续拦截 ==========
window.open = function (url, target, features) {
    console.log('open', url, target, features)
    // 匹配：mp3/flac(歌曲)、jpg/png(封面)、lrc(歌词) 所有下载格式
    const isDownloadUrl = url && (url.includes('.mp3') || url.includes('.flac') || url.includes('.jpg') || url.includes('.png') || url.includes('.lrc'));
    if(isDownloadUrl) {
        // 放行下载：调用浏览器原生的window.open，触发下载弹窗
        return window.originalOpen(url, target, features);
    } else {
        // 非下载链接：继续原有逻辑，强制当前页跳转
        location.href = url
    }
}
// 先备份原生的window.open方法，供下载时调用
window.originalOpen = window.open;

document.addEventListener('click', hookClick, { capture: true })