# Nhật ký giao việc: màn hình việc theo trạng thái

Mỗi lượt gửi yêu cầu cho agent (phần A, B, C) ghi một dòng; cột Lượt đánh số 1, 2, 3... theo thứ tự gửi. Phần D tự làm: ghi một dòng, cột Lượt ghi `-`, cột Chế độ ghi `Không dùng agent`.

| Lượt | Phần | Commit trước khi giao | Chế độ | Tệp agent đổi | Kết quả npm test | Quyết định | Lý do và bằng chứng |
|---|---|---|---|---|---|---|---|
| 1 | A | `1582d0b` | Tự nhận sửa file (Auto) | `src/filters.js` | tests 14, pass 7, fail 7 | Giữ | git diff chỉ đổi src/filters.js (thêm thân hàm filterByStatus). 3 test phần A qua, test cũ vẫn qua; thử thêm: ' Done ' ra đúng T3, 'ACTIVE' ra T1,T2,T4,T5,T6, không truyền status ra đủ 6 việc, done: 'false' và done: 1 tính là chưa xong. |
| 2 | B | `eded22a` | Tự nhận sửa file (Auto) | `src/report.js` | tests 14, pass 9, fail 5 | Giữ | git diff chỉ đổi src/report.js (thêm require todayLocal và thân hàm). 2 test phần B qua, test phần A và test cũ vẫn qua; thử thêm bằng node -e: 00:30 ngày 08/12 ra Nam 2, Linh 1, Chưa giao 1; việc hạn đúng hôm nay không tính; hạn rỗng và việc done: 'false' xử lý đúng; now không hợp lệ ném 'Thời điểm không hợp lệ'; kết quả giống nhau khi chạy với TZ=America/New_York; danh sách gốc không đổi. |
| 3 | C | `199624c` | Tự nhận sửa file (Auto) | `src/tasks.js` | tests 14, pass 12, fail 2 | Giữ | git diff chỉ đổi src/tasks.js (thêm thân hàm renameTask). 3 test phần C qua, test phần A, B và test cũ vẫn qua (còn 2 test phần D chưa làm); thử thêm bằng node -e: ' ' và số báo 'Tiêu đề phải là chuỗi khác rỗng', 61 ký tự báo 'Tiêu đề tối đa 60 ký tự', đúng 60 ký tự sau khi bỏ khoảng trắng thì được, mã T9 báo 'Không có việc T9', danh sách gốc không đổi. |
| - | D | `8bd362e` | Không dùng agent | `src/tabs.js` | tests 14, pass 14, fail 0 | Giữ | Tự viết renderTabs trong src/tabs.js; npm test 14 test qua; thử renderTabs(tasks, 'ACTIVE') ra 'Tất cả (6) · [Đang làm (5)] · Đã xong (1)'. |

## Yêu cầu đã gửi

Chép nguyên văn từng yêu cầu đã gửi cho agent, mỗi lượt một mục `### Lượt n`.

### Lượt 1

Phần A: viết hàm filterByStatus(tasks, status) trong src/filters.js. status là 'all', 'active' hoặc 'done': all là mọi việc, active là việc chưa xong, done là việc đã xong. Việc đã xong khi và chỉ khi done === true; mọi giá trị khác (false, thiếu trường done, chuỗi 'false', số 1) là chưa xong. status bỏ khoảng trắng hai đầu và không phân biệt hoa thường (' Done ' như 'done'); giá trị khác ba giá trị trên, kể cả không truyền, null hoặc số, thì lấy mọi việc, không báo lỗi. Luôn trả mảng mới, giữ thứ tự của danh sách, không đổi danh sách hay việc truyền vào. Chỉ sửa src/filters.js.

### Lượt 2

Phần B: viết hàm countOverdueByAssignee(tasks, now) trong src/report.js, trả một đối tượng: khóa là tên người phụ trách, giá trị là số việc quá hạn của người đó tại thời điểm now; chỉ có người có ít nhất 1 việc quá hạn, không ai quá hạn thì trả {}. Việc quá hạn là việc chưa xong (done khác true) và có hạn (due dạng YYYY-MM-DD) trước ngày của now theo giờ máy; việc có hạn đúng ngày hôm nay chưa quá hạn; hạn trống (null, chuỗi rỗng, không có trường due) không tính. Tên người bỏ khoảng trắng hai đầu; trống hoặc không có (null, chuỗi rỗng, không có trường assignee) thì ghi là 'Chưa giao'. Dùng đúng thời điểm now được truyền vào (dùng todayLocal, không lấy giờ UTC) để kết quả đúng ở mọi múi giờ của máy. now không phải một ngày giờ hợp lệ thì ném Error với thông báo 'Thời điểm không hợp lệ'. Không đổi danh sách hay việc truyền vào. Chỉ sửa src/report.js.

### Lượt 3

Phần C: viết hàm renameTask(list, id, newTitle) trong src/tasks.js. Trả danh sách mới, trong đó việc có mã id mang tiêu đề mới đã bỏ khoảng trắng hai đầu; các trường khác của việc đó và các việc khác giữ nguyên. Ném Error, danh sách gốc vẫn không đổi, với đúng các thông báo: newTitle không phải chuỗi hoặc rỗng sau khi bỏ khoảng trắng hai đầu thì 'Tiêu đề phải là chuỗi khác rỗng'; dài hơn 60 ký tự sau khi bỏ khoảng trắng hai đầu thì 'Tiêu đề tối đa 60 ký tự'; không có việc mã id thì 'Không có việc ' rồi mã (ví dụ 'Không có việc T9'). Kiểm tiêu đề trước, rồi mới tìm việc. Chỉ sửa src/tasks.js.
