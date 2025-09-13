/**
 * Basic project setup (tsconfig.json)
 *
 * tsconfig.json is a configuration file that specifies the TypeScript compiler options
 * for a project.
 */

// Example:
// Create a tsconfig.json file in your project root:
// tsc --init

// Basic tsconfig.json:
// tsconfig.json
// {
//   "compilerOptions": {
//     "target": "es5",                          // Specify ECMAScript target version
//     "module": "commonjs",                     // Specify module code generation
//     "outDir": "./dist",                        // Redirect output structure to the directory
//     "strict": true,                           // Enable all strict type-checking options
//     "esModuleInterop": true                   // Enables emit interoperability between CommonJS and ES Modules
//   },
//   "include": ["src/**/*"],                     // Specify source files
//   "exclude": ["node_modules"]                  // Exclude node_modules
// }
