/**
 * Discriminated unions
 */

interface CircleDiscriminated {
  kind: "circle";
  radius: number;
}

interface SquareDiscriminated {
  kind: "square";
  sideLength: number;
}

type ShapeDiscriminated = CircleDiscriminated | SquareDiscriminated;

function getArea(shape: ShapeDiscriminated) {
  switch (shape.kind) {
    case "circle":
      return Math.PI * shape.radius ** 2;
    case "square":
      return shape.sideLength ** 2;
  }
}

const circleDiscriminated1: CircleDiscriminated = { kind: "circle", radius: 5 };
const squareDiscriminated1: SquareDiscriminated = { kind: "square", sideLength: 10 };

console.log(getArea(circleDiscriminated1));
console.log(getArea(squareDiscriminated1));
