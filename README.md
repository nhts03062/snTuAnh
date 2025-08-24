# 🎂 Web Chúc Mừng Sinh Nhật

Một web chúc mừng sinh nhật đẹp mắt với 3 ổ khóa cần mở bằng cách trả lời câu hỏi và nhập mật khẩu ngày sinh nhật.

## ✨ Tính năng

- 🎨 Giao diện đẹp mắt với 3 ổ khóa dễ thương
- 🔓 Hệ thống mở khóa bằng câu hỏi và mật khẩu
- 📅 Mật khẩu là ngày sinh nhật theo định dạng dd/mm/yyyy
- 🎵 Hiệu ứng âm thanh khi mở khóa
- 🎊 Hiệu ứng confetti rơi
- 📱 Responsive design cho mobile
- 🎭 Hiệu ứng animation mượt mà

## 🚀 Cách sử dụng

### 1. Cài đặt

- Tải tất cả file về máy
- Mở file `index.html` trong trình duyệt

### 2. Cấu hình ngày sinh nhật

Mở file `config.js` và thay đổi ngày sinh nhật:

```javascript
const BIRTHDAY_CONFIG = {
  // Thay đổi ngày sinh nhật thực tế ở đây
  birthday: "15/08/2000", // Định dạng: dd/mm/yyyy

  // Tên người được chúc mừng sinh nhật
  personName: "Bạn",

  // ... các cấu hình khác
};
```

### 3. Cách chơi

1. Click vào từng ổ khóa
2. Trả lời câu hỏi hiện ra
3. Nhập ngày sinh nhật theo định dạng dd/mm/yyyy
4. Nhấn "Mở Khóa" hoặc Enter
5. Mở hết 3 ổ khóa để xem điều bất ngờ!

## 📁 Cấu trúc file

```
├── index.html          # Trang chính
├── style.css           # CSS styling
├── script.js           # JavaScript logic
├── config.js           # Cấu hình
└── README.md           # Hướng dẫn này
```

## 🎯 Tùy chỉnh

### Thay đổi câu hỏi

Trong `config.js`, bạn có thể thay đổi câu hỏi cho từng ổ khóa:

```javascript
questions: {
    1: {
        question: "🎂 Câu hỏi tùy chỉnh của bạn?",
        hint: "Gợi ý tùy chỉnh"
    },
    // ...
}
```

### Thay đổi thông báo

Bạn có thể tùy chỉnh các thông báo khi mở khóa:

```javascript
unlockMessages: {
    1: "🎉 Thông báo tùy chỉnh cho ổ khóa 1!",
    // ...
}
```

### Thay đổi màu sắc

Chỉnh sửa file `style.css` để thay đổi màu sắc và giao diện.

## 🌟 Tính năng nâng cao

- **Validation**: Kiểm tra định dạng ngày tháng hợp lệ
- **Error handling**: Hiển thị thông báo lỗi khi nhập sai
- **Keyboard support**: Hỗ trợ phím Enter để submit
- **Responsive**: Tương thích với mọi thiết bị
- **Animations**: Hiệu ứng mượt mà và đẹp mắt

## 🔧 Troubleshooting

### Không mở được ổ khóa?

- Kiểm tra định dạng ngày tháng: dd/mm/yyyy
- Đảm bảo ngày sinh nhật trong `config.js` đúng
- Kiểm tra console để xem lỗi JavaScript

### Không hiển thị đẹp?

- Đảm bảo tất cả file CSS và JS được load
- Kiểm tra trình duyệt có hỗ trợ CSS3 và ES6

## 📱 Tương thích

- ✅ Chrome (khuyến nghị)
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ✅ Mobile browsers

## 🎨 Tùy chỉnh giao diện

Bạn có thể tùy chỉnh:

- Màu sắc chủ đạo
- Font chữ
- Kích thước ổ khóa
- Hiệu ứng animation
- Bố cục trang

## 📞 Hỗ trợ

Nếu gặp vấn đề hoặc muốn tùy chỉnh thêm, hãy:

1. Kiểm tra console của trình duyệt
2. Đảm bảo tất cả file được load đúng
3. Kiểm tra cú pháp trong `config.js`

---

**Chúc bạn có một web chúc mừng sinh nhật thật đẹp và ý nghĩa! 🎉🎂✨**
