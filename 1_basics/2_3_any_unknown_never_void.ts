/**
 * any, unknown, never, void
 */

// any
let flexible: any = "Hello";
flexible = 123;
flexible = true;

// unknown
let uncertain: unknown = "World";
// let str: string = uncertain; // Error: Type 'unknown' is not assignable to type 'string'.
let str: string = uncertain as string; // Type assertion

// never
function throwError(message: string): never {
  throw new Error(message);
}

// void
function logMessage(message: string): void {
  console.log(message);
}

logMessage("This is a void function");
// throwError("This is a never function");
