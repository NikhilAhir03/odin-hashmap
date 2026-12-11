# HashMap

A hash map built from scratch in JavaScript, from [The Odin Project](https://www.theodinproject.com/lessons/javascript-hashmap) JavaScript course. It also includes a `HashSet` for the extra credit.

## How it works

- The map starts with **16 buckets** and a **load factor of 0.75**
- `hash(key)` turns a string key into a bucket number using the prime number 31. It uses `% capacity` on every step of the loop so the number never gets too big, even for very long keys
- Every bucket is an array, so two different keys that land in the same bucket (a collision) are both kept
- When the number of entries goes over `capacity * loadFactor`, the map doubles its number of buckets and puts every entry back in its new bucket
- Buckets are only ever read through one helper, which throws an error if the index is out of bounds

## Methods

| Method | What it does |
| --- | --- |
| `hash(key)` | Returns the bucket number for a key |
| `set(key, value)` | Adds a key and value, or updates the value if the key already exists |
| `get(key)` | Returns the value for a key, or `undefined` |
| `has(key)` | Returns `true` if the key is in the map |
| `remove(key)` | Removes a key and returns `true`, or returns `false` if it wasn't there |
| `length()` | Returns the number of keys |
| `clear()` | Removes everything |
| `keys()` | Returns an array of all keys |
| `values()` | Returns an array of all values |
| `entries()` | Returns an array of `[key, value]` pairs |

`HashSet` (in `hashSet.js`) works the same way but only stores keys. It has `add`, `has`, `remove`, `length`, `clear` and `keys`.

## Running it

You need [Node.js](https://nodejs.org/) installed. `main.js` runs the test from the assignment: it fills the map to a load of 0.75, overwrites some keys, adds `moon` so the map grows from 16 to 32 buckets, and then tries every method.

```bash
node main.js
```
