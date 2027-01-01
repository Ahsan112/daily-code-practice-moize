# Day 2: JavaScript Basics

**Date:** 1 January 2027
**Roadmap:** [roadmap.sh/javascript](https://roadmap.sh/javascript)
**Tools:** VS Code, Node.js

## What I covered

| Topic | What I practised | Files |
|---|---|---|
| Equality comparisons | `==`, `===`, `Object.is`, equality algorithms | [10](Equality%20Comparisons/10-equality.js), [11](Equality%20Comparisons/11-algorithms.js) |
| Loops and iterations | `for`, `while`, `do...while`, `break`, `continue`, `for...of`, `for...in` | [12](Loops%20and%20Iterations/12-loops.js) |
| Control flow | `if...else`, `switch` | [13](Control%20Flow/13-if-else.js), [14](Control%20Flow/14-switch.js) |
| Error handling | `throw`, `try`/`catch`/`finally`, error objects | [15](Control%20Flow/15-errors.js), [16](Control%20Flow/16-error-objects.js) |
| Expressions and operators | Arithmetic, assignment, unary, comparison, logical, ternary, comma, string, BigInt, bitwise | [17](Expressions%20and%20Operators/17-basic-operators.js), [18](Expressions%20and%20Operators/18-logic.js), [19](Expressions%20and%20Operators/19-strings.js), [20](Expressions%20and%20Operators/20-bigint.js), [21](Expressions%20and%20Operators/21-bitwise.js) |

## What I learned

- `===` is safer than `==` because it does not convert types.
- `NaN === NaN` is `false`, but `Object.is(NaN, NaN)` is `true`.
- `indexOf` cannot find `NaN`, but `includes` can.
- `do...while` always runs at least once.
- Without `break`, a `switch` continues into the next case.
- `??` replaces only `null` or `undefined`, while `||` also replaces values like `0`.
- BigInt and Number cannot be mixed in arithmetic.

## Next topic

- Functions
