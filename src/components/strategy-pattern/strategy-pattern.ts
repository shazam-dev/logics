// this patterns can be used for payment processing.
// and many other way if a code requires alot of if or case statement
// then we can use this pattern to make the code more maintainable and scalable.
// example where strategy pattern is useful payment modes, encryption algorithms, logging strategies, enviroment config.

enum Environment {
  Development = "Development",
  Production = "Production",
  UAT = "UAT",
  qa = "QA",
  local = "local",
}

interface Config {
  baseUrl: string;
}

interface ConfigStrategy {
  getConfig(): Config;
}

class LocalConfigStrategy implements ConfigStrategy {
  getConfig(): Config {
    return {
      baseUrl: "http://localhost:3000",
    };
  }
}

class DevConfigStrategy implements ConfigStrategy {
  getConfig(): Config {
    return {
      baseUrl: "https://api.dev.watermelon.market",
    };
  }
}

class ProdConfigStrategy implements ConfigStrategy {
  getConfig(): Config {
    return {
      baseUrl: "https://api.app.watermelon.market",
    };
  }
}

class UatConfigStrategy implements ConfigStrategy {
  getConfig(): Config {
    return {
      baseUrl: "https://api.uat.watermelon.market",
    };
  }
}

class QaConfigStrategy implements ConfigStrategy {
  getConfig(): Config {
    return {
      baseUrl: "https://api.qa.watermelon.market",
    };
  }
}

class ConfigContext {
  private strategy: ConfigStrategy;

  constructor(strategy: ConfigStrategy) {
    this.strategy = strategy;
  }

  setStrategy(strategy: ConfigStrategy): void {
    this.strategy = strategy;
  }

  getConfig(): Config {
    return this.strategy.getConfig();
  }
}

const strategyMap: Record<Environment, ConfigStrategy> = {
  [Environment.local]: new LocalConfigStrategy(),
  [Environment.Development]: new DevConfigStrategy(),
  [Environment.Production]: new ProdConfigStrategy(),
  [Environment.UAT]: new UatConfigStrategy(),
  [Environment.qa]: new QaConfigStrategy(),
};

const environment: Environment = Environment.local;
const configContext = new ConfigContext(strategyMap[environment]);
const config: Config = configContext.getConfig();

export default config;
