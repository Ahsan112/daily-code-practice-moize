# Day 1: JavaScript Basics

**Date:** 31 December 2026
**Roadmap:** [roadmap.sh/javascript](https://roadmap.sh/javascript)
**Tools:** VS Code, Node.js

## What I covered

| Topic | What I practised | File |
|---|---|---|
| Introduction | Printing output with `console.log` | [01-intro.js](Intro/01-intro.js) |
| Variables | `let`, `const`, `var`, block scope, hoisting | [02-variables.js](variables/02-variables.js) |
| Data types | String, number, boolean, undefined, null, bigint, object, `typeof`, Symbol, prototypes | [03-datatypes.js](data-types/03-datatypes.js) |
| Type casting | Explicit and implicit conversion, `==` vs `===` | [04-casting.js](type-casting/04-casting.js) |
| Arrays | Adding and removing items, `slice`, `splice`, `map`, `filter`, `find`, `reduce` | [05-arrays.js](data-structures/Indexed%20collections/05-arrays.js) |
| Typed arrays | `Uint8Array`, value wrapping, fixed length | [06-typed-arrays.js](data-structures/Indexed%20collections/06-typed-arrays.js) |
| Map and Set | Key-value pairs, unique values, looping with `for...of` | [07-map-set.js](data-structures/Keyed%20Collections/07-map-set.js) |
| WeakMap and WeakSet | Using objects as keys and values | [08-weak.js](data-structures/Keyed%20Collections/08-weak.js) |
| JSON | `JSON.stringify` and `JSON.parse` | [09-json.js](data-structures/structured%20collection/09-json.js) |

## What I learned

- `const` cannot be reassigned, while `let` can.
- A `var` variable used before its declaration line gives `undefined`.
- `typeof null` returns `"object"`, a well-known quirk of JavaScript.
- `"5" + 2` gives `"52"`, but `"5" - 2` gives `3`.
- `===` compares type and value, so it is safer than `==`.
- A `Set` removes duplicate values automatically.

## How to run

```bash
node Intro/01-intro.js
```

Use quotes for paths that contain spaces:

```bash
node "data-structures/Keyed Collections/07-map-set.js"
```

## Next topics

- Equality comparisons
- Loops and iterations
- Control flow
- Expressions and operators
- Functions