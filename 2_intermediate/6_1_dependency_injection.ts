/**
 * Dependency Injection basics
 */

interface Logger {
  log(message: string): void;
}

class ConsoleLogger implements Logger {
  log(message: string): void {
    console.log(message);
  }
}

class App {
  private logger: Logger;

  constructor(logger: Logger) {
    this.logger = logger;
  }

  run() {
    this.logger.log("App is running...");
  }
}

const logger = new ConsoleLogger();
const app = new App(logger);
app.run();
