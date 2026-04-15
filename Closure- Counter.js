// Factory function to create multiple counters
function createCounter() {
  let count = 0; // private variable

  return {
    increment() {
      return ++count;
    },
    decrement() {
      return --count;
    },
    reset() {
      count = 0;
      return count;
    },
    getCount() {
      return count;
    }
  };
}

// Create multiple independent counters
const counter1 = createCounter();
const counter2 = createCounter();

// Using counter1
console.log(counter1.increment()); // 1
console.log(counter1.increment()); // 2

// Using counter2 (separate state)
console.log(counter2.increment()); // 1

console.log(counter1.getCount()); // 2
console.log(counter2.getCount()); // 1