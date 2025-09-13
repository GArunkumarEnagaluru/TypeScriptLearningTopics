/**
 * Return type inference
 */

// Return type is inferred as number
function addInferred(x: number, y: number) {
  return x + y;
}

// Return type is inferred as string
function getMessage() {
  return "Hello, TypeScript!";
}

console.log(addInferred(5, 3));
console.log(getMessage());
