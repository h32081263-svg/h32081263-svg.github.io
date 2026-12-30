# TOEIC 850+ Sprint — Hệ Thống Luyện Thi Khoa Học Nhận Thức

Ứng dụng web luyện thi TOEIC 850+ (CBT) mã nguồn mở ứng dụng **FSRS-4.5**, **Active Recall**, **Interleaved Practice**, phân tích bẫy cá nhân hóa và 4 đề Full Test 200 câu + Đề mẫu chính thức miễn phí từ ETS (60 câu kèm 10 file audio WAV studio).

🌐 **Trải nghiệm trực tuyến:** https://h32081263-svg.github.io/

## Tính năng nổi bật
- **Phòng Thi Máy Tính (CBT):** Giao diện chia đôi PDF + Audio + phiếu trả lời 200 câu, hỗ trợ chấm & giải thích tức thì từng câu hoặc chế độ thi thật (45p Nghe + 75p Đọc).
- **Lộ trình cấp tốc 24 ngày:** Tự động chia phiên học ngắn 15–45 phút mỗi ngày.
- **Kho từ vựng FSRS-4.5:** Hơn 920 từ vựng TOEIC trọng tâm kèm phiên âm IPA, ví dụ, collocation và lịch ôn lặp lại ngắt quãng.
- **Đề mẫu ETS chính thức (miễn phí):** Tích hợp sẵn PDF và 10 file audio WAV gốc từ ETS Form ST-05.
- **PWA Offline:** Có thể cài lên màn hình chính điện thoại/máy tính và lưu tiến độ cục bộ trên trình duyệt (`localStorage` / `IndexedDB`).

## Chạy cục bộ (Local Development)

```bash
npm install
npm run dev
```

## Build bản Production

```bash
npm run build
npm run preview
```
