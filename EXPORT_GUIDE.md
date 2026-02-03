# 💾 Export Feature - Lưu Danh Sách URLs

## Tính Năng Mới

Giờ bạn có thể **tải xuống danh sách URLs** của tất cả ảnh đã tìm thấy dưới dạng file JSON!

## Cách Sử Dụng

### Bước 1: Cào Ảnh
1. Bật extension và để nó chạy
2. Đợi số lượng ảnh tăng lên

### Bước 2: Tải Xuống
1. Click nút **💾 TẢI XUỐNG URLs** (màu xanh lá cây)
2. File JSON sẽ tự động download về máy

### Bước 3: Xem File

File JSON có format:
```json
{
  "exportDate": "2026-02-03T09:16:54.123Z",
  "totalImages": 150,
  "urls": [
    "https://example.com/image1.jpg",
    "https://example.com/image2.png",
    "https://example.com/image3.webp",
    ...
  ]
}
```

## Tên File

File được tự động đặt tên theo format:
```
image-urls-2026-02-03T09-16-54.json
```
(timestamp để không bị trùng tên)

## Ứng Dụng

Bạn có thể dùng danh sách URLs này để:
- **Download hàng loạt** bằng wget/curl hoặc download manager
- **Phân tích** các URLs để tìm patterns
- **Backup** danh sách ảnh đã tìm thấy
- **Import** vào các tools khác

## Ví Dụ: Download Hàng Loạt

### Cách 1: Dùng wget (Linux/Mac)
```bash
# Tạo file download list
cat image-urls-*.json | jq -r '.urls[]' > image-list.txt

# Download tất cả
wget -i image-list.txt -P ./downloaded_images/
```

### Cách 2: Dùng PowerShell (Windows)
```powershell
# Đọc JSON và download
$json = Get-Content image-urls-*.json | ConvertFrom-Json
foreach ($url in $json.urls) {
    $filename = Split-Path $url -Leaf
    Invoke-WebRequest -Uri $url -OutFile "downloads\$filename"
}
```

### Cách 3: Dùng Python
```python
import json
import requests
from pathlib import Path

# Đọc file JSON
with open('image-urls-2026-02-03T09-16-54.json', 'r') as f:
    data = json.load(f)

# Tạo folder
Path('downloads').mkdir(exist_ok=True)

# Download từng ảnh
for i, url in enumerate(data['urls']):
    try:
        response = requests.get(url, timeout=10)
        filename = f"downloads/image_{i+1}.{url.split('.')[-1]}"
        with open(filename, 'wb') as f:
            f.write(response.content)
        print(f"Downloaded {i+1}/{len(data['urls'])}")
    except Exception as e:
        print(f"Error downloading {url}: {e}")
```

## Lưu Ý

- Nút download **luôn có thể click**, kể cả khi extension đang chạy
- Nếu chưa có ảnh nào, sẽ hiện alert "Chưa có ảnh nào để tải xuống!"
- File JSON được format đẹp (indented) để dễ đọc
- Không giới hạn số lượng URLs có thể export

---

**Tip**: Download file JSON định kỳ để backup tiến độ cào ảnh!
