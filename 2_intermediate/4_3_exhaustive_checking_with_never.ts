/**
 * Exhaustive checking with never
 */

interface CircleExhaustive {
  kind: "circle";
  radius: number;
}

interface SquareExhaustive {
  kind: "square";
  sideLength: number;
}

type ShapeExhaustive = CircleExhaustive | SquareExhaustive;

function getAreaExhaustive(shape: ShapeExhaustive): number {
  switch (shape.kind) {
    case "circle":
      return Math.PI * shape.radius ** 2;
    case "square":
      return shape.sideLength ** 2;
    default:
      const _exhaustiveCheck: never = shape;
      return _exhaustiveCheck;
  }
}

const circleExhaustive1: CircleExhaustive = { kind: "circle", radius: 5 };
const squareExhaustive1: SquareExhaustive = { kind: "square", sideLength: 10 };

console.log(getAreaExhaustive(circleExhaustive1));
console.log(getAreaExhaustive(squareExhaustive1));
