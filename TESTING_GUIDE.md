# 🔧 HƯỚNG DẪN TEST EXTENSION

## ⚠️ QUAN TRỌNG: Reload Extension Trước Khi Test

Sau khi cập nhật code, bạn **PHẢI** reload extension:
1. Mở `chrome://extensions/`
2. Tìm extension "Image Crawler"
3. Click nút **🔄 reload** (icon tròn tròn)

## 📋 Các Bước Test

### Bước 1: Mở Console Để Xem Logs
1. Truy cập Google Images: `https://www.google.com/search?tbm=isch&q=nature`
2. Nhấn **F12** để mở DevTools
3. Chọn tab **Console**
4. Filter console bằng cách gõ: `Image Crawler` (để chỉ xem logs của extension)

### Bước 2: Bật Extension
1. Click icon extension trên toolbar
2. Click nút **🚀 BẬT CÀO ẢNH**

### Bước 3: Quan Sát Console
Bạn sẽ thấy các logs sau (theo thứ tự):

```
✅ [Image Crawler] inject.js loaded
✅ [Image Crawler] 🚀 XHR and Fetch interception active
✅ [Image Crawler] Content script loaded
✅ [Image Crawler] Detected: Google Images
✅ [Image Crawler] inject.js injected
✅ [Image Crawler] 🚀 Starting crawler...
✅ [Image Crawler] 🔄 Auto-scroll started
```

Khi trang scroll và Google load ảnh, bạn sẽ thấy:

```
✅ [Image Crawler] 🔍 Intercepting fetch to: /_/visualfrontend/...
✅ [Image Crawler] ✅ Intercepted FETCH response - Size: 123456
✅ [Image Crawler] 📦 Processing FETCH response (123456 bytes)
✅ [Image Crawler] 🔍 Starting extraction...
✅ [Image Crawler] ✅ Found URL (pattern 1): https://example.com/image.jpg...
✅ [Image Crawler] Pattern 1 found 5 unique URLs
✅ [Image Crawler] 🎉 Extracted 5 unique URLs (12 total matches)
✅ [Image Crawler] 💾 Image accepted: https://example.com/image.jpg...
```

## ❌ Nếu Không Thấy Gì

Nếu không thấy logs `Intercepted FETCH`, nghĩa là Google không gửi requests. Hãy thử:

1. **Scroll thủ công** trang xuống để trigger lazy loading
2. **Refresh trang** (F5)
3. **Thử query khác**: `https://www.google.com/search?tbm=isch&q=cars`
4. **Kiểm tra Extension được load**: Mở `chrome://extensions/` xem có errors không

## 🐛 Debug Nếu Vẫn Không Lấy Được Ảnh

Gửi cho tôi screenshot của:
1. Console logs (filter by `Image Crawler`)
2. Network tab (filter by `Fetch/XHR`)
3. Popup extension (số ảnh hiện tại)

## ✅ Dấu Hiệu Thành Công

- Số trong popup tăng lên từng giây
- Console hiện logs `💾 Image accepted`
- Background service worker console hiện `New image added. Total: X`

---

**Lưu ý**: Google có thể rate-limit nếu request quá nhiều. Nếu thấy extension dừng lại, refresh trang và thử lại.
