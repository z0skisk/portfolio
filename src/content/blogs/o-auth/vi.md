---
title: "OAuth 2.0 hoạt động thế nào mà không cần đưa mật khẩu?"
description: "Cách luồng Authorization Code của OAuth 2.0 chạy thực tế, vai trò của PKCE và phân biệt Authentication với Authorization."
date: 2026-01-15
tags: ["OAuth", "web"]
---

OAuth 2.0 là chuẩn mở về ủy quyền (authorization), cho phép một ứng dụng truy cập tài nguyên của bạn ở hệ thống khác mà không bao giờ phải giữ mật khẩu của bạn. Thay vì đưa thông tin đăng nhập cho bên thứ ba, bạn đăng nhập trực tiếp tại nhà cung cấp (ví dụ Google), chọn quyền muốn cấp, và ứng dụng chỉ nhận lại một **access token** giới hạn trong phạm vi đó.

## Ví dụ thực tế

Chẳng hạn khi bạn nối Outlook với Gmail, hoặc cho một app đặt lịch đọc Google Calendar. Ứng dụng bên thứ ba phải gọi API của Google thay bạn, và access token chính là thứ chứng minh bạn đã đồng ý kèm danh sách quyền cụ thể (chỉ đọc hay được tạo, sửa, xoá).

OAuth 2.0 thay thế bản 1.0 trước đây vốn an toàn nhưng quy trình ký request quá rườm rà khi triển khai.

![Sơ đồ luồng OAuth 2.0 của Google](/assets/blogs/o-auth/1.png)

## Các bước của Authorization Code flow

Ở web có backend, bước đổi mã lấy token chạy trên server để giấu client secret. Còn với app trình duyệt (SPA) hoặc mobile không thể giấu secret an toàn, luồng này dùng thêm **PKCE** (Proof Key for Code Exchange) để kẻ gian dù chặn được mã trên URL cũng không đổi ra token được.

1. **Authorization request**: ứng dụng chuyển bạn sang server xác thực của Google kèm danh sách quyền (scopes) và địa chỉ quay về.
2. **Đăng nhập (Authentication)**: bạn đăng nhập thẳng trên trang Google, không nhập mật khẩu vào app bên thứ ba.
3. **Cấp quyền (Authorization)**: Google hiện rõ ứng dụng đang xin những quyền gì để bạn xác nhận hoặc từ chối.
4. **Authorization code**: Google trả về một mã ngắn hạn gọi là `authorization code`. Mã này chỉ chứng minh bạn đã đồng ý, bản thân nó chưa gọi được API tài nguyên.
5. **Đổi token**: ứng dụng gửi mã này (kèm client secret từ backend, hoặc PKCE verifier nếu là public client) lên Google để nhận `access token`.
6. **Gọi API**: ứng dụng đính `access token` vào request gọi Gmail/Drive API trong đúng phạm vi bạn đã cấp.

## Vài thuật ngữ hay gặp

- **Resource Owner**: người dùng (bạn, chủ sở hữu dữ liệu).
- **Client**: ứng dụng hoặc website bên thứ ba xin quyền.
- **Authorization Server**: server xác nhận quyền và cấp token (ví dụ Google OAuth Server).
- **Resource Server**: server chứa dữ liệu thật và phục vụ API (Google Drive API, Gmail API).
- **Authentication vs Authorization**: *authentication* là xác thực **bạn là ai**; *authorization* là ủy quyền **ứng dụng được phép làm gì**.

## Nguồn

[Sử dụng OAuth 2.0 để truy cập Google APIs](https://developers.google.com/identity/protocols/oauth2?hl=vi)
