/**
 * Classes & constructors
 */

class Animal {
  name: string;

  constructor(name: string) {
    this.name = name;
  }

  greet() {
    console.log(`Hello, my name is ${this.name}`);
  }
}

let animal1 = new Animal("Buddy");
animal1.greet();
