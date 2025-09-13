/**
 * Union narrowing with typeof, instanceof, in
 */

type StringOrNumberNarrowing = string | number;

function printValue(value: StringOrNumberNarrowing) {
  if (typeof value === "string") {
    console.log(value.toUpperCase());
  } else {
    console.log(value.toFixed(2));
  }
}

printValue("hello");
printValue(123.456);

class AnimalNarrowing {
  name: string;
  constructor(name: string) {
    this.name = name;
  }
}
class DogNarrowing extends AnimalNarrowing {
  breed: string;
  constructor(name: string, breed: string) {
    super(name);
    this.breed = breed
  }
  bark() {
    console.log("Woof!");
  }
}

function animalFunction(animal: AnimalNarrowing) {
  if (animal instanceof DogNarrowing) {
    animal.bark();
  } else {
    console.log("This is an animal");
  }
}

animalFunction(new AnimalNarrowing("animal"));
animalFunction(new DogNarrowing("dog", "breed"));
