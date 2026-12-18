# Quy ước repo chi tiêu cá nhân

## Lệnh
- Chạy kiểm tra hợp đồng bằng `npm test`.
- Thử ứng dụng trên bản sao dữ liệu bằng `node scripts/try.js list 2026-11`.
- Ước lượng ngân sách/ngày bằng `node scripts/try.js daily an-uong`.
- Mọi lệnh ghi dữ liệu khi kiểm tra đều chạy qua `scripts/try.js`.

## Cấu trúc thư mục
- `src/app.js` nhận tham số, trả mã thoát, dòng kết quả và dòng lỗi; dùng CommonJS.
- `src/store.js` cung cấp đọc ghi JSON; `src/dates.js` cung cấp ngày và phép tính ngày.
- `data/` chứa sổ gốc; `docs/contract.md` là hợp đồng cố định.
- `test/contract.test.js` là bộ kiểm hợp đồng; `scripts/try.js` tạo bản sao tạm.
- Spec đặt trong docs/specs/, plan đặt trong docs/plans/ khi đến đúng chặng.

## Quy ước code
- Node thuần, const/let, dấu nháy đơn, dấu chấm phẩy, thụt lề 2 dấu cách.
- Chỉ đọc ghi dữ liệu qua readData và writeData trong `src/store.js`; tôn trọng APP_DATA.
- Lấy hôm nay qua today() trong `src/dates.js`; tôn trọng TODAY, tính ngày bằng UTC.
- Giữ đúng từng chữ, thứ tự lỗi và mã thoát của hợp đồng; lỗi không thay đổi dữ liệu.
- Mã nhập được trim và so không phân biệt hoa thường; kết quả dùng mã trong dữ liệu.
- Mỗi task chỉ làm phạm vi của plan, chạy lệnh kiểm rồi dừng để duyệt diff.

## Không được làm
- Không sửa tay hoặc commit thay đổi dữ liệu gốc trong `data/`.
- Không sửa `test/contract.test.js`, `docs/contract.md`, `scripts/try.js` hoặc `package.json`.
- Không cài gói npm, không gộp mã bài cũ, không làm giao diện web.
- Agent triển khai không tự commit; bước kiểm duyệt mới được commit sau khi kiểm thực tế.
- Theo yêu cầu chủ bài, Codex đóng vai Phạm Việt An khi viết quy ước, duyệt spec/plan và kiểm trước commit; nhật ký phải ghi rõ việc đóng vai.
- Không sửa spec đã duyệt trong task; không làm task tiếp theo trước khi task hiện tại được kiểm và commit.
