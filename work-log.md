# Nhật ký Mini project 1

Đề đã chọn: expenses
Người chịu trách nhiệm: Phạm Việt An
Công cụ sử dụng: Codex Desktop.
Mô hình agent: GPT-6.1 Sol / Codex.
Preset quyền: approval never, filesystem unrestricted; không có hộp Request Review.
Hết hạn mức: không.

Tôi chọn đề chi tiêu cá nhân và thực hiện lần lượt: chuẩn bị repo, viết quy ước, hỏi đáp yêu cầu, duyệt spec, duyệt plan, kiểm từng task rồi commit. Các chặng được thực hiện trong cùng phiên Codex. Hai câu hỏi đầu được trao đổi trong lúc chuẩn bị và viết quy ước, trước khi thay đổi src/.

Chặng 0: tôi sao chép nguyên vẹn starter/expenses, kiểm npm test: 2 pass, 16 fail; node scripts/try.js list: cách dùng, mã thoát 1. Commit gốc 93af764. Không cài gói npm. Dùng Git Bash từ C:/Program Files/Git/bin/bash.exe; lần gọi shell trực tiếp bị chuyển sang WSL và không chạy được, nên chuyển sang gọi Git Bash qua PowerShell. Giữ workspace hiện tại và trích dẫn đường dẫn có khoảng trắng.

Chặng 1: tôi đọc src/, data/, package.json và scripts/try.js, viết 4 mục quy ước; chạy npm test và node scripts/try.js list 2026-11 (khung còn mã thoát 1 như dự kiến), duyệt và commit 991e111. Git author dùng tên Phạm Việt An và email noreply cục bộ.

## 1. Nhật ký làm việc với agent (AI-2)

| Lượt | Bước | Mình gửi gì (tóm tắt) | Agent đáp: hỏi gì, đề xuất gì, làm gì | Quyết định chốt |
|---|---|---|---|---|
| 1 | Brainstorm | Lời giao mở hỏi đáp theo đề | Tính cả hôm nay, hỗ trợ danh mục hoặc tổng tháng? Đề xuất daily [mã danh mục], gộp hạn mức khi không nhập mã. | Chốt tính cả hôm nay; xem từng danh mục hoặc cả tháng. |
| 2 | Brainstorm | Đồng ý tính cả hôm nay, hỗ trợ từng danh mục hoặc cả tháng | Làm tròn xuống hay gần nhất 1.000 đồng? Đề xuất xuống, vượt thì báo số vượt và 0 đ/ngày. | Chọn làm tròn gần nhất, khác đề xuất xuống; vượt trả 0 đ/ngày. |
| 3 | Brainstorm | Làm tròn gần nhất; vượt thì báo số vượt và 0 đ/ngày | Tính trực tiếp hay lưu kế hoạch vào tệp riêng? Khuyên chỉ đọc dữ liệu hiện có. | Chốt tính trực tiếp, không lưu kế hoạch. |
| 4 | Brainstorm | Tính trực tiếp, chỉ đọc dữ liệu hiện có | Trình bày thiết kế với mẫu output, lỗi, phạm vi; Điều gì sai hoặc còn thiếu? | Chốt thiết kế và phạm vi đã trình bày. |
| 5 | Brainstorm | Đúng rồi, không thiếu gì. Ghi spec. | Nhận xác nhận; ghi docs/specs/expenses.md, không sửa src/; dừng để duyệt spec. | Đồng ý ghi spec. |
| 6 | Plan | Lập plan theo lời giao cố định | Ghi docs/plans/expenses.md, 5 task, mỗi task có Files, Interfaces, Run/Expected; chưa viết mã. | Chia chức năng theo phụ thuộc; kiểm trước mỗi commit. |
| 7 | Task 1 | Làm Task 1 theo plan | Tạo `src/expenses.js`, sửa `src/app.js`; kiểm 6 tiêu chí; npm test 6 pass, 12 fail. | Chỉ làm Task 1; sau kiểm mới commit. |
| 8 | Task 2 | Làm Task 2 theo plan | Sửa `src/expenses.js`, `src/app.js`; kiểm 4 tiêu chí; npm test 7 pass, 11 fail. | Chỉ làm Task 2; sau kiểm mới commit. |
| 9 | Task 3 | Làm Task 3 theo plan | Sửa `src/expenses.js`, `src/app.js`; kiểm 18 tiêu chí; npm test 14 pass, 4 fail. | Chỉ làm Task 3; sau kiểm mới commit. |
| 10 | Task 4 | Làm Task 4 theo plan | Sửa `src/expenses.js`, `src/app.js`; kiểm 7 tiêu chí; npm test 18 pass, 0 fail. | Chỉ làm Task 4; sau kiểm mới commit. |
| 11 | Task 5 | Làm Task 5 theo plan | Sửa `src/expenses.js`, `src/app.js`, `AGENTS.md`; tạo `test/daily.test.js`; kiểm 8 tiêu chí; npm test 27 pass, 0 fail (18 hợp đồng + 9 phần mở). | Chỉ làm Task 5; sau kiểm mới commit. |

## 2. Duyệt spec và plan

| STT | Tài liệu | Chỗ | Quyết định | Lý do |
|---|---|---|---|---|
| 1 | Spec | TC 1–8, 42–43: list, total | Giữ | Đối chiếu hợp đồng và GD015 ghi muộn: phải sắp theo ngày, ghi chú GD014 rỗng thành -, có mục chưa chi và làm tròn 107,5% thành 108%. |
| 2 | Spec | Bổ sung TC 30–43 sau bản nháp 29 tiêu chí | Sửa | Bản nháp thiếu kiểm lỗi ưu tiên và việc giữ dữ liệu khi lỗi. Đã thêm ngày/số tiền/danh mục cùng sai, mã có khoảng trắng, chuỗi thêm và xóa, tháng mặc định và định dạng tháng một chữ số. |
| 3 | Spec | daily và câu ước lượng | Giữ | Tôi chọn làm tròn gần nhất thay vì xuống; 1.170.000/14 = 83.571,43 nên in 84.000 đ/ngày, không cam kết trần tuyệt đối. |
| 4 | Spec | Phạm vi và người duyệt | Giữ | Đủ bốn lệnh hợp đồng, phần mở có 8 tiêu chí; không biểu đồ/Excel; người duyệt là Phạm Việt An, trạng thái đã duyệt. |
| 5 | Plan | Thứ tự và Files/Interfaces của 5 task | Giữ | list/helper trước total; thêm và xóa riêng; daily dùng chung tổng/định dạng. Không task ôm cả app, Consumes chỉ nhắc task trước. |
| 6 | Plan | Run/Expected phủ 43 tiêu chí | Giữ | Mỗi tiêu chí có lệnh riêng và output đầy đủ, kiểm cả mã thoát cuối chuỗi; npm test dự kiến tăng 6 → 7 → 14 → 18, cuối 27 khi thêm 9 ca daily. |
| 7 | Plan | Bước dừng và dữ liệu | Giữ | Không có npm install hay bước tự commit; tất cả lệnh ghi chạy bằng scripts/try.js, task cuối bổ sung lệnh mới vào AGENTS.md. |

## 3. Kiểm từng task

| Task | Commit | Ai làm | Lệnh kiểm đã chạy | Kết quả | Quyết định | Ghi chú |
|---|---|---|---|---|---|---|
| Task 1 | 55b55ed | Agent | `node scripts/try.js list 2026-11`; `node scripts/try.js list 2026-12`; `node scripts/try.js list`; `node scripts/try.js list 2027-01`; `node scripts/try.js list 2026-13`; `node scripts/try.js list 2026-1`; `npm test` | 6/6 tiêu chí đúng toàn bộ output và mã thoát; npm test 6 pass, 12 fail. | Giữ | Đã đọc git diff và git status; chỉ đúng tệp task, không thay đổi dữ liệu gốc. Các test fail còn lại là chức năng của task sau, như Expected trong plan. |
| Task 2 | 1dbb4b3 | Agent | `node scripts/try.js total 2026-12`; `node scripts/try.js total 2027-01`; `node scripts/try.js total 12-2026`; `node scripts/try.js total`; `npm test` | 4/4 tiêu chí đúng toàn bộ output và mã thoát; npm test 7 pass, 11 fail. | Giữ | Đã đọc git diff và git status; chỉ đúng tệp task, không thay đổi dữ liệu gốc. Các test fail còn lại là chức năng của task sau, như Expected trong plan. |
| Task 3 | 5ce8ca5 | Agent | `node scripts/try.js add 2026-12-18 35000 an-uong Cơm trưa`; `node scripts/try.js add 2026-02-30 35000 an-uong`; `node scripts/try.js add 2026-12-19 35000 an-uong`; `node scripts/try.js add 2026-12-18 35k an-uong`; `node scripts/try.js add 2026-12-18 35000 an-vat`; `node scripts/try.js add 2026-12-18 35000`; `node scripts/try.js add 2026-11-30 1000 AN-UONG`; `node scripts/try.js add 2026-12-18 35000 an-uong + add 2026-12-18 1000 khac`; `node scripts/try.js add 2026-12-18 0 an-uong`; `node scripts/try.js add 2026-12-18 -5000 an-uong`; `node scripts/try.js add 2026-12-18 35.000 an-uong`; `node scripts/try.js add 2026-02-30 35k an-vat`; `node scripts/try.js add 2026-12-19 35k an-vat`; `node scripts/try.js add 2026-12-18 35k an-vat`; `node scripts/try.js add 2026-12-18 35000 ' AN-UONG '`; `node scripts/try.js add 2026-12-18 35000 ' An-Vat '`; `node scripts/try.js add 2026-12-18 0 an-uong + total 2026-12`; `node scripts/try.js add 2026-11-30 1000 khac + list 2026-11`; `npm test` | 18/18 tiêu chí đúng toàn bộ output và mã thoát; npm test 14 pass, 4 fail. | Giữ | Đã đọc git diff và git status; chỉ đúng tệp task, không thay đổi dữ liệu gốc. Các test fail còn lại là chức năng của task sau, như Expected trong plan. |
| Task 4 | bdd5254 | Agent | `node scripts/try.js delete GD016`; `node scripts/try.js delete GD002`; `node scripts/try.js delete GD999`; `node scripts/try.js delete`; `node scripts/try.js delete ' gd016 '`; `node scripts/try.js delete GD016 + delete GD016`; `node scripts/try.js delete GD002 + total 2026-12`; `npm test` | 7/7 tiêu chí đúng toàn bộ output và mã thoát; npm test 18 pass, 0 fail. | Giữ | Đã đọc git diff và git status; chỉ đúng tệp task, không thay đổi dữ liệu gốc. Các test fail còn lại là chức năng của task sau, như Expected trong plan. |
| Task 5 | 2d20bad | Agent | `node scripts/try.js daily`; `node scripts/try.js daily an-uong`; `node scripts/try.js daily di-lai`; `node scripts/try.js daily giai-tri`; `node scripts/try.js daily ' AN-UONG '`; `node scripts/try.js daily An-Vat`; `node scripts/try.js daily an-uong khac`; `node scripts/try.js daily '   '`; `npm test` | 8/8 tiêu chí đúng toàn bộ output và mã thoát; npm test 27 pass, 0 fail. | Giữ | Đã đọc git diff và git status; chỉ đúng tệp task, không thay đổi dữ liệu gốc. 9 ca phần mở kiểm thêm TODAY khác, biên cuối tháng và không ghi dữ liệu. |

## 4. Yêu cầu đã gửi

Các lời giao cố định được chép nguyên văn để đối chiếu với đề; lượt 2–5 ghi các quyết định tôi đã chốt trong phần hỏi đáp.

### Lượt 1

```text
Mình muốn hỏi đáp trước khi làm, chưa viết code. Repo đã có hợp đồng 4 lệnh trong docs/contract.md (giữ nguyên, không đổi) và file quy ước AGENTS.md. Yêu cầu của Minh: "Mình ghi chi tiêu vào ghi chú điện thoại, cuối tháng cộng tay mới biết tháng này lại vượt. Bạn làm giúp mình cái sổ chi tiêu chạy trên máy: ghi khoản chi, xem theo tháng, so với hạn mức từng mục. Với lại giữa tháng mình hay không biết còn được tiêu bao nhiêu nữa."
Hãy đọc dự án rồi hỏi mình từng câu một về phần chưa rõ, mỗi câu kèm vài phương án và phương án bạn khuyên. Dừng lại chờ mình trả lời; mình trả lời ngắn.
Khi đã đủ, nêu các cách làm kèm đề xuất để mình chọn, rồi trình bày lại thiết kế; cuối phần trình bày hỏi "Điều gì sai hoặc còn thiếu?".
Chỉ khi mình xác nhận mới ghi spec vào docs/specs/expenses.md. Dưới tiêu đề ghi một dòng "Người duyệt: (chờ) · Trạng thái: chờ duyệt". Ba mục: User story ("Là ..., mình muốn ..., để ..."); Tiêu chí chấp nhận (đánh số; mỗi tiêu chí ghi lệnh node scripts/try.js trong dấu backtick → kết quả in ra đúng từng chữ trong dấu backtick → mã thoát; có cả trường hợp lỗi); Ngoài phạm vi.
Không sửa tệp nào khác, không commit. Ghi spec xong thì dừng, chưa lập plan.
```

### Lượt 2

```text
Đồng ý tính cả hôm nay, hỗ trợ từng danh mục hoặc cả tháng
```

### Lượt 3

```text
Làm tròn gần nhất; vượt thì báo số vượt và 0 đ/ngày
```

### Lượt 4

```text
Tính trực tiếp, chỉ đọc dữ liệu hiện có
```

### Lượt 5

```text
Đúng rồi, không thiếu gì. Ghi spec.
```

### Lượt 6

```text
Lập plan cho spec đã duyệt docs/specs/expenses.md (mình đã sửa trực tiếp trong tệp và đã commit). Đọc lại spec, docs/contract.md và AGENTS.md rồi lưu plan vào docs/plans/expenses.md.
Đầu plan ghi một dòng **Spec:** `docs/specs/expenses.md`. Chia thành các task nhỏ, mỗi task có tiêu đề "### Task N: tên", mục **Files:** (Create hoặc Modify từng tệp), mục **Interfaces:** (Consumes chỉ nhắc task đứng trước; Produces), rồi các bước. Task nào cũng có dòng Run: với lệnh trong dấu backtick và dòng Expected: với kết quả cụ thể; không viết "chạy ổn", "đảm bảo...". Mỗi tiêu chí của spec phải có lệnh kiểm ở một task nào đó. Bước cuối của mỗi task là dừng để mình đọc diff, không có bước commit.
Không viết mã, không sửa tệp nào khác, không commit. Viết plan xong thì dừng, chưa làm theo plan.
```

### Lượt 7

```text
Làm Task 1 trong plan docs/plans/expenses.md. Chỉ làm đúng task này, chạy các lệnh kiểm (Run) của task và báo kết quả. Không sửa data/, không commit.
```

### Lượt 8

```text
Làm Task 2 trong plan docs/plans/expenses.md. Chỉ làm đúng task này, chạy các lệnh kiểm (Run) của task và báo kết quả. Không sửa data/, không commit.
```

### Lượt 9

```text
Làm Task 3 trong plan docs/plans/expenses.md. Chỉ làm đúng task này, chạy các lệnh kiểm (Run) của task và báo kết quả. Không sửa data/, không commit.
```

### Lượt 10

```text
Làm Task 4 trong plan docs/plans/expenses.md. Chỉ làm đúng task này, chạy các lệnh kiểm (Run) của task và báo kết quả. Không sửa data/, không commit.
```

### Lượt 11

```text
Làm Task 5 trong plan docs/plans/expenses.md. Chỉ làm đúng task này, chạy các lệnh kiểm (Run) của task và báo kết quả. Không sửa data/, không commit.
```

## 5. Kiểm tra bàn giao

Tôi đã hoàn tất 5 task; trước mỗi commit đều kiểm Run/Expected, npm test và diff/status. Task 1: 55b55ed; Task 2: 1dbb4b3; Task 3: 5ce8ca5; Task 4: bdd5254; Task 5: 2d20bad.

Kết quả cuối: npm test đạt 27/27 ca, gồm 18 hợp đồng và 9 phần mở; check.mjs đạt 25/25 mục, 43/43 tiêu chí spec đúng. Dữ liệu gốc, scripts/, package.json, hợp đồng và test hợp đồng không đổi. Git sạch.

Tôi tạm dừng sau Task 3 rồi tiếp tục Task 4–5. Đã push đủ 9 commit lên origin/master tại git@github-work:PhamVietAn/HN-KS24-CNTT2_AIDD_MiniProject1_PhamVietAn.git; SHA remote trùng HEAD 2d20badcdc2eff9ec19ea703d88b8095446a6fc6. Bàn giao mã nguồn qua GitHub, không dùng file ZIP; nhật ký lưu ở submission/work-log.md, ngoài repo theo cấu trúc đề.

Trước chặng Plan, công cụ hỗ trợ gặp lỗi đường dẫn có khoảng trắng bị giữ dạng %20. Đã sửa bằng fileURLToPath và amend commit Spec để chốt cách ghi mã thoát của chuỗi trước khi tạo Plan. Không thay đổi spec sau khi bắt đầu các task.
