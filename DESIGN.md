---
name: Học Nhật · Hàn · Anh
description: Mỗi ngôn ngữ là một quyển vở, việc hôm nay ghi trên nhãn vở.
colors:
  bia-nhat: "#b3261e"
  bia-han: "#1f4fbf"
  bia-anh: "#0f7a5a"
  giay: "#ffffff"
  muc: "#1c1a22"
  dung: "#17694a"
  sai: "#a63a00"
typography:
  title:
    fontFamily: "Be Vietnam Pro, system-ui, sans-serif"
    fontSize: "28px"
    fontWeight: 700
    lineHeight: 1.2
  body:
    fontFamily: "Be Vietnam Pro, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
rounded:
  nhan: "6px"
  o: "8px"
spacing:
  sm: "8px"
  md: "16px"
  lg: "24px"
---

# Thiết kế: Nhãn vở

## Overview
App học hằng ngày trên điện thoại. Màu bìa cho biết đang ở ngôn ngữ nào; nhãn trắng viền đôi ghi việc hôm nay; dòng kẻ chấm ngăn các mục; con dấu tròn báo đã đủ bài. Luyện và tra cứu quan trọng ngang nhau.

Nguồn chung: `nhat/nhan-vo.css`, `han/nhan-vo.css`, `anh/nhan-vo.css`. Ba bản chỉ khác khối màu đầu tệp, vì mỗi thư mục là một app riêng chạy ngoại tuyến. Sửa một bản thì sửa cả ba.

## Colors
- `--bia`: nền thanh trên, bìa, nút chính. Chữ trên đó luôn trắng.
- `--mau`: chữ, biểu tượng, viền nhấn trên nền giấy. Ở chế độ tối nó sáng hơn `--bia`; không dùng `--mau` làm nền cho chữ trắng.
- `--nhat-mau`: ô chưa chọn trong dải cấp, nhãn cấp độ.
- `--muc`, `--mo`: chữ chính, chữ phụ. `--ke`, `--ke-dam`: đường kẻ, viền ô nhập và dòng chấm.
- `--dung`, `--sai`: chỉ dùng cho đúng và sai. `--sai` là màu cam đất để không lẫn với đỏ của tiếng Nhật.
- Mọi màu có bản tối trong cùng tệp. Chữ phải đạt tương phản 4,5:1.

## Typography
Be Vietnam Pro cho giao diện; Noto Sans JP và Noto Sans KR cho chữ đang học. Chữ nội dung 15–16px, chữ phụ nhỏ nhất 12px (riêng số lượng trong dải cấp 11,5px). Không viết hoa toàn bộ, không giãn chữ. Số dùng `tabular-nums`.

## Layout
Rộng tối đa 1120px, lề 16px, khoảng cách theo bội số 8px. Dưới 860px thanh chuyển trang nằm ở đáy; từ 860px nằm trên thanh màu. Trang chừa 64px ở đáy cho thanh này.

Mỗi trang một việc:
- Trang luyện chia theo đường dẫn: `#hom-nay` (bài hôm nay, tra cứu, chuyên cần), `#ke-hoach`, `#lo-trinh`, `#viet-cau`, `#tuy-chinh` (cấp độ, dạng bài, giọng đọc, sao lưu). Ba trang sau có nút lùi về Hôm nay.
- Bảng tuần: từ 641px hiện các ngày thành cột; hẹp hơn chỉ hiện ngày đang chọn, thả khối lên tên ngày để chuyển.
- Trang tra cứu: thanh mục, ô tìm, bộ lọc, rồi tới nội dung. Lời giới thiệu nằm trong mục gập.
- Nút bắt đầu ở trang viết tay dính đáy màn hình.

## Elevation & Depth
Phẳng. Phân lớp bằng màu bìa và đường kẻ, không đổ bóng, không làm mờ nền.

## Shapes
Ô và nút bo 8px, nhãn bo 6px. Hình tròn chỉ dành cho con dấu, nút loa và ô đánh dấu đã thuộc.

## Components
- **Nhãn** (`.nv-nhan`): chỉ một nhãn trên một trang, dành cho việc hôm nay hoặc bìa ở trang chủ.
- **Con dấu** (`.nv-dau-son`): viền chấm khi chưa đủ bài, đặc màu khi đủ.
- **Dải cấp** (`.nv-cap`): độ rộng ô theo số từ thật của cấp đó.
- **Ô tra cứu** (`.nv-tim`): mở trang tra cứu với `?q=`; dải cấp dùng `?lv=`.
- **Thanh chuyển trang** (`.nv-day`): trang đang mở có `aria-current`.
- **Hàng từ**: ngăn bằng dòng chấm, không đóng khung từng từ.
- Biểu tượng là SVG nét 1,8px. Vùng bấm cao ít nhất 44px.

## Do's and Don'ts
- Nên: giữ màu riêng của từng ngôn ngữ, biểu tượng app và con dấu.
- Nên: chạy lại việc cập nhật `VER` và `FILES` trong `sw.js` sau mỗi lần sửa.
- Không: đảo thứ tự mảng dữ liệu hay đổi mã bài, tiến độ của người học sẽ lệch.
- Không: thêm phông, vạch màu ở cạnh thẻ, chữ hoa nhỏ phía trên tiêu đề, ký tự Unicode thay biểu tượng.
