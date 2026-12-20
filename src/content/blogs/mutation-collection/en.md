---
title: "Mutating an Array While Iterating Over It"
description: "A real bug from a multiplayer snake game caused by removing items from an array while looping forward through it."
date: 2025-12-19
tags: ["bug", "typescript"]
---

While working on a multiplayer snake game, I ran into a classic bug that is surprisingly easy to miss inside a larger codebase: modifying an array while iterating over it. Here is the stripped-down code that triggered it:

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

## What happened

`roomData.players` started with 2 players, and the first log confirmed `length` was `2`. Yet the loop only ran once and left the second player alive.

## Why it happens

`killPlayer()` removes the player from `roomData.players` immediately. When `forEach` finishes index `0`, the old element at index `1` shifts left into index `0`, and `roomData.players.length` drops to `1`. The loop then checks index `1`, sees it is out of bounds, and exits early.

Even when a loop looks innocent, any helper function called inside it might mutate the same collection indirectly.

## How to fix it

### Option 1: Iterate over a shallow copy

If you want code that reads cleanly at a glance, copy the array before looping:

```typescript
[...roomData.players].forEach((player) => {
  console.log("players left:", roomData.players.length);
  console.log("killing:", player.id);
  this.killPlayer(player.id, DeathReason.TimesUp);
});
```

This allocates one small array, which is negligible for a room of players, and guarantees every player present at the start of the call is processed even as `killPlayer()` shrinks the original list. The same idea works if you iterate over a separate map of IDs (for example `Object.keys(this.games[gameId].players)`).

### Option 2: Iterate backwards

If you want to avoid allocating a copy (useful in very tight loops), walk from the last index down to `0`:

```typescript
for (let i = roomData.players.length - 1; i >= 0; i--) {
  const player = roomData.players[i];
  console.log("players left:", roomData.players.length);
  console.log("killing:", player.id);
  this.killPlayer(player.id, DeathReason.TimesUp);
}
```

**Output (3 players):**

```plaintext
app-1 | players left: 3
app-1 | killing: Dpq0vcWR1C6jwYKvAAAJ
app-1 | players left: 2
app-1 | killing: Zw6lzr0fQW-rQQ3tAAAF
app-1 | players left: 1
app-1 | killing: hLxAlYSUHVmryFyyAAAD
```

Removing from the end never shifts any index that has not been visited yet.

## Takeaway

If a loop skips items only sometimes and everything looks fine line by line, check whether any function inside the loop mutates the array you are iterating over.
