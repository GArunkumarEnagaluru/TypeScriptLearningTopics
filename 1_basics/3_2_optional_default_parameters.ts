/**
 * Optional & default parameters
 */

// Optional parameter
function greet(firstName: string, lastName?: string): string {
  if (lastName) {
    return `Hello, ${firstName} ${lastName}!`;
  } else {
    return `Hello, ${firstName}!`;
  }
}

// Default parameter
function multiply(x: number, y: number = 1): number {
  return x * y;
}

console.log(greet("John"));
console.log(greet("John", "Doe"));
console.log(multiply(5));
console.log(multiply(5, 2));
