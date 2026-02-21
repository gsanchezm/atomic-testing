import { BasePlaywrightHandler } from './BasePlaywrightHandler';
import type { ActionContext } from '../ActionHandler';

export class ClickAll extends BasePlaywrightHandler {
  readonly name = 'clickAll';

  async execute(ctx: ActionContext) {
    const loc = this.locator(ctx.selector);
    const count = await loc.count();

    for (let i = 0; i < count; i++) {
      await loc.nth(i).click();
    }
  }
}