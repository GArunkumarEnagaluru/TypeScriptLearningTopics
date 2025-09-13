/**
 * Optional & readonly properties
 */

interface Config {
  width: number;
  height: number;
  // Optional property
  title?: string;
  // Readonly property
  readonly id: string;
}

let config1: Config = {
  width: 800,
  height: 600,
  id: "12345"
};

// config1.id = "67890"; // Error: Cannot assign to 'id' because it is a read-only property.

console.log(config1);
