# Plan: Sổ chi tiêu cá nhân

**Spec:** `docs/specs/expenses.md`

Người duyệt: Phạm Việt An · Trạng thái: đã duyệt (Codex đóng vai theo ủy quyền, chi tiết ngoài repo trong nhật ký).

Làm tuần tự. Lệnh Run dùng bản sao dữ liệu mặc định 18/12/2026; Expected liệt kê output ứng dụng đúng từng dòng theo thứ tự, không bao gồm dòng đầu lệnh hoặc mã thoát mà scripts/try.js tự thêm. Mỗi task kiểm bằng npm test; các lệnh chưa đến task được phép chưa qua.

### Task 1: Xem danh sách khoản chi và định dạng tiền

**Files:**
- Create: `src/expenses.js`
- Modify: `src/app.js`

**Interfaces:**
- Consumes: readData, writeData của src/store.js; today, formatDate của src/dates.js; run/USAGE có sẵn.
- Produces: numberText, money, monthData, listExpenses; app điều phối list.

1. Tạo các helper định dạng đồng bằng dấu chấm, kiểm tháng YYYY-MM, lọc theo tháng của today(). listExpenses sắp ngày rồi mã, thay ghi chú rỗng bằng dấu -, tính dòng tổng; tháng trống báo đúng câu. Chỉ nối list vào run, lệnh khác vẫn trả cách dùng.
2. Kiểm các tiêu chí 1, 2, 3, 4, 5, 43 của spec bằng các lệnh sau.

TC 1:
Run: `node scripts/try.js list 2026-11`
Expected: `GD001 | 25/11 | Ăn uống | 45.000 đ | Cơm trưa`, `GD002 | 28/11 | Học tập | 120.000 đ | Sách tiếng Anh`, `GD003 | 30/11 | Đi lại | 30.000 đ | Xe buýt`, `Tổng: 195.000 đ (3 khoản)`; mã thoát 0.

TC 2:
Run: `node scripts/try.js list 2026-12`
Expected: `GD004 | 01/12 | Ăn uống | 35.000 đ | Bún chả`, `GD005 | 02/12 | Đi lại | 200.000 đ | Đổ xăng`, `GD006 | 03/12 | Giải trí | 250.000 đ | Vé xem phim`, `GD007 | 05/12 | Ăn uống | 40.000 đ | Cơm trưa`, `GD008 | 07/12 | Học tập | 350.000 đ | Khóa học online`, `GD009 | 08/12 | Giải trí | 180.000 đ | Hát karaoke`, `GD010 | 10/12 | Ăn uống | 155.000 đ | Lẩu cùng lớp`, `GD015 | 11/12 | Đi lại | 50.000 đ | Đổ xăng`, `GD011 | 12/12 | Khác | 90.000 đ | Cắt tóc`, `GD012 | 14/12 | Đi lại | 60.000 đ | Gửi xe tháng 12`, `GD013 | 15/12 | Ăn uống | 45.000 đ | Cơm trưa`, `GD014 | 16/12 | Ăn uống | 30.000 đ | -`, `GD016 | 18/12 | Ăn uống | 25.000 đ | Bánh mì`, `Tổng: 1.510.000 đ (13 khoản)`; mã thoát 0.

TC 3:
Run: `node scripts/try.js list`
Expected: `GD004 | 01/12 | Ăn uống | 35.000 đ | Bún chả`, `GD005 | 02/12 | Đi lại | 200.000 đ | Đổ xăng`, `GD006 | 03/12 | Giải trí | 250.000 đ | Vé xem phim`, `GD007 | 05/12 | Ăn uống | 40.000 đ | Cơm trưa`, `GD008 | 07/12 | Học tập | 350.000 đ | Khóa học online`, `GD009 | 08/12 | Giải trí | 180.000 đ | Hát karaoke`, `GD010 | 10/12 | Ăn uống | 155.000 đ | Lẩu cùng lớp`, `GD015 | 11/12 | Đi lại | 50.000 đ | Đổ xăng`, `GD011 | 12/12 | Khác | 90.000 đ | Cắt tóc`, `GD012 | 14/12 | Đi lại | 60.000 đ | Gửi xe tháng 12`, `GD013 | 15/12 | Ăn uống | 45.000 đ | Cơm trưa`, `GD014 | 16/12 | Ăn uống | 30.000 đ | -`, `GD016 | 18/12 | Ăn uống | 25.000 đ | Bánh mì`, `Tổng: 1.510.000 đ (13 khoản)`; mã thoát 0.

TC 4:
Run: `node scripts/try.js list 2027-01`
Expected: `Tháng 01/2027 chưa có khoản chi nào`; mã thoát 0.

TC 5:
Run: `node scripts/try.js list 2026-13`
Expected: `Tháng không hợp lệ: 2026-13`; mã thoát 1.

TC 43:
Run: `node scripts/try.js list 2026-1`
Expected: `Tháng không hợp lệ: 2026-1`; mã thoát 1.

Run: `npm test`
Expected: 6 pass, 12 fail (18 test hợp đồng; chỉ các lệnh chưa triển khai còn fail).

3. Đọc git diff và git status để kiểm đúng tệp; dừng để người duyệt kiểm, không chuyển task tiếp theo.

### Task 2: Tổng hợp hạn mức theo danh mục

**Files:**
- Modify: `src/expenses.js`
- Modify: `src/app.js`

**Interfaces:**
- Consumes: Task 1: numberText, money, monthData; 
- Produces: totalExpenses; app điều phối total.

1. Dùng monthData và money. In tất cả danh mục theo thứ tự dữ liệu, kể cả chưa chi; Math.round phần trăm, thêm cảnh báo chỉ khi chi lớn hơn hạn mức; cuối cùng là tổng tiền.
2. Kiểm các tiêu chí 6, 7, 8, 42 của spec bằng các lệnh sau.

TC 6:
Run: `node scripts/try.js total 2026-12`
Expected: `Ăn uống: 330.000 / 1.500.000 đ (22%)`, `Đi lại: 310.000 / 300.000 đ (103%) vượt hạn mức`, `Học tập: 350.000 / 500.000 đ (70%)`, `Giải trí: 430.000 / 400.000 đ (108%) vượt hạn mức`, `Khác: 90.000 / 200.000 đ (45%)`, `Tổng: 1.510.000 đ`; mã thoát 0.

TC 7:
Run: `node scripts/try.js total 2027-01`
Expected: `Ăn uống: 0 / 1.500.000 đ (0%)`, `Đi lại: 0 / 300.000 đ (0%)`, `Học tập: 0 / 500.000 đ (0%)`, `Giải trí: 0 / 400.000 đ (0%)`, `Khác: 0 / 200.000 đ (0%)`, `Tổng: 0 đ`; mã thoát 0.

TC 8:
Run: `node scripts/try.js total 12-2026`
Expected: `Tháng không hợp lệ: 12-2026`; mã thoát 1.

TC 42:
Run: `node scripts/try.js total`
Expected: `Ăn uống: 330.000 / 1.500.000 đ (22%)`, `Đi lại: 310.000 / 300.000 đ (103%) vượt hạn mức`, `Học tập: 350.000 / 500.000 đ (70%)`, `Giải trí: 430.000 / 400.000 đ (108%) vượt hạn mức`, `Khác: 90.000 / 200.000 đ (45%)`, `Tổng: 1.510.000 đ`; mã thoát 0.

Run: `npm test`
Expected: 7 pass, 11 fail (18 test hợp đồng; chỉ các lệnh chưa triển khai còn fail).

3. Đọc git diff và git status để kiểm đúng tệp; dừng để người duyệt kiểm, không chuyển task tiếp theo.

### Task 3: Ghi khoản chi và kiểm lỗi theo thứ tự

**Files:**
- Modify: `src/expenses.js`
- Modify: `src/app.js`

**Interfaces:**
- Consumes: Task 1: numberText, money, monthData; các lệnh đã thêm ở Task 2.
- Produces: addExpense; app điều phối add.

1. Kiểm thiếu tham số → isDate → ngày tương lai → tiền chỉ gồm chữ số và >0 → danh mục. Trim mã rồi so hoa/thường; nối ghi chú bằng dấu cách, mặc định rỗng. Mã mới là max phần số + 1, padStart(3). Chỉ writeData sau mọi kiểm tra, ngày hiện tại qua today().
2. Kiểm các tiêu chí 9, 10, 11, 12, 13, 14, 15, 16, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39 của spec bằng các lệnh sau.

TC 9:
Run: `node scripts/try.js add 2026-12-18 35000 an-uong Cơm trưa`
Expected: `Đã thêm GD017: 18/12/2026, Ăn uống, 35.000 đ`; mã thoát 0.

TC 10:
Run: `node scripts/try.js add 2026-02-30 35000 an-uong`
Expected: `Ngày không hợp lệ: 2026-02-30`; mã thoát 1.

TC 11:
Run: `node scripts/try.js add 2026-12-19 35000 an-uong`
Expected: `Không ghi khoản chi cho ngày sau hôm nay: 19/12/2026`; mã thoát 1.

TC 12:
Run: `node scripts/try.js add 2026-12-18 35k an-uong`
Expected: `Số tiền không hợp lệ: 35k`; mã thoát 1.

TC 13:
Run: `node scripts/try.js add 2026-12-18 35000 an-vat`
Expected: `Không có danh mục an-vat`; mã thoát 1.

TC 14:
Run: `node scripts/try.js add 2026-12-18 35000`
Expected: `Cách dùng: node src/app.js add <ngày> <số tiền> <mã danh mục> [ghi chú]`; mã thoát 1.

TC 15:
Run: `node scripts/try.js add 2026-11-30 1000 AN-UONG`
Expected: `Đã thêm GD017: 30/11/2026, Ăn uống, 1.000 đ`; mã thoát 0.

TC 16:
Run: `node scripts/try.js add 2026-12-18 35000 an-uong + add 2026-12-18 1000 khac`
Expected: `Đã thêm GD017: 18/12/2026, Ăn uống, 35.000 đ`, `Đã thêm GD018: 18/12/2026, Khác, 1.000 đ`; mã thoát 0.

TC 30:
Run: `node scripts/try.js add 2026-12-18 0 an-uong`
Expected: `Số tiền không hợp lệ: 0`; mã thoát 1.

TC 31:
Run: `node scripts/try.js add 2026-12-18 -5000 an-uong`
Expected: `Số tiền không hợp lệ: -5000`; mã thoát 1.

TC 32:
Run: `node scripts/try.js add 2026-12-18 35.000 an-uong`
Expected: `Số tiền không hợp lệ: 35.000`; mã thoát 1.

TC 33:
Run: `node scripts/try.js add 2026-02-30 35k an-vat`
Expected: `Ngày không hợp lệ: 2026-02-30`; mã thoát 1.

TC 34:
Run: `node scripts/try.js add 2026-12-19 35k an-vat`
Expected: `Không ghi khoản chi cho ngày sau hôm nay: 19/12/2026`; mã thoát 1.

TC 35:
Run: `node scripts/try.js add 2026-12-18 35k an-vat`
Expected: `Số tiền không hợp lệ: 35k`; mã thoát 1.

TC 36:
Run: `node scripts/try.js add 2026-12-18 35000 ' AN-UONG '`
Expected: `Đã thêm GD017: 18/12/2026, Ăn uống, 35.000 đ`; mã thoát 0.

TC 37:
Run: `node scripts/try.js add 2026-12-18 35000 ' An-Vat '`
Expected: `Không có danh mục An-Vat`; mã thoát 1.

TC 38:
Run: `node scripts/try.js add 2026-12-18 0 an-uong + total 2026-12`
Expected: `Số tiền không hợp lệ: 0`, `Ăn uống: 330.000 / 1.500.000 đ (22%)`, `Đi lại: 310.000 / 300.000 đ (103%) vượt hạn mức`, `Học tập: 350.000 / 500.000 đ (70%)`, `Giải trí: 430.000 / 400.000 đ (108%) vượt hạn mức`, `Khác: 90.000 / 200.000 đ (45%)`, `Tổng: 1.510.000 đ`; mã thoát 0.

TC 39:
Run: `node scripts/try.js add 2026-11-30 1000 khac + list 2026-11`
Expected: `Đã thêm GD017: 30/11/2026, Khác, 1.000 đ`, `GD001 | 25/11 | Ăn uống | 45.000 đ | Cơm trưa`, `GD002 | 28/11 | Học tập | 120.000 đ | Sách tiếng Anh`, `GD003 | 30/11 | Đi lại | 30.000 đ | Xe buýt`, `GD017 | 30/11 | Khác | 1.000 đ | -`, `Tổng: 196.000 đ (4 khoản)`; mã thoát 0.

Run: `npm test`
Expected: 14 pass, 4 fail (18 test hợp đồng; chỉ các lệnh chưa triển khai còn fail).

3. Đọc git diff và git status để kiểm đúng tệp; dừng để người duyệt kiểm, không chuyển task tiếp theo.

### Task 4: Xóa khoản chi thuộc tháng hiện tại

**Files:**
- Modify: `src/expenses.js`
- Modify: `src/app.js`

**Interfaces:**
- Consumes: Task 1: numberText, money, monthData; các lệnh đã thêm ở Task 2–3.
- Produces: deleteExpense; app điều phối delete.

1. Kiểm thiếu mã → tìm sau trim, không phân biệt hoa thường → tháng của khoản chi bằng tháng today(). Lỗi giữ dữ liệu; thành công lọc đúng mã và writeData. Thử lặp lại xóa và chuỗi lỗi rồi xem tổng.
2. Kiểm các tiêu chí 17, 18, 19, 20, 21, 40, 41 của spec bằng các lệnh sau.

TC 17:
Run: `node scripts/try.js delete GD016`
Expected: `Đã xóa GD016`; mã thoát 0.

TC 18:
Run: `node scripts/try.js delete GD002`
Expected: `Không xóa được GD002: khoản chi tháng 11/2026 đã chốt`; mã thoát 1.

TC 19:
Run: `node scripts/try.js delete GD999`
Expected: `Không có khoản chi GD999`; mã thoát 1.

TC 20:
Run: `node scripts/try.js delete`
Expected: `Cách dùng: node src/app.js delete <mã khoản chi>`; mã thoát 1.

TC 21:
Run: `node scripts/try.js delete ' gd016 '`
Expected: `Đã xóa GD016`; mã thoát 0.

TC 40:
Run: `node scripts/try.js delete GD016 + delete GD016`
Expected: `Đã xóa GD016`, `Không có khoản chi GD016`; mã thoát 1.

TC 41:
Run: `node scripts/try.js delete GD002 + total 2026-12`
Expected: `Không xóa được GD002: khoản chi tháng 11/2026 đã chốt`, `Ăn uống: 330.000 / 1.500.000 đ (22%)`, `Đi lại: 310.000 / 300.000 đ (103%) vượt hạn mức`, `Học tập: 350.000 / 500.000 đ (70%)`, `Giải trí: 430.000 / 400.000 đ (108%) vượt hạn mức`, `Khác: 90.000 / 200.000 đ (45%)`, `Tổng: 1.510.000 đ`; mã thoát 0.

Run: `npm test`
Expected: 18 pass, 0 fail (18 test hợp đồng; chỉ các lệnh chưa triển khai còn fail).

3. Đọc git diff và git status để kiểm đúng tệp; dừng để người duyệt kiểm, không chuyển task tiếp theo.

### Task 5: Ước lượng tiền mỗi ngày theo ngân sách còn lại

**Files:**
- Modify: `src/expenses.js`
- Modify: `src/app.js`
- Modify: `AGENTS.md`
- Create: `test/daily.test.js`

**Interfaces:**
- Consumes: Task 1: numberText, money, monthData; các lệnh đã thêm ở Task 2–4.
- Produces: dailyBudget; lệnh daily trong điều phối/cách dùng; test riêng cho phần mở.

1. Tối đa một mã danh mục, trim và so hoa/thường; mã rỗng hoặc dư tham số báo cách dùng. Lọc tháng hiện tại, cộng hạn mức/chi tiêu đúng phạm vi; dùng UTC lấy ngày cuối tháng và daysBetween + 1. Làm tròn Math.round(còn/ngày/1000)*1000; khi vượt báo số vượt và 0. Chỉ đọc dữ liệu. Thêm lệnh mẫu chạy thành công vào AGENTS.md và dòng daily vào USAGE. Test dữ liệu thật trên bản sao: tổng, từng mục, vượt, lỗi, không thay đổi dữ liệu; test TODAY cuối tháng, tháng 2 nhuận, đổi tháng, ngân sách còn 0.
2. Kiểm các tiêu chí 22, 23, 24, 25, 26, 27, 28, 29 của spec bằng các lệnh sau.

TC 22:
Run: `node scripts/try.js daily`
Expected: `Cả tháng | còn 1.390.000 đ | 14 ngày | 99.000 đ/ngày`; mã thoát 0.

TC 23:
Run: `node scripts/try.js daily an-uong`
Expected: `Ăn uống | còn 1.170.000 đ | 14 ngày | 84.000 đ/ngày`; mã thoát 0.

TC 24:
Run: `node scripts/try.js daily di-lai`
Expected: `Đi lại | vượt 10.000 đ | 14 ngày | 0 đ/ngày`; mã thoát 0.

TC 25:
Run: `node scripts/try.js daily giai-tri`
Expected: `Giải trí | vượt 30.000 đ | 14 ngày | 0 đ/ngày`; mã thoát 0.

TC 26:
Run: `node scripts/try.js daily ' AN-UONG '`
Expected: `Ăn uống | còn 1.170.000 đ | 14 ngày | 84.000 đ/ngày`; mã thoát 0.

TC 27:
Run: `node scripts/try.js daily An-Vat`
Expected: `Không có danh mục An-Vat`; mã thoát 1.

TC 28:
Run: `node scripts/try.js daily an-uong khac`
Expected: `Cách dùng: node src/app.js daily [mã danh mục]`; mã thoát 1.

TC 29:
Run: `node scripts/try.js daily '   '`
Expected: `Cách dùng: node src/app.js daily [mã danh mục]`; mã thoát 1.

Run: `npm test`
Expected: 27 pass, 0 fail (18 test hợp đồng và 9 test phần mở).

3. Đọc git diff và git status để kiểm đúng tệp; dừng để người duyệt kiểm, không chuyển task tiếp theo.

