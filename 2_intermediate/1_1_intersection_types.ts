/**
 * Intersection types (&)
 */

interface Colorful {
  color: string;
}

interface CircleInt {
  radius: number;
}

type ColorfulCircle = Colorful & CircleInt;

const colorfulCircle: ColorfulCircle = {
  color: "red",
  radius: 10,
};

console.log(colorfulCircle);
