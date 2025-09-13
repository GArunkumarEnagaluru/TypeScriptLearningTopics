/**
 * Class, method, and property decorators
 */

// Class decorator
function sealed(constructor: Function) {
  Object.seal(constructor);
  Object.seal(constructor.prototype);
}

// Method decorator
function log(target: any, propertyKey: string, descriptor: PropertyDescriptor): PropertyDescriptor {
  const originalMethod = descriptor.value;

  descriptor.value = function (...args: any[]) {
    console.log(`Calling ${propertyKey} with arguments: ${JSON.stringify(args)}`);
    const result = originalMethod.apply(this, args);
    console.log(`Method ${propertyKey} returned: ${result}`);
    return result;
  };

  return descriptor;
}

// Property decorator
function readonly(target: any, propertyKey: string): any {
  return {
    writable: false,
  };
}

@sealed
class Calculator {
  @readonly
  PI: number = 3.14159;

  @log
  add(x: number, y: number): number {
    return x + y;
  }
}

const calculator = new Calculator();
// calculator.PI = 3.14; // Error: Cannot assign to read only property 'PI' of object '#<Calculator>'
console.log(calculator.add(2, 3));
