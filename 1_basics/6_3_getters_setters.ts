/**
 * Getters, setters
 */

class PersonGetSet {
  private _age: number = 0;

  get personAge(): number {
    return this._age;
  }

  set personAge(newAge: number) {
    if (newAge >= 0 && newAge <= 150) {
      this._age = newAge;
    } else {
      console.log("Invalid age");
    }
  }
}

let personGetSet1 = new PersonGetSet();
personGetSet1.personAge = 30;
console.log(personGetSet1.personAge);

personGetSet1.personAge = -5; // Invalid age
console.log(personGetSet1.personAge);
