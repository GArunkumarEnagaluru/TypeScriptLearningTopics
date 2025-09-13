/**
 * Type aliases vs interfaces (when to use which)
 */

// Type alias
type PointAlias = {
  x: number;
  y: number;
};

// Interface
interface Animal {
  name: string;
  eat(): void;
  move(): void;
  makeSound(): void;
}

// Extending an interface
interface Dog extends Animal {
  bark(): void;
  breed: string;
  move(): void;
  makeSound(): void;
}

// Implementing the interface
class DogImplAlias implements Dog {
  name: string;
  breed: string;
  constructor(name: string, breed: string) {
    this.name = name;
    this.breed = breed;
  }
  eat() {
    console.log("Dog is eating");
  }
  bark() {
    console.log("Woof!");
  }
  greet() {
    console.log("Hello!");
  }
  move() {
    console.log("Dog is moving");
  }
  makeSound() {
    console.log("Woof!");
  }
}

const myDog: Dog = new DogImplAlias("Buddy", "Golden Retriever");
myDog.bark();
myDog.eat();
