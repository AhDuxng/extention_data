// Quản lý giao diện popup
const btnStart = document.getElementById('btnStart');
const btnPause = document.getElementById('btnPause');
const btnResume = document.getElementById('btnResume');
const btnStop = document.getElementById('btnStop');
const btnDownload = document.getElementById('btnDownload');
const btnReset = document.getElementById('btnReset');
const statusText = document.querySelector('.status-text');
const statusLabel = document.getElementById('statusLabel');
const imageCounter = document.getElementById('imageCounter');

let currentState = {
    isRunning: false,
    isPaused: false,
    stats: { count: 0 }
};

function updateUI(state) {
    currentState = state;
    imageCounter.textContent = state.stats.count.toLocaleString('vi-VN');
    statusText.className = 'status-text';

    if (state.isRunning && !state.isPaused) {
        statusText.classList.add('status-running');
        statusLabel.textContent = 'Đang chạy';
        btnStart.disabled = true;
        btnPause.disabled = false;
        btnResume.disabled = true;
        btnStop.disabled = false;
    } else if (state.isRunning && state.isPaused) {
        statusText.classList.add('status-paused');
        statusLabel.textContent = 'Tạm dừng';
        btnStart.disabled = true;
        btnPause.disabled = true;
        btnResume.disabled = false;
        btnStop.disabled = false;
    } else {
        statusText.classList.add('status-stopped');
        statusLabel.textContent = 'Đã dừng';
        btnStart.disabled = false;
        btnPause.disabled = true;
        btnResume.disabled = true;
        btnStop.disabled = true;
    }
}

btnStart.addEventListener('click', async () => {
    const response = await chrome.runtime.sendMessage({ type: 'START' });
    if (response && response.state) updateUI(response.state);
});

btnPause.addEventListener('click', async () => {
    const response = await chrome.runtime.sendMessage({ type: 'PAUSE' });
    if (response && response.state) updateUI(response.state);
});

btnResume.addEventListener('click', async () => {
    const response = await chrome.runtime.sendMessage({ type: 'RESUME' });
    if (response && response.state) updateUI(response.state);
});

btnStop.addEventListener('click', async () => {
    const response = await chrome.runtime.sendMessage({ type: 'STOP' });
    if (response && response.state) updateUI(response.state);
});

btnDownload.addEventListener('click', async () => {
    try {
        const response = await chrome.runtime.sendMessage({ type: 'GET_URLS' });

        if (!response || !response.urls || response.urls.length === 0) {
            alert('Chưa có ảnh nào để tải xuống!');
            return;
        }

        const data = {
            exportDate: new Date().toISOString(),
            totalImages: response.count,
            urls: response.urls
        };

        const jsonString = JSON.stringify(data, null, 2);
        const blob = new Blob([jsonString], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const timestamp = new Date().toISOString().replace(/[:.]/g, '-').substring(0, 19);
        const filename = `image-urls-${timestamp}.json`;

        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        a.click();
        URL.revokeObjectURL(url);
    } catch (error) {
        alert('Lỗi khi tải xuống file!');
    }
});

btnReset.addEventListener('click', async () => {
    if (confirm('Bạn có chắc muốn reset bộ đếm? Điều này sẽ xóa tất cả URL đã lưu.')) {
        const response = await chrome.runtime.sendMessage({ type: 'RESET' });
        if (response && response.state) updateUI(response.state);
    }
});

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message.type === 'STATE_UPDATE') {
        updateUI(message.state);
        sendResponse({ received: true });
    }
});

async function loadInitialState() {
    try {
        const response = await chrome.runtime.sendMessage({ type: 'GET_STATE' });
        if (response && response.state) updateUI(response.state);
    } catch (error) {}
}

loadInitialState();

setInterval(async () => {
    try {
        const response = await chrome.runtime.sendMessage({ type: 'GET_STATE' });
        if (response && response.state) updateUI(response.state);
    } catch (error) {}
}, 1000);
