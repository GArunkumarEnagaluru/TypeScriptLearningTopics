/**
 * Abstract classes
 */

abstract class AnimalAbstract {
  abstract makeSound(): void;

  move(): void {
    console.log("Moving...");
  }
}

class DogAbstract extends AnimalAbstract {
  name: string;
  constructor(name: string) {
    super();
    this.name = name;
  }
  makeSound(): void {
    console.log("Woof!");
  }
  move(): void {
    console.log("Dog is moving");
  }
  eat(): void {
    console.log("Dog is eating");
  }
}

const dog: AnimalAbstract = new DogAbstract("Buddy");
dog.makeSound();
dog.move();
