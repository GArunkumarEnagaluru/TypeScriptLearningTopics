/**
 * Built-in (Partial<T>, Pick<T>, Omit<T>, Record<K,T>, ReturnType<T>, etc.)
 */

interface PersonUtility {
  name: string;
  age: number;
  address: string;
}

// Partial<T>
type PartialPerson = Partial<PersonUtility>;

const partialPerson: PartialPerson = {
  name: "John",
};

// Pick<T, K>
type PickedPerson = Pick<PersonUtility, "name" | "age">;

const pickedPerson: PickedPerson = {
  name: "John",
  age: 30,
};

// Omit<T, K>
type OmittedPerson = Omit<PersonUtility, "address">;

const omittedPerson: OmittedPerson = {
  name: "John",
  age: 30,
};

// Record<K, T>
type StringPersonRecord = Record<string, PersonUtility>;

const stringPersonRecord: StringPersonRecord = {
  key1: { name: "John", age: 30, address: "123 Main St" },
  key2: { name: "Jane", age: 25, address: "456 Elm St" },
};

// ReturnType<T>
type GetArea = (radius: number) => number;
type GetAreaReturnType = ReturnType<GetArea>;

function getAreaUtility(radius: number): number {
  return Math.PI * radius ** 2;
}

const area: GetAreaReturnType = getAreaUtility(5);

console.log(partialPerson, pickedPerson, omittedPerson, stringPersonRecord, area);
