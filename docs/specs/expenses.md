# Spec: Sổ chi tiêu cá nhân
Người duyệt: Phạm Việt An · Trạng thái: đã duyệt

## User story

Là Minh, mình muốn ghi và xem chi tiêu theo tháng, so với hạn mức từng danh mục và biết mỗi ngày còn tiêu được khoảng bao nhiêu đến cuối tháng, để điều chỉnh chi tiêu kịp thời.

Giữ nguyên bốn lệnh và mọi quy định của docs/contract.md. Thêm daily [mã danh mục]: không có danh mục thì gộp toàn bộ hạn mức và chi tiêu của tháng hiện tại; có danh mục thì chỉ tính danh mục đó. Tính số ngày từ today() đến hết tháng, bao gồm hôm nay. Tiền/ngày = tiền còn lại chia số ngày, làm tròn tới 1.000 đồng gần nhất (0,5 làm tròn lên); khi đã vượt thì báo số vượt và 0 đ/ngày. Đây là ước lượng do làm tròn, không phải mức trần đảm bảo không vượt. Không lưu kết quả tính toán.

Kết quả daily là một dòng: tên phạm vi, còn/vượt bao nhiêu, số ngày, tiền/ngày, phân cách bằng dấu |. Phạm vi tổng mang tên Cả tháng. Nhận tối đa một mã danh mục, trim và không phân biệt hoa thường; mã lạ báo lỗi, dư tham số hoặc mã chỉ có khoảng trắng báo cách dùng. Lệnh mới xuất hiện trong khối cách dùng chung.

Mỗi tiêu chí dưới đây chạy độc lập trên dữ liệu gốc qua scripts/try.js, ngày mặc định 18/12/2026. Dấu + nối lệnh trên cùng bản sao; các dòng được liệt kê theo thứ tự, không có dấu ba chấm thay cho kết quả.

## Tiêu chí chấp nhận

1. `node scripts/try.js list 2026-11` → `GD001 | 25/11 | Ăn uống | 45.000 đ | Cơm trưa`, `GD002 | 28/11 | Học tập | 120.000 đ | Sách tiếng Anh`, `GD003 | 30/11 | Đi lại | 30.000 đ | Xe buýt`, `Tổng: 195.000 đ (3 khoản)` → mã thoát 0.
2. `node scripts/try.js list 2026-12` → `GD004 | 01/12 | Ăn uống | 35.000 đ | Bún chả`, `GD005 | 02/12 | Đi lại | 200.000 đ | Đổ xăng`, `GD006 | 03/12 | Giải trí | 250.000 đ | Vé xem phim`, `GD007 | 05/12 | Ăn uống | 40.000 đ | Cơm trưa`, `GD008 | 07/12 | Học tập | 350.000 đ | Khóa học online`, `GD009 | 08/12 | Giải trí | 180.000 đ | Hát karaoke`, `GD010 | 10/12 | Ăn uống | 155.000 đ | Lẩu cùng lớp`, `GD015 | 11/12 | Đi lại | 50.000 đ | Đổ xăng`, `GD011 | 12/12 | Khác | 90.000 đ | Cắt tóc`, `GD012 | 14/12 | Đi lại | 60.000 đ | Gửi xe tháng 12`, `GD013 | 15/12 | Ăn uống | 45.000 đ | Cơm trưa`, `GD014 | 16/12 | Ăn uống | 30.000 đ | -`, `GD016 | 18/12 | Ăn uống | 25.000 đ | Bánh mì`, `Tổng: 1.510.000 đ (13 khoản)` → mã thoát 0.
3. `node scripts/try.js list` → `GD004 | 01/12 | Ăn uống | 35.000 đ | Bún chả`, `GD005 | 02/12 | Đi lại | 200.000 đ | Đổ xăng`, `GD006 | 03/12 | Giải trí | 250.000 đ | Vé xem phim`, `GD007 | 05/12 | Ăn uống | 40.000 đ | Cơm trưa`, `GD008 | 07/12 | Học tập | 350.000 đ | Khóa học online`, `GD009 | 08/12 | Giải trí | 180.000 đ | Hát karaoke`, `GD010 | 10/12 | Ăn uống | 155.000 đ | Lẩu cùng lớp`, `GD015 | 11/12 | Đi lại | 50.000 đ | Đổ xăng`, `GD011 | 12/12 | Khác | 90.000 đ | Cắt tóc`, `GD012 | 14/12 | Đi lại | 60.000 đ | Gửi xe tháng 12`, `GD013 | 15/12 | Ăn uống | 45.000 đ | Cơm trưa`, `GD014 | 16/12 | Ăn uống | 30.000 đ | -`, `GD016 | 18/12 | Ăn uống | 25.000 đ | Bánh mì`, `Tổng: 1.510.000 đ (13 khoản)` → mã thoát 0.
4. `node scripts/try.js list 2027-01` → `Tháng 01/2027 chưa có khoản chi nào` → mã thoát 0.
5. `node scripts/try.js list 2026-13` → `Tháng không hợp lệ: 2026-13` → mã thoát 1.
6. `node scripts/try.js total 2026-12` → `Ăn uống: 330.000 / 1.500.000 đ (22%)`, `Đi lại: 310.000 / 300.000 đ (103%) vượt hạn mức`, `Học tập: 350.000 / 500.000 đ (70%)`, `Giải trí: 430.000 / 400.000 đ (108%) vượt hạn mức`, `Khác: 90.000 / 200.000 đ (45%)`, `Tổng: 1.510.000 đ` → mã thoát 0.
7. `node scripts/try.js total 2027-01` → `Ăn uống: 0 / 1.500.000 đ (0%)`, `Đi lại: 0 / 300.000 đ (0%)`, `Học tập: 0 / 500.000 đ (0%)`, `Giải trí: 0 / 400.000 đ (0%)`, `Khác: 0 / 200.000 đ (0%)`, `Tổng: 0 đ` → mã thoát 0.
8. `node scripts/try.js total 12-2026` → `Tháng không hợp lệ: 12-2026` → mã thoát 1.
9. `node scripts/try.js add 2026-12-18 35000 an-uong Cơm trưa` → `Đã thêm GD017: 18/12/2026, Ăn uống, 35.000 đ` → mã thoát 0.
10. `node scripts/try.js add 2026-02-30 35000 an-uong` → `Ngày không hợp lệ: 2026-02-30` → mã thoát 1.
11. `node scripts/try.js add 2026-12-19 35000 an-uong` → `Không ghi khoản chi cho ngày sau hôm nay: 19/12/2026` → mã thoát 1.
12. `node scripts/try.js add 2026-12-18 35k an-uong` → `Số tiền không hợp lệ: 35k` → mã thoát 1.
13. `node scripts/try.js add 2026-12-18 35000 an-vat` → `Không có danh mục an-vat` → mã thoát 1.
14. `node scripts/try.js add 2026-12-18 35000` → `Cách dùng: node src/app.js add <ngày> <số tiền> <mã danh mục> [ghi chú]` → mã thoát 1.
15. `node scripts/try.js add 2026-11-30 1000 AN-UONG` → `Đã thêm GD017: 30/11/2026, Ăn uống, 1.000 đ` → mã thoát 0.
16. `node scripts/try.js add 2026-12-18 35000 an-uong + add 2026-12-18 1000 khac` → `Đã thêm GD017: 18/12/2026, Ăn uống, 35.000 đ`, `Đã thêm GD018: 18/12/2026, Khác, 1.000 đ` → mã thoát 0.
17. `node scripts/try.js delete GD016` → `Đã xóa GD016` → mã thoát 0.
18. `node scripts/try.js delete GD002` → `Không xóa được GD002: khoản chi tháng 11/2026 đã chốt` → mã thoát 1.
19. `node scripts/try.js delete GD999` → `Không có khoản chi GD999` → mã thoát 1.
20. `node scripts/try.js delete` → `Cách dùng: node src/app.js delete <mã khoản chi>` → mã thoát 1.
21. `node scripts/try.js delete ' gd016 '` → `Đã xóa GD016` → mã thoát 0.
22. `node scripts/try.js daily` → `Cả tháng | còn 1.390.000 đ | 14 ngày | 99.000 đ/ngày` → mã thoát 0.
23. `node scripts/try.js daily an-uong` → `Ăn uống | còn 1.170.000 đ | 14 ngày | 84.000 đ/ngày` → mã thoát 0.
24. `node scripts/try.js daily di-lai` → `Đi lại | vượt 10.000 đ | 14 ngày | 0 đ/ngày` → mã thoát 0.
25. `node scripts/try.js daily giai-tri` → `Giải trí | vượt 30.000 đ | 14 ngày | 0 đ/ngày` → mã thoát 0.
26. `node scripts/try.js daily ' AN-UONG '` → `Ăn uống | còn 1.170.000 đ | 14 ngày | 84.000 đ/ngày` → mã thoát 0.
27. `node scripts/try.js daily An-Vat` → `Không có danh mục An-Vat` → mã thoát 1.
28. `node scripts/try.js daily an-uong khac` → `Cách dùng: node src/app.js daily [mã danh mục]` → mã thoát 1.
29. `node scripts/try.js daily '   '` → `Cách dùng: node src/app.js daily [mã danh mục]` → mã thoát 1.
30. `node scripts/try.js add 2026-12-18 0 an-uong` → `Số tiền không hợp lệ: 0` → mã thoát 1.
31. `node scripts/try.js add 2026-12-18 -5000 an-uong` → `Số tiền không hợp lệ: -5000` → mã thoát 1.
32. `node scripts/try.js add 2026-12-18 35.000 an-uong` → `Số tiền không hợp lệ: 35.000` → mã thoát 1.
33. `node scripts/try.js add 2026-02-30 35k an-vat` → `Ngày không hợp lệ: 2026-02-30` → mã thoát 1.
34. `node scripts/try.js add 2026-12-19 35k an-vat` → `Không ghi khoản chi cho ngày sau hôm nay: 19/12/2026` → mã thoát 1.
35. `node scripts/try.js add 2026-12-18 35k an-vat` → `Số tiền không hợp lệ: 35k` → mã thoát 1.
36. `node scripts/try.js add 2026-12-18 35000 ' AN-UONG '` → `Đã thêm GD017: 18/12/2026, Ăn uống, 35.000 đ` → mã thoát 0.
37. `node scripts/try.js add 2026-12-18 35000 ' An-Vat '` → `Không có danh mục An-Vat` → mã thoát 1.
38. `node scripts/try.js add 2026-12-18 0 an-uong + total 2026-12` → `Số tiền không hợp lệ: 0`, `Ăn uống: 330.000 / 1.500.000 đ (22%)`, `Đi lại: 310.000 / 300.000 đ (103%) vượt hạn mức`, `Học tập: 350.000 / 500.000 đ (70%)`, `Giải trí: 430.000 / 400.000 đ (108%) vượt hạn mức`, `Khác: 90.000 / 200.000 đ (45%)`, `Tổng: 1.510.000 đ` → mã thoát 0 (của lệnh cuối). Lệnh add báo lỗi không ghi dữ liệu; bộ chạy kết thúc theo lệnh total.
39. `node scripts/try.js add 2026-11-30 1000 khac + list 2026-11` → `Đã thêm GD017: 30/11/2026, Khác, 1.000 đ`, `GD001 | 25/11 | Ăn uống | 45.000 đ | Cơm trưa`, `GD002 | 28/11 | Học tập | 120.000 đ | Sách tiếng Anh`, `GD003 | 30/11 | Đi lại | 30.000 đ | Xe buýt`, `GD017 | 30/11 | Khác | 1.000 đ | -`, `Tổng: 196.000 đ (4 khoản)` → mã thoát 0.
40. `node scripts/try.js delete GD016 + delete GD016` → `Đã xóa GD016`, `Không có khoản chi GD016` → mã thoát 1 (của lệnh cuối).
41. `node scripts/try.js delete GD002 + total 2026-12` → `Không xóa được GD002: khoản chi tháng 11/2026 đã chốt`, `Ăn uống: 330.000 / 1.500.000 đ (22%)`, `Đi lại: 310.000 / 300.000 đ (103%) vượt hạn mức`, `Học tập: 350.000 / 500.000 đ (70%)`, `Giải trí: 430.000 / 400.000 đ (108%) vượt hạn mức`, `Khác: 90.000 / 200.000 đ (45%)`, `Tổng: 1.510.000 đ` → mã thoát 0 (của lệnh cuối). Lệnh delete báo lỗi không ghi dữ liệu.
42. `node scripts/try.js total` → `Ăn uống: 330.000 / 1.500.000 đ (22%)`, `Đi lại: 310.000 / 300.000 đ (103%) vượt hạn mức`, `Học tập: 350.000 / 500.000 đ (70%)`, `Giải trí: 430.000 / 400.000 đ (108%) vượt hạn mức`, `Khác: 90.000 / 200.000 đ (45%)`, `Tổng: 1.510.000 đ` → mã thoát 0.
43. `node scripts/try.js list 2026-1` → `Tháng không hợp lệ: 2026-1` → mã thoát 1.

Mọi lỗi phải ra stderr, không ra stdout, mã thoát 1 và dữ liệu giữ nguyên. Với lệnh nối bằng +, mã thoát của cả chuỗi là mã của lệnh cuối; scripts/try.js còn in dòng đầu lệnh và mã thoát từng bước. Các dòng trên là kết quả của ứng dụng, không bao gồm phần chú thích do bộ chạy thêm.

## Ngoài phạm vi

- Không biểu đồ, giao diện web, Excel, phân trang, tài khoản hay đồng bộ mạng.
- Không sửa hạn mức/danh mục bằng CLI, không lưu kế hoạch chi theo ngày và không hỗ trợ daily cho tháng tùy chọn.
- Dữ liệu JSON được coi là đúng schema của tệp phát; phục hồi tệp hỏng, truy cập đồng thời và giao dịch nguyên tử không thuộc phiên bản này.
- Không mở rộng hợp đồng để nhận tiền viết tắt, tiền có dấu phân cách hay tiền thập phân; vẫn phải báo lỗi đúng hợp đồng.
