/**
 * Custom utility types
 */

// Example 1: RequiredKeys<T>
type RequiredKeys<T> = {
  [K in keyof T]-?: {} extends Pick<T, K> ? never : K;
}[keyof T];

interface PersonCustom {
  name: string;
  age?: number;
  address?: string;
}

type RequiredPersonKeys = RequiredKeys<PersonCustom>; // "name"

// Example 2: NonNullableProperties<T>
type NonNullableProperties<T> = {
  [K in keyof T]-?: T[K] extends null | undefined ? never : K;
}[keyof T];

interface Product {
  id: string;
  description: string | null;
  price: number | undefined;
}

type NonNullableProductKeys = NonNullableProperties<Product>; // "id"

// Example 3: FunctionKeys<T>
type FunctionKeys<T> = {
  [K in keyof T]: T[K] extends Function ? K : never;
}[keyof T];

interface Service {
  calculateTotal(): number;
  getItemName(): string;
  id: string;
}

type ServiceFunctionKeys = FunctionKeys<Service>; // "calculateTotal" | "getItemName"

// Example Usage
interface Example {
  a: string;
  b?: number;
  c: () => void;
}

type RequiredKeysExample = RequiredKeys<Example>;
type FunctionKeysExample = FunctionKeys<Example>;

console.log("RequiredKeysExample", {} as RequiredKeysExample);
console.log("FunctionKeysExample", {} as FunctionKeysExample);
