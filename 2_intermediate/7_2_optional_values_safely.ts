/**
 * Handling optional values safely
 */

interface PersonOptional {
  name: string;
  age?: number;
}

const personOptional: PersonOptional = { name: "John" };

// Option 1: Using if statement
if (personOptional.age !== undefined) {
  console.log(`Age: ${personOptional.age}`);
} else {
  console.log("Age is not defined");
}

// Option 2: Using optional chaining
console.log(`Age: ${personOptional.age?.toFixed(2) ?? "Age is not defined"}`);
