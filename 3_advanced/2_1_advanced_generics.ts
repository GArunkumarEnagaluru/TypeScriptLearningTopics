/**
 * Higher-order generics
 */

// Example 1: Generic function that takes another generic function as an argument
function createArray<T>(factory: (index: number) => T, length: number): T[] {
  const result: T[] = [];
  for (let i = 0; i < length; i++) {
    result[i] = factory(i);
  }
  return result;
}

const numbersAdvanced = createArray((index) => index * 2, 5); // [0, 2, 4, 6, 8]
console.log("numbers", numbersAdvanced);

// Example 2: Conditional types (T extends U ? X : Y)
type IsString<T> = T extends string ? true : false;

type StringCheck = IsString<string>; // true
type NumberCheck = IsString<number>; // false

console.log("StringCheck", {} as StringCheck);
console.log("NumberCheck", {} as NumberCheck);

// Example 3: Infer keyword
type ElementType<T> = T extends (infer U)[] ? U : never;

type NumberArrayType = ElementType<number[]>; // number
type StringArrayType = ElementType<string[]>; // string
type NotAnArray = ElementType<number>; // never

console.log("NumberArrayType", {} as NumberArrayType);
console.log("StringArrayType", {} as StringArrayType);
console.log("NotAnArray", {} as NotAnArray);
