// Extra credit: works like the HashMap, but only stores keys (no values)
export default class HashSet {
  constructor(loadFactor = 0.75, capacity = 16) {
    this.loadFactor = loadFactor;
    this.initialCapacity = capacity;
    this.capacity = capacity;
    this.size = 0;
    this.buckets = this.#createBuckets(capacity);
  }

  #createBuckets(capacity) {
    return Array.from({ length: capacity }, () => []);
  }

  #getBucket(index) {
    if (index < 0 || index >= this.buckets.length) {
      throw new Error("Trying to access index out of bounds");
    }
    return this.buckets[index];
  }

  hash(key) {
    let hashCode = 0;
    const primeNumber = 31;

    for (let i = 0; i < key.length; i++) {
      hashCode = (primeNumber * hashCode + key.charCodeAt(i)) % this.capacity;
    }

    return hashCode;
  }

  add(key) {
    const bucket = this.#getBucket(this.hash(key));

    if (bucket.includes(key)) {
      return;
    }

    bucket.push(key);
    this.size++;

    if (this.size / this.capacity > this.loadFactor) {
      this.#grow();
    }
  }

  #grow() {
    const oldKeys = this.keys();
    this.capacity *= 2;
    this.buckets = this.#createBuckets(this.capacity);
    this.size = 0;
    oldKeys.forEach((key) => this.add(key));
  }

  has(key) {
    return this.#getBucket(this.hash(key)).includes(key);
  }

  remove(key) {
    const bucket = this.#getBucket(this.hash(key));
    const index = bucket.indexOf(key);

    if (index === -1) {
      return false;
    }

    bucket.splice(index, 1);
    this.size--;
    return true;
  }

  length() {
    return this.size;
  }

  clear() {
    this.capacity = this.initialCapacity;
    this.buckets = this.#createBuckets(this.capacity);
    this.size = 0;
  }

  keys() {
    return this.buckets.flat();
  }
}
