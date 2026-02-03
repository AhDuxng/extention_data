// Quản lý state và lưu trữ URLs
let state = {
  isRunning: false,
  isPaused: false,
  stats: { count: 0 }
};

let imageUrlSet = new Set();

chrome.runtime.onStartup.addListener(async () => {
  await loadStateFromStorage();
});

chrome.runtime.onInstalled.addListener(async () => {
  await loadStateFromStorage();
});

// Tải state từ storage
async function loadStateFromStorage() {
  try {
    const result = await chrome.storage.local.get(['state', 'imageUrls']);

    if (result.state) {
      state = result.state;
    }

    if (result.imageUrls) {
      imageUrlSet = new Set(result.imageUrls);
    }
  } catch (error) {
    console.error('Lỗi khi tải state:', error);
  }
}

// Lưu state vào storage
async function saveStateToStorage() {
  try {
    await chrome.storage.local.set({
      state: state,
      imageUrls: Array.from(imageUrlSet)
    });
  } catch (error) {
    console.error('Lỗi khi lưu state:', error);
  }
}

// Broadcast state đến tất cả tabs
async function broadcastState() {
  const tabs = await chrome.tabs.query({});

  for (const tab of tabs) {
    if (tab.url && (tab.url.includes('google.com') || tab.url.includes('bing.com'))) {
      chrome.tabs.sendMessage(tab.id, {
        type: 'STATE_UPDATE',
        state: state
      }).catch(() => {});
    }
  }

  chrome.runtime.sendMessage({
    type: 'STATE_UPDATE',
    state: state
  }).catch(() => {});
}

// Xử lý messages
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  handleMessage(message, sender, sendResponse);
  return true;
});

async function handleMessage(message, sender, sendResponse) {
  switch (message.type) {
    case 'GET_STATE':
      sendResponse({ state: state });
      break;

    case 'GET_URLS':
      sendResponse({
        urls: Array.from(imageUrlSet),
        count: imageUrlSet.size
      });
      break;

    case 'START':
      state.isRunning = true;
      state.isPaused = false;
      await saveStateToStorage();
      await broadcastState();
      sendResponse({ success: true, state: state });
      break;

    case 'PAUSE':
      state.isPaused = true;
      await saveStateToStorage();
      await broadcastState();
      sendResponse({ success: true, state: state });
      break;

    case 'RESUME':
      state.isPaused = false;
      await saveStateToStorage();
      await broadcastState();
      sendResponse({ success: true, state: state });
      break;

    case 'STOP':
      state.isRunning = false;
      state.isPaused = false;
      await saveStateToStorage();
      await broadcastState();
      sendResponse({ success: true, state: state });
      break;

    case 'RESET':
      state.stats.count = 0;
      imageUrlSet.clear();
      await saveStateToStorage();
      await broadcastState();
      sendResponse({ success: true, state: state });
      break;

    case 'IMAGE_FOUND':
      const url = message.url;

      if (!url || typeof url !== 'string') {
        sendResponse({ success: false, reason: 'URL không hợp lệ' });
        break;
      }

      if (imageUrlSet.has(url)) {
        sendResponse({ success: false, reason: 'Trùng lặp', isDuplicate: true });
        break;
      }

      imageUrlSet.add(url);
      state.stats.count = imageUrlSet.size;
      await saveStateToStorage();
      await broadcastState();
      sendResponse({ success: true, state: state });
      break;

    default:
      sendResponse({ success: false, reason: 'Unknown' });
  }
}

loadStateFromStorage();
