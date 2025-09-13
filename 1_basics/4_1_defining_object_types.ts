/**
 * Defining object types
 */

// Using an interface
interface Person {
  firstName: string;
  lastName: string;
  age: number;
}

let person1: Person = {
  firstName: "John",
  lastName: "Doe",
  age: 30
};

// Using a type alias
type Point = {
  x: number;
  y: number;
};

let point1: Point = {
  x: 10,
  y: 20
};

console.log(person1, point1);
