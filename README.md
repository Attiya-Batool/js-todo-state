# Assignment 3 - Part 2
## Description

This project rebuilds the To-Do List using a JavaScript array as the single source of truth.

Each task is stored as an object:

```javascript
{
    id:1,
    text:"Study JavaScript",
    completed:false
}
```

## Features

- Add Tasks
- Toggle Done / Undo
- Delete Tasks
- Remaining Task Counter
- Single render() Function
- Data stored in an array

## Big-O Complexity

| Operation | Time |
|-----------|------|
| Add Task | O(1) |
| Toggle Task | O(n) |
| Delete Task | O(n) |
| Render | O(n) |
| Remaining Counter | O(n) |
