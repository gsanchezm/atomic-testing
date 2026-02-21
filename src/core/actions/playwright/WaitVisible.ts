import { BasePlaywrightHandler } from './BasePlaywrightHandler';
import type { ActionContext } from '../ActionHandler';

export class WaitVisible extends BasePlaywrightHandler {
  readonly name = 'waitVisible';

  async execute(ctx: ActionContext) {
    const timeout = Number(ctx.args?.[0] ?? 10_000);
    await this.locator(ctx.selector).waitFor({ state: 'visible', timeout });
  }
}