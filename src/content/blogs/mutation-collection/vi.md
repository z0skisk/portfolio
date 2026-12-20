---
title: "Thay đổi mảng trong khi đang lặp"
description: "Một bug thật trong dự án snake game khi xoá phần tử khỏi mảng ngay trong lúc đang duyệt xuôi bằng forEach."
date: 2025-12-19
tags: ["bug", "typescript"]
---

Khi làm phần server cho game snake nhiều người chơi, mình gặp một bug rất kinh điển nhưng lại dễ lọt lưới nếu nằm sâu trong codebase: sửa trực tiếp mảng ngay trong lúc đang lặp qua nó.

Đoạn code gây lỗi đại khái như sau:

```typescript
roomData.players.forEach((player) => {
  console.log("players left:", roomData.players.length);
  console.log("killing:", player.id);
  this.killPlayer(player.id, DeathReason.TimesUp);
});
```

**Output:**

```plaintext
app-1 | players left: 2
app-1 | killing: o-YtjCYy050TW9H0AAAB
```

## Chuyện gì xảy ra

Lúc bắt đầu vòng lặp, `roomData.players` có đúng 2 người và dòng log đầu cũng in `players left: 2`. Thế nhưng vòng lặp chỉ chạy đúng 1 lần, người chơi còn lại vẫn sống nguyên.

## Nguyên nhân

Hàm `killPlayer()` xoá trực tiếp người chơi khỏi `roomData.players`. Ngay khi xử lý xong phần tử ở index `0`, phần tử ở index `1` bị dồn sang trái thành index `0`, còn độ dài mảng giảm xuống `1`. Đến lượt kế tiếp `forEach` kiểm tra index `1`, thấy vượt ngoài mảng nên dừng luôn.

Thứ khó thấy ở bug này là dòng xoá mảng không nằm lộ thiên trong vòng lặp mà giấu bên trong một hàm con được gọi vào.

## Cách sửa

### Cách 1: Duyệt trên một bản copy

Nếu ưu tiên dễ đọc, chỉ cần copy nông mảng ra trước khi lặp:

```typescript
[...roomData.players].forEach((player) => {
  console.log("players left:", roomData.players.length);
  console.log("killing:", player.id);
  this.killPlayer(player.id, DeathReason.TimesUp);
});
```

Cách này tốn thêm một mảng phụ nhỏ, hoàn toàn không đáng kể với số người chơi trong phòng, nhưng đảm bảo mọi phần tử có mặt lúc bắt đầu đều được xử lý đủ. Duyệt qua một danh sách ID tách riêng (ví dụ `Object.keys(this.games[gameId].players)`) cũng cho kết quả tương tự.

### Cách 2: Lặp ngược từ cuối về đầu

Nếu không muốn tạo thêm bản copy (chẳng hạn trong vòng lặp chạy rất dày), cứ duyệt từ index cuối về `0`:

```typescript
for (let i = roomData.players.length - 1; i >= 0; i--) {
  const player = roomData.players[i];
  console.log("players left:", roomData.players.length);
  console.log("killing:", player.id);
  this.killPlayer(player.id, DeathReason.TimesUp);
}
```

**Output (phòng 3 người):**

```plaintext
app-1 | players left: 3
app-1 | killing: Dpq0vcWR1C6jwYKvAAAJ
app-1 | players left: 2
app-1 | killing: Zw6lzr0fQW-rQQ3tAAAF
app-1 | players left: 1
app-1 | killing: hLxAlYSUHVmryFyyAAAD
```

Xoá phần tử ở cuối mảng không làm dịch index của các phần tử chưa duyệt phía trước.

## Ghi nhớ

Lần sau thấy vòng lặp tự nhiên bỏ sót phần tử dù điều kiện trông hoàn toàn đúng, hãy kiểm tra xem có hàm nào bên trong đang sửa trực tiếp chính collection đó không.
