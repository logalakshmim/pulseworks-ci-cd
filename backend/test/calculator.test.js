
const { add, subtract, multiply, divide } = require('../src/calculator');

test('Addition of two numbers', () => {
    expect(add(10, 5)).toBe(15);
});

test('Subtraction of two numbers', () => {
    expect(subtract(10, 5)).toBe(5);
});

test('Multiplication of two numbers', () => {
    expect(multiply(10, 5)).toBe(50);
});

test('Division of two numbers', () => {
    expect(divide(10, 5)).toBe(2);
});

test('Division by zero', () => {
    expect(() => divide(10, 0)).toThrow("Cannot divide by zero");
});
