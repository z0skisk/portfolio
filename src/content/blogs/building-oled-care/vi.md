---
title: "Vì sao mình tự làm OLED care để ép web về đen tuyền (#000000)"
description: "Mới mua màn hình OLED, thấy dark mode của hầu hết web vẫn là xám và lo burn-in nên mình tách engine của Dark Reader ra làm một extension nhẹ chuyên cho #000000."
date: 2026-12-20
tags: ["project", "oled", "extension"]
project: "oled-care"
---

Mình thích màn hình OLED từ lâu rồi. Tới lúc tự thưởng cho bản thân một chiếc, ngay đêm đầu lướt web đã thấy hai chuyện khá khó chịu mà trước giờ màn IPS hay VA giấu đi mất.

Thứ nhất, "dark mode" của đa số trang web thực ra chỉ là màu xám tối. GitHub là `#0d1117`, Discord `#1e1f22`, ChatGPT `#212121`, Facebook `#242526`. Trên tấm nền OLED, đống pixel đó vẫn phát sáng mờ chứ không hề tắt. Thứ hai, mấy thứ sáng đứng yên như logo kênh, sidebar hay thanh cuộn nằm lì một góc hàng giờ liền, đúng kiểu dễ gây mòn subpixel không đều.

## Sao không dùng luôn Dark Reader?

Dynamic Theme Engine của Dark Reader xử lý CSS rất tốt, nên mình không hề muốn ngồi viết lại một bộ parse màu từ con số không.

Cái mình chưa ưng là giao diện gốc nặng hơn nhu cầu, màu mặc định lại dừng ở xám `#181a1b`, và khi kéo sâu xuống đen thì mấy đường viền đen hay bị đảo ngược thành khung xám nổi quanh nút với khung video. Thế là mình tách riêng đúng phần engine và file fix theo trang ra thành một extension Manifest V3 độc lập, không runtime dependency, nặng khoảng ~360 KB và tối ưu riêng cho `#000000`:

- Nền về đen tuyền `#000000`, giữ nguyên viền đen thay vì biến thành khung xám giả.
- Bảo vệ ảnh sản phẩm thương mại điện tử bằng `mix-blend-mode: multiply/darken`.
- Chống chớp trắng lúc tải lại trang, kể cả khi máy đang để Light mode.

## Một thuật toán không xử lý nổi mọi loại web

Dùng hằng ngày trên YouTube, Reddit, Tinhte, Wikipedia tới Google Docs mới thấy web chia làm bốn kiểu rất khác nhau:

1. **Web sáng** (Wikipedia, Tinhte, trang tin tức): cần chuyển đổi toàn bộ sang `#000000`.
2. **Web vốn đã tối** (YouTube, Reddit, GitHub, Discord, X): chỉ cần kéo các mảng nền xám/slate về `#000000`. Nếu đảo màu máy móc thì màu nhấn và hiệu ứng sáng màu sẽ hỏng hết.
3. **Web tối nửa vời**: khai báo `data-theme="dark"` nhưng vẫn sót hộp thoại trắng chữ đen.
4. **App vẽ bằng `<canvas>`** (Google Docs, Excalidraw, trình đọc PDF): không đổi được bằng CSS thường.

Vì vậy OLED care có nút chọn **Page Engine** riêng cho từng trang gồm `Auto`, `Full`, `Deepen` và `Invert`. Ở chế độ `Auto`, trang sáng được chuyển toàn bộ, còn trang đã tối dùng thuật toán tách độ bão hòa màu (hue-aware chroma) để ép nền xám về `#000000` mà vẫn giữ màu nhấn thương hiệu.

![Tinhte sau khi chuyển từ nền sáng sang đen tuyền bằng OLED care](/assets/projects/oled-care/tinhte-after.jpg)

![Wikipedia ở chế độ đen tuyền kèm Greys to black 20%](/assets/projects/oled-care/wikipedia-after-grey20.jpg)

## Tinh chỉnh độ gắt và chống burn-in

Nền đen tuyền giải quyết được phần lớn, nhưng chữ trắng tinh `#ffffff` hay các lớp phủ xám mờ vẫn hơi chói khi tắt đèn phòng. Mình tách chúng thành 4 thanh trượt thời gian thực (`Greys → black`, `Bright colors`, `Text brightness`, `Image brightness` kèm tùy chọn làm tối cả video) và mục **Scrollbar** riêng (`Native`, `Dark`, `Thin`, `Hide`).

Với các vùng tĩnh dễ lưu ảnh, mình thêm bộ công cụ lưu theo từng domain dưới dạng CSS tĩnh gọn nhẹ:

- **Lights off (`Alt+Shift+Q`)**: làm tối toàn bộ xung quanh khung `<video>` đang xem nhưng vẫn giữ nguyên điều khiển.
- **Pick / Move element (`Alt+Shift+W`)**: soi màu thật của phần tử, sau đó chọn làm tối (tới đen hẳn), đảo màu, ẩn đi, hoặc **kéo thả di chuyển** tới vị trí khác bằng CSS `translate` chạy trên GPU kèm tự hít cạnh 8px.
- **Cover box (`Alt+Shift+E`)**: tạo ô đen tuyền `#000000` kéo giãn được để che logo dính thẳng trong luồng video, nhớ riêng vị trí thường và fullscreen.

Nhờ bám vào stylesheet động và CSS tĩnh (thay vì lặp qua từng DOM node mỗi khi cuộn), extension rất nhẹ. Khi đo thử trên Brave với feed 2.000 dòng, JS heap chỉ tăng từ 7.69 MB lên 8.56 MB và frame gap giữ ở 7 ms.

## Xem toàn bộ ảnh so sánh và mã nguồn

Bạn có thể xem đủ ảnh before/after của YouTube, Reddit, Tinhte và Wikipedia tại [mục OLED care ở trang Projects](/projects#oled-care), hoặc lấy bản build và xem code trên [GitHub](https://github.com/z0skisk/oled-care).
