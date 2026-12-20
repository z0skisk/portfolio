---
title: "Synchronous and Asynchronous Flow in JavaScript"
description: "How blocking code, the event loop (microtasks vs macrotasks), Promises, and async/await actually execute in order."
date: 2026-01-15
tags: ["javascript", "async"]
---

JavaScript runs on a single main thread, which means only one piece of code executes on the call stack at any instant. Understanding what runs immediately and what waits in a queue makes debugging timing bugs much easier.

## Synchronous code blocks everything behind it

Synchronous code runs strictly line by line. If one step takes three seconds, the browser cannot repaint or respond to clicks during that entire window:

```typescript
function waitFor(ms: number): void {
  const end = Date.now() + ms;
  while (Date.now() < end) {} // busy-wait blocks the main thread
}

console.log("Before");
waitFor(3000);
console.log("After"); // runs only after the 3s freeze
```

## Async code hands work off and comes back later

For timers, network calls, or disk I/O, JavaScript delegates the waiting to the browser or runtime APIs, finishes the current call stack, and processes callbacks once ready.

### Microtask queue vs Task queue (the gotcha most people miss)

There is not just one queue in the event loop. After the call stack clears, JavaScript drains the **microtask queue** (Promise `.then` / `catch` / `finally`, `queueMicrotask`) *before* picking the next callback from the **task queue** (also called macrotasks: `setTimeout`, `setInterval`, DOM events):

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

Even with a `0ms` delay, the Promise callback always logs before `setTimeout`:

```plaintext
1: sync
2: sync
3: Promise (microtask queue)
4: setTimeout (task queue)
```

## From callbacks to Promises and async/await

- **Callbacks** still fit repeated events like `addEventListener`, where a handler fires multiple times.
- **`async/await`** reads top to bottom and is the cleanest choice for sequential I/O:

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

- **`Promise.all`** matters when requests are independent. Avoid chaining two `await` calls back-to-back if the second does not depend on the first:

```typescript
// Runs both requests in parallel instead of waiting for user before posts
const [user, posts] = await Promise.all([fetchUser(id), fetchPosts(id)]);
```
