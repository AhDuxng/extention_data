let isRunning = false;
let isPaused = false;
let currentSite = null;
let bingInterval = null;
let scrollInterval = null;
let reloadCheckInterval = null;
let lastUrlCount = 0;
let noNewUrlsCount = 0;

// Chèn inject.js vào page context
function injectScript() {
    const script = document.createElement('script');
    script.src = chrome.runtime.getURL('inject.js');
    script.onload = function () {
        this.remove();
    };
    (document.head || document.documentElement).appendChild(script);
}

function detectSite() {
    const url = window.location.href;
    if (url.includes('google.com')) {
        currentSite = 'google';
    } else if (url.includes('bing.com')) {
        currentSite = 'bing';
    }
}

// Lắng nghe postMessage từ inject.js
window.addEventListener('message', function (event) {
    if (event.source !== window) return;

    if (event.data.type === 'INTERCEPTED_GOOGLE_DATA') {
        if (!isRunning || isPaused) return;

        const responseText = event.data.data;
        extractGoogleImages(responseText);
    }
});

// Trích xuất URLs từ Google JSON response
function extractGoogleImages(responseText) {
    const patterns = [
        /"(https?:\/\/[^"]+?\.(?:jpg|jpeg|png|webp)[^"]*)"/gi,
        /\\u003d(https?:\/\/[^\\]+?\.(?:jpg|jpeg|png|webp))/gi,
        /\["(https?:\/\/[^\]]+?\.(?:jpg|jpeg|png|webp)[^\]]*)",\d+,\d+\]/gi,
        /\[("|')(https?:\/\/[^\]]+?\.(?:jpg|jpeg|png|webp))\1/gi
    ];

    const urlSet = new Set();

    patterns.forEach((pattern) => {
        let match;
        while ((match = pattern.exec(responseText)) !== null) {
            let url = match[2] || match[1];
            if (!url) continue;

            if (url.includes('gstatic.com') || url.includes('base64') || 
                url.includes('data:image') || url.includes('encrypted') || 
                url.length > 2000) continue;

            try { url = decodeURIComponent(url); } catch (e) {}
            url = url.replace(/\\+$/, '').replace(/\\"/g, '"').replace(/\\/g, '');

            if (url.startsWith('http') && !urlSet.has(url)) {
                urlSet.add(url);
            }
        }
    });

    const urls = Array.from(urlSet);
    urls.forEach(url => sendImageToBackground(url));

    if (urls.length > 0) {
        console.log(`[Image Crawler] 🎉 Đã trích xuất ${urls.length} URLs duy nhất (${totalMatches} tổng matches)`);
        lastUrlCount = urls.length;
        noNewUrlsCount = 0; // Reset counter khi tìm thấy URLs
    } else {
        console.warn('[Image Crawler] ⚠️ Không tìm thấy URLs hợp lệ!');
        console.log('[Image Crawler] Mẫu response (500 ký tự đầu):', responseText.substring(0, 500));
        noNewUrlsCount++;
    }
}

// === LOGIC BING IMAGES ===
function parseBingImages() {
    if (!isRunning || isPaused) return;

    const elements = document.querySelectorAll('.iusc');
    let foundCount = 0;

    elements.forEach(el => {
        try {
            const mAttr = el.getAttribute('m');
            if (!mAttr) return;
            const data = JSON.parse(mAttr);
            if (data.murl) {
                sendImageToBackground(data.murl);
                foundCount++;
            }
        } catch (error) {}
    });

    if (foundCount > 0) {
        lastUrlCount = foundCount;
        noNewUrlsCount = 0;
    } else {
        noNewUrlsCount++;
    }
}

function startBingInterval() {
    if (bingInterval) return;
    bingInterval = setInterval(() => {
        if (isRunning && !isPaused) parseBingImages();
    }, 1500);
}

function stopBingInterval() {
    if (bingInterval) {
        clearInterval(bingInterval);
        bingInterval = null;
    }
}

function startAutoScroll() {
    if (scrollInterval) return;

    scrollInterval = setInterval(() => {
        if (isRunning && !isPaused) {
            window.scrollBy({ top: 500, behavior: 'smooth' });

            if ((window.innerHeight + window.scrollY) >= document.body.offsetHeight - 100) {
                setTimeout(() => {
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                }, 800);
            }
        }
    }, 1000);
}

function stopAutoScroll() {
    if (scrollInterval) {
        clearInterval(scrollInterval);
        scrollInterval = null;
    }
}

// Kiểm tra và reload nếu không tìm thấy URLs mới
function startReloadCheck() {
    if (reloadCheckInterval) return;

    reloadCheckInterval = setInterval(() => {
        if (isRunning && !isPaused) {
            if (noNewUrlsCount >= 5) {
                noNewUrlsCount = 0;
                location.reload();
            }
        }
    }, 2000);
}

function stopReloadCheck() {
    if (reloadCheckInterval) {
        clearInterval(reloadCheckInterval);
        reloadCheckInterval = null;
        console.log('[Image Crawler] Kiểm tra reload đã dừng');
    }
}

// === GIAO TIẾP VỚI BACKGROUND ===
function sendImageToBackground(url) {
    chrome.runtime.sendMessage({
        type: 'IMAGE_FOUND',
        url: url
    }, (response) => {
        if (chrome.runtime.lastError) {
            console.error('[Image Crawler] Lỗi khi gửi đến background:', chrome.runtime.lastError);
            return;
        }

        if (response && response.success) {
            console.log('[Image Crawler] 💾 Ảnh đã được chấp nhận:', url.substring(0, 80) + '...');
        } else if (response && response.isDuplicate) {
            console.log('[Image Crawler] 🔁 Bỏ qua ảnh trùng lặp:', url.substring(0, 80) + '...');
        }
    });
}

// Lắng nghe state updates từ background
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message.type === 'STATE_UPDATE') {
        updateLocalState(message.state);
        sendResponse({ received: true });
    }
});

// Cập nhật local state và điều khiển intervals
function updateLocalState(state) {
    const wasRunning = isRunning;
    const wasPaused = isPaused;

    isRunning = state.isRunning;
    isPaused = state.isPaused;

    console.log('[Image Crawler] State đã cập nhật:', { isRunning, isPaused });

    // Logic điều khiển intervals
    if (isRunning && !isPaused) {
        // Bắt đầu cào ảnh
        console.log('[Image Crawler] 🚀 Đang khởi động crawler...');
        startAutoScroll();
        startReloadCheck(); // Bắt đầu kiểm tra reload
        if (currentSite === 'bing') {
            startBingInterval();
        }
    } else if (isPaused) {
        // Tạm dừng: dừng intervals nhưng không reset
        console.log('[Image Crawler] ⏸️ Đang tạm dừng crawler...');
        stopAutoScroll();
        stopBingInterval();
        stopReloadCheck();
    } else if (!isRunning) {
        // Dừng hẳn
        console.log('[Image Crawler] 🛑 Đang dừng crawler...');
        stopAutoScroll();
        stopBingInterval();
        stopReloadCheck();
    }
}

// === KHỞI TẠO ===
// Yêu cầu state ban đầu từ background
chrome.runtime.sendMessage({ type: 'GET_STATE' }, (response) => {
    if (response && response.state) updateLocalState(response.state);
});

detectSite();

if (currentSite === 'google') {
    injectScript();
}
