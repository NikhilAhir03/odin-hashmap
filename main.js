import HashMap from "./hashMap.js";
import HashSet from "./hashSet.js";

const loadLevel = (map) => (map.length() / map.capacity).toFixed(4);

const test = new HashMap(0.75);

test.set("apple", "red");
test.set("banana", "yellow");
test.set("carrot", "orange");
test.set("dog", "brown");
test.set("elephant", "gray");
test.set("frog", "green");
test.set("grape", "purple");
test.set("hat", "black");
test.set("ice cream", "white");
test.set("jacket", "blue");
test.set("kite", "pink");
test.set("lion", "golden");

console.log("=== Full hash map ===");
console.log(`length: ${test.length()}, capacity: ${test.capacity}, load: ${loadLevel(test)}`);

// Overwriting keys should not add new entries
test.set("apple", "green");
test.set("dog", "black");
console.log("\nAfter overwriting apple and dog:");
console.log(`length: ${test.length()}, capacity: ${test.capacity}`);
console.log(`apple is now ${test.get("apple")}, dog is now ${test.get("dog")}`);

// This one goes over the load factor, so the hash map grows
test.set("moon", "silver");
console.log("\n=== After adding moon ===");
console.log(`length: ${test.length()}, capacity: ${test.capacity}, load: ${loadLevel(test)}`);
console.log(
  "Entries per bucket:",
  test.buckets.map((bucket) => bucket.length).join(" ")
);

test.set("lion", "white");
test.set("frog", "brown");
console.log(`\nAfter more overwrites, length is still ${test.length()}`);

console.log("\n=== Other methods ===");
console.log('get("moon"):', test.get("moon"));
console.log('get("unicorn"):', test.get("unicorn"));
console.log('has("kite"):', test.has("kite"));
console.log('has("unicorn"):', test.has("unicorn"));
console.log('remove("kite"):', test.remove("kite"));
console.log('remove("unicorn"):', test.remove("unicorn"));
console.log("length():", test.length());
console.log("keys():", test.keys());
console.log("values():", test.values());
console.log("entries():", test.entries());

test.clear();
console.log("\nAfter clear():", test.length(), test.entries());

console.log("\n=== HashSet (extra credit) ===");
const set = new HashSet();
["red", "green", "blue", "red", "green"].forEach((color) => set.add(color));
console.log("keys():", set.keys(), "length():", set.length());
console.log('has("blue"):', set.has("blue"), 'remove("blue"):', set.remove("blue"));
console.log("keys():", set.keys());
