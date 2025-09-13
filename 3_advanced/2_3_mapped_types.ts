/**
 * Mapped types
 */

// Example 1: Readonly properties
type ReadonlyPerson<T> = {
  readonly [K in keyof T]: T[K];
};

interface PersonMapped {
  name: string;
  age: number;
}

type ReadonlyPersonType = ReadonlyPerson<PersonMapped>;

const personMappedType: ReadonlyPersonType = {
  name: "John",
  age: 30,
};

// personMapped.age = 31; // Error: Cannot assign to 'age' because it is a read-only property.

// Example 2: Optional properties
type PartialPerson<T> = {
  [K in keyof T]?: T[K];
};

type PartialPersonMappedType = PartialPerson<PersonMapped>;

const partialPersonMappedType: PartialPersonMappedType = {
  name: "John",
};

// Example 3: Required properties
type RequiredPerson<T> = {
  [K in keyof T]-?: T[K];
};

type RequiredPersonType = RequiredPerson<PartialPersonType>;

const requiredPersonMapped: RequiredPersonType = {
  name: "John",
  age: 30,
};

console.log(personMappedType, partialPersonMappedType, requiredPersonMapped);
