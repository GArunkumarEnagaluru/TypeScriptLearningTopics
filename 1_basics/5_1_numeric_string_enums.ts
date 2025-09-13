/**
 * Numeric & string enums
 */

// Numeric enum
enum Direction {
  Up,
  Down,
  Left,
  Right
}

// String enum
enum Status {
  Open = "OPEN",
  Closed = "CLOSED",
  Pending = "PENDING"
}

console.log(Direction.Up);
console.log(Status.Open);
