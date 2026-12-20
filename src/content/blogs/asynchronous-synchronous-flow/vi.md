---
title: "Luồng chạy đồng bộ và bất đồng bộ trong JavaScript"
description: "Cách code blocking, event loop (microtask vs task queue), Promise và async/await thực sự xếp thứ tự chạy."
date: 2026-01-15
tags: ["javascript", "async"]
---

JavaScript chạy trên một luồng chính (single-threaded), tức tại một thời điểm call stack chỉ xử lý được một đoạn code. Hiểu rõ thứ gì chạy ngay và thứ gì phải xếp hàng chờ giúp tránh được rất nhiều bug lệch thứ tự.

## Code đồng bộ chặn toàn bộ phía sau

Code đồng bộ chạy lần lượt từng dòng. Nếu một dòng giữ CPU mất 3 giây, trình duyệt không thể vẽ lại giao diện hay nhận cú click nào trong suốt khoảng thời gian đó:

```typescript
function waitFor(ms: number): void {
  const end = Date.now() + ms;
  while (Date.now() < end) {} // vòng lặp chờ, khóa cứng luồng chính
}

console.log("Trước");
waitFor(3000);
console.log("Sau"); // chỉ chạy sau khi hết 3 giây đóng băng
```

## Code bất đồng bộ giao việc rồi quay lại sau

Với timer, request mạng hay đọc file, JavaScript giao phần chờ cho Web API của trình duyệt hoặc runtime, chạy nốt phần code đồng bộ đang có trên call stack, rồi mới lấy callback ra xử lý khi có kết quả.

### Microtask queue và Task queue (chỗ rất hay nhầm)

Event loop thực ra không chỉ có một hàng đợi. Mỗi khi call stack trống, JavaScript luôn xả sạch **microtask queue** (Promise `.then` / `catch` / `finally`, `queueMicrotask`) *trước* khi lấy một callback tiếp theo từ **task queue** (hay macrotask: `setTimeout`, `setInterval`, sự kiện DOM):

```typescript
console.log("1: sync");

setTimeout(() => {
  console.log("4: setTimeout (task queue)");
}, 0);

Promise.resolve().then(() => {
  console.log("3: Promise (microtask queue)");
});

console.log("2: sync");
```

Dù `setTimeout` để `0ms`, callback của Promise vẫn luôn chạy trước:

```plaintext
1: sync
2: sync
3: Promise (microtask queue)
4: setTimeout (task queue)
```

## Khi nào dùng callback, async/await hay Promise.all

- **Callback** vẫn hợp với sự kiện lặp lại nhiều lần như `addEventListener`.
- **`async/await`** dễ đọc theo chiều dọc, hợp khi bước sau phụ thuộc dữ liệu của bước trước:

```typescript
async function loadUser(id: number): Promise<void> {
  try {
    const user = await fetchUser(id);
    console.log(user.name);
  } catch (err) {
    console.error(err);
  }
}
```

- **`Promise.all`** nên dùng khi nhiều request độc lập nhau, tránh `await` nối đuôi làm tổng thời gian chờ cộng dồn:

```typescript
// Chạy song song cả 2 thay vì chờ xong user mới gọi posts
const [user, posts] = await Promise.all([fetchUser(id), fetchPosts(id)]);
```
