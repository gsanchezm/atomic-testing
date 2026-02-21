import { BasePlaywrightHandler } from './BasePlaywrightHandler';
import type { ActionContext } from '../ActionHandler';

export class Click extends BasePlaywrightHandler {
  readonly name = 'click';

  async execute(ctx: ActionContext) {
    await this.locator(ctx.selector).click();
  }
}