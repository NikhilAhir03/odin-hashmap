export default class HashMap {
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

  // Every bucket is accessed through here, so an index can never go out of bounds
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
      // Using % on every step keeps the number small, even for very long keys
      hashCode = (primeNumber * hashCode + key.charCodeAt(i)) % this.capacity;
    }

    return hashCode;
  }

  set(key, value) {
    const bucket = this.#getBucket(this.hash(key));
    const entry = bucket.find((item) => item.key === key);

    if (entry) {
      // Same key: update the value instead of adding a new entry
      entry.value = value;
      return;
    }

    // New key (if another key is already in this bucket, that's a collision)
    bucket.push({ key, value });
    this.size++;

    if (this.size / this.capacity > this.loadFactor) {
      this.#grow();
    }
  }

  // Doubles the number of buckets and puts every entry back in its new place
  #grow() {
    const oldEntries = this.entries();
    this.capacity *= 2;
    this.buckets = this.#createBuckets(this.capacity);
    this.size = 0;
    oldEntries.forEach(([key, value]) => this.set(key, value));
  }

  get(key) {
    const bucket = this.#getBucket(this.hash(key));
    const entry = bucket.find((item) => item.key === key);
    return entry ? entry.value : undefined;
  }

  has(key) {
    const bucket = this.#getBucket(this.hash(key));
    return bucket.some((item) => item.key === key);
  }

  remove(key) {
    const bucket = this.#getBucket(this.hash(key));
    const index = bucket.findIndex((item) => item.key === key);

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
    return this.entries().map(([key]) => key);
  }

  values() {
    return this.entries().map(([, value]) => value);
  }

  entries() {
    return this.buckets.flatMap((bucket) => bucket.map(({ key, value }) => [key, value]));
  }
}
