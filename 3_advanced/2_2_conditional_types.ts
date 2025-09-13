/**
 * Conditional types (T extends U ? X : Y)
 */

// Example 1: Distributive conditional types
type ToArray<Type> = Type extends any ? Type[] : never;

type StrArrOrNumArr = ToArray<string | number>; // string[] | number[]

// Example 2: Conditional type with infer
type Flatten<Type> = Type extends Array<infer Item> ? Item : Type;

type NumberArray = Flatten<number[]>; // number
type StringType = Flatten<string>; // string

// Example 3: Complex conditional type
type TypeName<T> = T extends string
  ? "string"
  : T extends number
  ? "number"
  : T extends boolean
  ? "boolean"
  : T extends undefined
  ? "undefined"
  : T extends Function
  ? "function"
  : "object";

type Type1 = TypeName<string>; // "string"
type Type2 = TypeName<() => void>; // "function"
type Type3 = TypeName<string[]>; // "object"

console.log("Type1", {} as Type1);
console.log("Type2", {} as Type2);
console.log("Type3", {} as Type3);
