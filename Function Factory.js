function createMathTool(initialValue) {
    // Private State (Encapsulated)
    let result = initialValue;

    // Returning an object with multiple utilities (Public API)
    return {
        add: (num) => {
            result += num;
            return result;
        },
        subtract: (num) => {
            result -= num;
            return result;
        },
        reset: () => {
            result = initialValue;
            return result;
        },
        getValue: () => result
    };
}

// Usage
const myCalculator = createMathTool(10);

console.log(myCalculator.add(5));      // 15
console.log(myCalculator.subtract(2)); // 13
console.log(myCalculator.getValue());  // 13
console.log(myCalculator.reset());     // 10