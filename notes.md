## Predictions (Task 1)

| Line | My prediction | Actual |
|------|---------------|--------|
| C1 | 101 | 101 |
| C2 | 102 | 102 |
| C3 | 1 | 1 |
| C4 | true | true |
| C5 | false | false |
| Order of D1 to D5 | D1, D2, D3, D5, D4 | D1, D2, D3, D5, D4 |

`other()` started at 1 because each call to `makeCounter()` creates its own separate closure and private `count` variable.

## Hoisting

`Uncaught ReferenceError: Cannot access 'isPass' before initialization`

Function declarations (`percent`) are hoisted completely and can be called before they are defined, whereas arrow functions stored in `const` (`isPass`) remain in the Temporal Dead Zone until initialized.
## this

`read` should be written as a regular method (`read() { return this.label; }`) because arrow functions do not bind their own `this` keyword.

## Objects and JSON (Task 2)

1. **G2 and G3 look similar. Why did only G3 change the original object?**
   In G2, spread (`{ ...record }`) creates a shallow copy of the object, so changing `copy` leaves `record` untouched. In G3, `const same = record` copies the reference to the exact same object in memory, so modifying `same` also changes `record`.
2. **Why is F2 undefined, and how would you fix it?**
   F2 is `undefined` because arrow functions do not have their own `this` binding. Fix it by changing `read` to a normal method shorthand: `read() { return this.label; }`.
3. **When is `??` better than `||` ?**
   `??` (nullish coalescing) is better when `0` or `""` are valid values (such as a score of `0` marks), because `||` treats them as falsy and overwrites them with the default, whereas `??` only falls back on `null` or `undefined`.
4. **Which error name did `JSON.parse` produce for single-quoted text?**
   `SyntaxError`.
5. **`localStorage` can only keep text. How do `JSON.stringify` and `JSON.parse` solve this?**
   `JSON.stringify()` converts JavaScript objects or arrays into a JSON text string for saving in `localStorage`, and `JSON.parse()` converts that saved text string back into usable JavaScript objects or arrays when loading.
   ## Sorting

Sorting without copying (`records` instead of `[...records]`) mutates the original `records` array in place, so changing the view order permanently alters the underlying data.
## Validation

Anchors (`^` and `$`) ensure the entire input matches the course code format rather than allowing extra invalid characters before or after a valid substring (such as `123CIT331`).
## Storage and security

1. **Why did the hostile record not appear?**
   `loadRecords()` filters every loaded item through `isValidRecord()`, which runs `validateRecord()` and rejected the malicious `<img ...>` course code because it failed the course regex.
2. **Which two defences protected you?**
   Validating all data on load (`isValidRecord`) blocked invalid records from entering the app, and rendering text with `textContent` instead of `innerHTML` ensured any special characters would display as plain text rather than executing HTML/JavaScript.
3. **Why is validating on the client alone never enough?**
   Anyone can bypass browser JavaScript by editing `localStorage`, using DevTools, or sending direct requests to a server, 
   so a real backend must always re-validate every input on the server side.
   ## Bug Hunt (Task 7)

1. **Bug 1 (`sumScores`):** Strings `"10"`, `"20"`, `"30"` were concatenated into `"0102030"` instead of added. Fixed by wrapping `s` with `Number(s)`.
2. **Bug 2 (`passing`):** The curly braces `{ s >= 50 }` lacked a `return` statement, so `filter` always received `undefined` (falsy). Fixed by adding `return`.
3. **Bug 3 (`bestScore`):** On an empty array `[]`, `scores[0]` was `undefined`. Fixed by returning `null` early when `scores.length === 0`.
4. **Bug 4 (`describe`):** Arrow function `() => ...` did not bind `this` to `student`, making `this.name` `undefined`. Fixed using method shorthand `describe() { ... }`.
5. **Bug 5 (`sorted`):** `.sort()` mutated `original` in place. Fixed by copying first with `[...original].sort(...)`.