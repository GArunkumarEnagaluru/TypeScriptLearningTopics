/**
 * Type Inference & Compatibility
 */

// Example 1: Structural typing
interface Point2D {
  x: number;
  y: number;
}

interface Point3D {
  x: number;
  y: number;
  z: number;
}

let p2d: Point2D = { x: 0, y: 10 };
let p3d: Point3D = { x: 0, y: 10, z: 20 };

p2d = p3d; // OK, because Point3D has all properties of Point2D
// p3d = p2d; // Error: Property 'z' is missing in type 'Point2D' but required in type 'Point3D'.

// Example 2: Type widening
let xInference = 3; // Type is number
let yInference = [1, 2]; // Type is number[]
let zInference = null; // Type is any

// Example 3: Type narrowing
function example(input: string | number) {
  if (typeof input === "string") {
    // input is string here
    console.log(input.toUpperCase());
  } else {
    // input is number here
    console.log(input.toFixed(2));
  }
}

example("hello");
example(123.456);
