export interface Shape {
  getArea(): number;
}

export class Circle implements Shape {
  constructor(public radius: number) {}
  getArea() {
    return Math.PI * this.radius ** 2;
  }
}
