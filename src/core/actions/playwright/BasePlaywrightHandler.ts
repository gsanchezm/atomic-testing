import type { ActionHandler, ActionContext } from '../ActionHandler';
import { DriverFactory } from '@core/drivers/DriverFactory';
import type { Page, Locator } from 'playwright';

/**
 * Base class for all Playwright action handlers.
 * Provides shared accessors to reduce boilerplate (DRY).
 */
export abstract class BasePlaywrightHandler implements ActionHandler {
    abstract readonly name: string;

    protected get page(): Page {
        return DriverFactory.getPage();
    }

    protected locator(selector: string): Locator {
        return this.page.locator(selector);
    }

    abstract execute(ctx: ActionContext): Promise<unknown>;
}
