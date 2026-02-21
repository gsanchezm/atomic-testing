import type { ActionHandler, ActionContext } from '../ActionHandler';
import { DriverFactory } from '@core/drivers/DriverFactory';
import { SmartWait } from './SmartWait';

/**
 * Base class for all Appium action handlers.
 * Provides shared accessors to reduce boilerplate (DRY).
 */
export abstract class BaseAppiumHandler implements ActionHandler {
    abstract readonly name: string;

    protected get driver(): WebdriverIO.Browser {
        return DriverFactory.getMobileDriver();
    }

    protected element(selector: string, timeoutMs?: number) {
        return SmartWait.element(selector, timeoutMs);
    }

    protected elements(selector: string, timeoutMs?: number) {
        return SmartWait.elements(selector, timeoutMs);
    }

    abstract execute(ctx: ActionContext): Promise<unknown>;
}
