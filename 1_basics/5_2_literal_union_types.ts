/**
 * Literal types & union types
 */

// Literal types
type DiceValue = 1 | 2 | 3 | 4 | 5 | 6;

let diceRoll: DiceValue = 3;

// Union types
type StringOrNumber = string | number;

let value: StringOrNumber = "hello";
value = 123;

console.log(diceRoll, value);
