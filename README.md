# 🖼️ Extension Cào Ảnh Google & Bing

Extension Chrome mạnh mẽ giúp tự động thu thập URL ảnh từ Google Images và Bing Images với **không giới hạn số lượng**, tự động loại bỏ trùng lặp và reload thông minh.

## ✨ Tính Năng Nổi Bật

### 🚀 Cào Ảnh Tự Động
- **Không giới hạn**: Thu thập vô số URL ảnh duy nhất, chỉ dừng khi bạn muốn
- **Chống trùng lặp**: Hệ thống kiểm tra URL thông minh, đảm bảo không có ảnh trùng
- **Hỗ trợ đa nền tảng**: 
  - ✅ Google Images (tất cả các loại tìm kiếm)
  - ✅ Bing Images

### 🔄 Tự Động Thông Minh
- **Auto-scroll**: Tự động cuộn trang để tải thêm ảnh
- **Auto-reload**: Tự động reload trang khi không tìm thấy ảnh mới sau 10 giây
- **Scroll nhanh**: Tốc độ cuộn được tối ưu để tải ảnh nhanh nhất

### 💾 Quản Lý Dữ Liệu
- **Lưu trữ tự động**: Tất cả URL được lưu vào Chrome Storage
- **Export JSON**: Tải xuống danh sách URL dưới dạng file JSON
- **Kiên định dữ liệu**: Dữ liệu được giữ nguyên ngay cả khi tắt trình duyệt

### 🎮 Điều Khiển Linh Hoạt
- **Bật/Tắt**: Bật hoặc tắt quá trình cào ảnh
- **Tạm dừng/Tiếp tục**: Tạm dừng và tiếp tục bất cứ lúc nào
- **Reset**: Xóa tất cả dữ liệu và bắt đầu lại

## 📦 Cài Đặt

### Bước 1: Tải Extension
1. Tải toàn bộ mã nguồn về máy
2. Giải nén (nếu là file zip)

### Bước 2: Cài Đặt vào Chrome
1. Mở Chrome và truy cập `chrome://extensions/`
2. Bật **Developer mode** (góc trên bên phải)
3. Click **Load unpacked** (Tải tiện ích đã giải nén)
4. Chọn thư mục chứa extension này
5. Extension sẽ xuất hiện trong danh sách

### Bước 3: Kiểm Tra
- Extension sẽ xuất hiện trên thanh công cụ Chrome
- Click vào icon extension để mở popup điều khiển

## 🎯 Hướng Dẫn Sử Dụng

### Cào Ảnh Từ Google Images

1. **Truy cập Google Images**
   ```
   https://www.google.com/imghp
   ```

2. **Tìm kiếm từ khóa** 
   - Nhập từ khóa bất kỳ (ví dụ: "mèo dễ thương", "xe hơi", "phong cảnh")
   - Nhấn Enter để xem kết quả

3. **Mở Extension**
   - Click vào icon extension trên thanh công cụ
   - Popup điều khiển sẽ hiện ra

4. **Bắt đầu cào ảnh**
   - Click nút **"BẬT CÀO ẢNH"**
   - Extension sẽ tự động:
     - Cuộn trang để tải thêm ảnh
     - Thu thập URL ảnh từ Google
     - Loại bỏ URL trùng lặp
     - Reload trang khi cần thiết

5. **Theo dõi tiến độ**
   - Xem số ảnh đã tìm thấy trên popup
   - Không giới hạn - cứ tiếp tục cho đến khi bạn muốn dừng

6. **Dừng khi đủ**
   - Click nút **"TẮT CÀO ẢNH"** khi đã đủ số lượng ảnh

7. **Tải xuống kết quả**
   - Click nút **"TẢI XUỐNG URLs"**
   - File JSON sẽ được tải về máy

### Cào Ảnh Từ Bing Images

1. **Truy cập Bing Images**
   ```
   https://www.bing.com/images
   ```

2. **Tìm kiếm từ khóa**
   - Nhập từ khóa mong muốn
   - Xem kết quả ảnh

3. **Sử dụng Extension**
   - Các bước tương tự như Google Images
   - Extension tự động phát hiện Bing và điều chỉnh cơ chế cào

## 🎛️ Các Nút Điều Khiển

| Nút | Chức Năng | Khi Nào Dùng |
|-----|-----------|--------------|
| **BẬT CÀO ẢNH** | Bắt đầu quá trình cào ảnh | Khi muốn bắt đầu thu thập ảnh |
| **TẠM DỪNG** | Tạm dừng cào ảnh | Muốn dừng tạm thời nhưng giữ lại dữ liệu |
| **TIẾP TỤC** | Tiếp tục sau khi tạm dừng | Sau khi tạm dừng, muốn tiếp tục |
| **TẮT CÀO ẢNH** | Dừng hẳn quá trình cào | Đã xong, muốn dừng hoàn toàn |
| **TẢI XUỐNG URLs** | Tải file JSON chứa URLs | Muốn lưu kết quả về máy |
| **Reset Bộ Đếm** | Xóa tất cả dữ liệu | Bắt đầu lại từ đầu |

## 📊 Hiểu Về Trạng Thái

### 🟢 Đang Chạy
- Chấm tròn màu **xanh lá** nhấp nháy
- Extension đang tích cực thu thập ảnh
- Trang tự động scroll và reload

### 🟡 Tạm Dừng
- Chấm tròn màu **vàng**
- Extension tạm ngừng, dữ liệu được giữ
- Không scroll/reload tự động

### 🔴 Đã Dừng
- Chấm tròn màu **đỏ**
- Extension không hoạt động
- Dữ liệu vẫn được lưu

## 📁 Cấu Trúc File JSON

Khi tải xuống, file JSON có cấu trúc:

```json
{
  "exportDate": "2026-02-03T10:30:00.000Z",
  "totalImages": 1523,
  "urls": [
    "https://example.com/image1.jpg",
    "https://example.com/image2.png",
    "https://example.com/image3.webp",
    ...
  ]
}
```

### Các Trường Dữ Liệu:
- **exportDate**: Thời gian xuất file (ISO 8601)
- **totalImages**: Tổng số ảnh đã thu thập
- **urls**: Mảng chứa tất cả URL ảnh

## 🔧 Cơ Chế Hoạt Động

### Kiến Trúc Extension

```
┌─────────────────────────────────────────┐
│           POPUP (Giao diện)             │
│  - Hiển thị trạng thái                  │
│  - Điều khiển bật/tắt                   │
│  - Xuất dữ liệu                         │
└──────────────┬──────────────────────────┘
               │
               ▼
┌─────────────────────────────────────────┐
│      BACKGROUND (Service Worker)        │
│  - Quản lý state toàn cục               │
│  - Lưu trữ URLs (Set để loại trùng)     │
│  - Đồng bộ giữa tabs                    │
└──────────────┬──────────────────────────┘
               │
               ▼
┌─────────────────────────────────────────┐
│       CONTENT SCRIPT (Trang web)        │
│  - Scroll tự động                       │
│  - Reload thông minh                    │
│  - Parse DOM (Bing)                     │
│  - Nhận dữ liệu từ Inject               │
└──────────────┬──────────────────────────┘
               │
               ▼
┌─────────────────────────────────────────┐
│     INJECT SCRIPT (Page Context)        │
│  - Chặn XHR requests                    │
│  - Chặn Fetch API                       │
│  - Trích xuất JSON data (Google)        │
└─────────────────────────────────────────┘
```

### Quy Trình Cào Ảnh Google

1. **Inject Script** chặn tất cả XHR/Fetch requests
2. Khi Google tải ảnh, data được intercept
3. **Inject** gửi data cho **Content Script** qua `postMessage`
4. **Content Script** parse data, trích xuất URLs
5. URLs được gửi đến **Background** để kiểm tra trùng
6. **Background** lưu URLs vào Set (loại trùng tự động)
7. Đếm tăng lên, cập nhật UI

### Quy Trình Cào Ảnh Bing

1. **Content Script** tìm elements có class `iusc`
2. Parse attribute `m` (JSON chứa metadata)
3. Trích xuất field `murl` (original image URL)
4. Gửi đến **Background** để xử lý
5. Các bước tiếp theo giống Google

### Auto-Reload Logic

```javascript
Nếu không tìm thấy URLs mới sau 5 lần kiểm tra (10 giây)
└─> Reload trang
    └─> Tiếp tục scroll và cào
        └─> Lặp lại cho đến khi người dùng dừng
```

## ⚙️ Cài Đặt Nâng Cao

### Điều Chỉnh Tốc Độ Scroll

Sửa file `content.js`:

```javascript
// Tìm hàm startAutoScroll():
scrollInterval = setInterval(() => {
    window.scrollBy({
        top: 500,  // <-- Tăng/giảm số này
        behavior: 'smooth'
    });
}, 1000);  // <-- Thay đổi interval (ms)
```

### Điều Chỉnh Reload Threshold

```javascript
// Trong content.js, tìm:
if (noNewUrlsCount >= 5) {  // <-- Thay đổi ngưỡng
    location.reload();
}
```

## 🐛 Xử Lý Sự Cố

### Extension không hoạt động
- **Kiểm tra**: Đã bật extension chưa? (`chrome://extensions/`)
- **Thử**: Tắt và bật lại extension
- **Reload**: Tải lại trang web

### Không tìm thấy ảnh
- **Google**: Đảm bảo đang ở trang Google Images search results
- **Bing**: Đảm bảo đang ở trang Bing Images search results
- **Kiểm tra Console**: Mở DevTools (F12) → Console → Xem lỗi

### Số ảnh tăng chậm
- **Bình thường**: Google/Bing tải ảnh từ từ
- **Giải pháp**: Đợi extension tự reload và scroll
- **Tip**: Có thể scroll thủ công để tải nhanh hơn

### Extension bị "đơ"
- **Nguyên nhân**: Service worker restart
- **Giải pháp**: Đợi vài giây, extension tự phục hồi
- **Hoặc**: Reload trang web

### Không tải được file JSON
- **Kiểm tra**: Quyền download của trình duyệt
- **Thử**: Mở Console (F12) xem lỗi
- **Workaround**: Copy URLs từ Chrome Storage thủ công

## 📝 Lưu Ý Quan Trọng

### ⚠️ Giới Hạn
- **Google Images**: Có thể hạn chế số lượng ảnh trả về
- **Bing Images**: Tương tự Google
- **Giải pháp**: Tìm kiếm nhiều từ khóa khác nhau

### 🔒 Bảo Mật
- Extension chỉ hoạt động trên Google và Bing
- Không thu thập dữ liệu cá nhân
- Tất cả dữ liệu lưu local trên máy

### 💡 Tips
1. **Từ khóa cụ thể**: Càng cụ thể càng tốt
2. **Kết hợp filters**: Dùng filters của Google/Bing (size, color, type)
3. **Dừng khi đủ**: Click "TẮT CÀO ẢNH" khi đã có đủ số lượng cần
4. **Export thường xuyên**: Tải xuống định kỳ để tránh mất dữ liệu

## 🛠️ Công Nghệ Sử Dụng

- **Chrome Extension API**: Manifest V3
- **JavaScript ES6+**: Async/await, Set, Arrow functions
- **Chrome Storage API**: Lưu trữ persistent
- **XHR/Fetch Interception**: Monkey patching
- **DOM Manipulation**: Query selectors, event listeners
- **CSS3**: Gradients, animations, flexbox

## 📜 Cấu Trúc Files

```
extension/
├── manifest.json       # Cấu hình extension
├── background.js       # Service worker (quản lý state)
├── content.js          # Content script (tương tác trang)
├── inject.js           # Inject script (chặn requests)
├── popup.html          # Giao diện popup
├── popup.js            # Logic popup
└── README.md           # File này
```

## 🔄 Changelog

### Version 2.1.0 (2026-02-03)
- ✅ **Không giới hạn**: Xóa giới hạn 300 ảnh, lưu vô số URL
- ✅ Chỉ dừng khi người dùng ấn nút "TẮT CÀO ẢNH"
- ✅ Cải thiện trải nghiệm: không còn áp lực về số lượng

### Version 2.0.0 (2026-02-03)
- ✅ Tăng target lên 300 ảnh/lần
- ✅ Thêm auto-reload khi không tìm thấy ảnh mới
- ✅ Tối ưu tốc độ scroll (nhanh hơn 50%)
- ✅ Cải thiện UI: giao diện đơn giản, dễ nhìn
- ✅ Xóa tất cả icons không cần thiết
- ✅ Dịch toàn bộ comments sang tiếng Việt
- ✅ Hiển thị target trên popup
- ✅ Cải thiện logic loại trùng

### Version 1.0.0 (trước đó)
- ✅ Cào ảnh Google Images
- ✅ Cào ảnh Bing Images
- ✅ Loại trùng lặp cơ bản
- ✅ Export JSON
- ✅ Auto-scroll

## 📞 Hỗ Trợ

Nếu gặp vấn đề:
1. Kiểm tra Console (F12 → Console)
2. Đọc phần "Xử Lý Sự Cố" ở trên
3. Reload extension và thử lại

## 📄 License

Dự án này được phát hành tự do để sử dụng và chỉnh sửa.

---

**Chúc bạn cào ảnh thành công! 🎉**
