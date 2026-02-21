import { env } from '@core/config/env';
import { ActionRegistry } from './ActionRegistry';
import { logger } from '@core/telemetry/logger';

// Manifests
import { playwrightHandlers } from './playwright';
import { appiumHandlers } from './appium';
import { apiHandlers } from './api';

const registries = new Map<string, ActionRegistry>();

export class ActionExecutor {
  static getRegistry(): ActionRegistry {
    if (!env.driver) {
      throw new Error('env.driver is not defined. Set DRIVER=playwright|appium|api');
    }

    const key = env.driver;
    const existing = registries.get(key);
    if (existing) return existing;

    logger.info({ eventType: 'ACTION_REGISTRY_INIT', driver: env.driver });

    const registry = new ActionRegistry();

    // Strategy Pattern: register handlers based on driver
    if (env.driver === 'playwright') {
      playwrightHandlers.forEach(h => registry.register(h));
      registries.set(key, registry);
      return registry;
    }

    if (env.driver === 'appium') {
      appiumHandlers.forEach(h => registry.register(h));
      registries.set(key, registry);
      return registry;
    }

    // API driver support
    if (env.driver === 'api') {
      apiHandlers.forEach(h => registry.register(h));
      registries.set(key, registry);
      return registry;
    }



    throw new Error(`Unsupported driver: ${env.driver}`);
  }
}