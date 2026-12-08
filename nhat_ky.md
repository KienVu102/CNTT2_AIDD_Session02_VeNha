# Nhật ký giao việc: màn hình việc theo trạng thái

Mỗi lượt gửi yêu cầu cho agent (phần A, B, C) ghi một dòng; cột Lượt đánh số 1, 2, 3... theo thứ tự gửi. Phần D tự làm: ghi một dòng, cột Lượt ghi `-`, cột Chế độ ghi `Không dùng agent`.

| Lượt | Phần | Commit trước khi giao | Chế độ | Tệp agent đổi | Kết quả npm test | Quyết định | Lý do và bằng chứng |
|---|---|---|---|---|---|---|---|
| 1 | A | `1582d0b` | Tự nhận sửa file (Auto) | `src/filters.js` | tests 14, pass 7, fail 7 | Giữ | git diff chỉ đổi src/filters.js (thêm thân hàm filterByStatus). 3 test phần A qua, test cũ vẫn qua; thử thêm: ' Done ' ra đúng T3, 'ACTIVE' ra T1,T2,T4,T5,T6, không truyền status ra đủ 6 việc, done: 'false' và done: 1 tính là chưa xong. |

## Yêu cầu đã gửi

Chép nguyên văn từng yêu cầu đã gửi cho agent, mỗi lượt một mục `### Lượt n`.

### Lượt 1

Phần A: viết hàm filterByStatus(tasks, status) trong src/filters.js. status là 'all', 'active' hoặc 'done': all là mọi việc, active là việc chưa xong, done là việc đã xong. Việc đã xong khi và chỉ khi done === true; mọi giá trị khác (false, thiếu trường done, chuỗi 'false', số 1) là chưa xong. status bỏ khoảng trắng hai đầu và không phân biệt hoa thường (' Done ' như 'done'); giá trị khác ba giá trị trên, kể cả không truyền, null hoặc số, thì lấy mọi việc, không báo lỗi. Luôn trả mảng mới, giữ thứ tự của danh sách, không đổi danh sách hay việc truyền vào. Chỉ sửa src/filters.js.
