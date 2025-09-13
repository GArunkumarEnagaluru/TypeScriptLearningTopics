/**
 * public, private, protected
 */

class AnimalAccess {
  public name: string;
  private secret: string = "shhh!";
  protected age: number;

  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }

  public greet() {
    console.log(`Hello, my name is ${this.name}`);
    console.log(this.secret); // Accessible within the class
  }

  protected getAge() {
    return this.age; // Accessible within the class and subclasses
  }
}

class DogAccess extends AnimalAccess {
  constructor(name: string, age: number) {
    super(name, age);
  }

  public bark() {
    console.log("Woof!");
    console.log(this.getAge()); // Accessible within the subclass
    // console.log(this.secret); // Error: Property 'secret' is private and only accessible within class 'Animal'.
  }
}

let animalAccess1 = new AnimalAccess("Buddy", 5);
animalAccess1.greet();
// console.log(animalAccess1.secret); // Error: Property 'secret' is private and only accessible within class 'Animal'.
// console.log(animalAccess1.age); // Error: Property 'age' is protected and only accessible within class 'Animal' and its subclasses.

let dogAccess1 = new DogAccess("Max", 3);
dogAccess1.bark();
