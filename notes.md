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