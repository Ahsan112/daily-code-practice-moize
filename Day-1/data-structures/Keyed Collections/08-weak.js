let user = { name: "Ali" };

const loginCount = new WeakMap();
loginCount.set(user, 5);
console.log(loginCount.get(user));  // 5

const visited = new WeakSet();
visited.add(user);
console.log(visited.has(user));     // true

user = null;  // the object can now be cleaned up