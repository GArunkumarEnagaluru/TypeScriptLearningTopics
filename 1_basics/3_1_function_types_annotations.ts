/**
 * Function types & annotations
 */

// Function with type annotations
function add(x: number, y: number): number {
  return x + y;
}

// Function type as a variable
let myAdd: (x: number, y: number) => number = function(x: number, y: number): number {
  return x + y;
};

console.log(add(5, 3));
console.log(myAdd(10, 2));
