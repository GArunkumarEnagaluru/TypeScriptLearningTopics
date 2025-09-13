/**
 * Built-in generics (Array<T>, Promise<T>)
 */

// Array<T>
let numbersGenerics: Array<number> = [1, 2, 3];
let stringsGenerics: Array<string> = ["hello", "world"];

console.log(numbersGenerics, stringsGenerics);

// Promise<T>
async function getData(): Promise<string> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Data fetched!");
    }, 1000);
  });
}

getData().then((data) => {
  console.log(data);
});
