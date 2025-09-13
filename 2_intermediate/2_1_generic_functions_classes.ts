/**
 * Generic functions & classes
 */

// Generic function
function identity<T>(arg: T): T {
  return arg;
}

let myString: string = identity<string>("hello");
let myNumber: number = identity<number>(123);

console.log(myString, myNumber);

// Generic class
class DataHolder<T> {
  data: T;

  constructor(data: T) {
    this.data = data;
  }

  getData(): T {
    return this.data;
  }
}

let numberHolder = new DataHolder<number>(10);
console.log(numberHolder.getData());

let stringHolder = new DataHolder<string>("Hello");
console.log(stringHolder.getData());
