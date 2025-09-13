/**
 * interface vs type
 */

// Interface
interface Animal {
  name: string;
  eat(): void;
  makeSound(): void;
  move(): void;
}

interface Dog extends Animal {
  breed: string;
}

// Type alias
type Coordinate = {
  x: number;
  y: number;
};

type Circle = Coordinate & {
  radius: number;
};

class DogImpl implements Dog {
  name: string;

  constructor(name: string, public breed: string) {
    this.name = name;
  }

  bark() {
    console.log(`Woof! My name is ${this.name} and I am a ${this.breed}`);
  }

  greet() {
    console.log(`Hello, my name is ${this.name}`);
  }

  eat() {
    console.log("Dog is eating");
  }

  makeSound() {
    console.log("Woof!");
  }

  move() {
    console.log("Dog is moving");
  }
  eat() {
    console.log("Dog is eating");
  }
  makeSound() {
    console.log("Woof!");
  }
}

let dog1: Dog = new DogImpl("Buddy", "Golden Retriever");

let circle1: Circle = {
  x: 0,
  y: 0,
  radius: 5
};

console.log(dog1, circle1);
