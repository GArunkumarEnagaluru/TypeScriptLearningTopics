/**
 * Strict null checks
 */

function greetNull(name: string | null | undefined) {
  if (name) {
    console.log(`Hello, ${name.toUpperCase()}!`);
  } else {
    console.log("Hello, stranger!");
  }
}

greetNull("John");
greetNull(null);
greetNull(undefined);
