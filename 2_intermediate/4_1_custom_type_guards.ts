/**
 * Custom type guards (value is Type)
 */

interface AnimalTypeGuard {
  name: string;
}

interface DogTypeGuard extends AnimalTypeGuard {
  bark(): void;
}

function isDog(animal: AnimalTypeGuard): animal is DogTypeGuard {
  return (animal as DogTypeGuard).bark !== undefined;
}

function doSomething(animal: AnimalTypeGuard) {
  if (isDog(animal)) {
    animal.bark();
  } else {
    console.log("This is not a dog");
  }
}

const animalTypeGuard1: AnimalTypeGuard = { name: "Generic Animal" };
const dogTypeGuard1: DogTypeGuard = { name: "Buddy", bark: () => console.log("Woof!") };

doSomething(animalTypeGuard1);
doSomething(dogTypeGuard1);
