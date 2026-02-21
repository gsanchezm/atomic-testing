import { BasePlaywrightHandler } from './BasePlaywrightHandler';
import type { ActionContext } from '../ActionHandler';

export class Type extends BasePlaywrightHandler {
  readonly name = 'type';

  async execute(ctx: ActionContext) {
    const value = String(ctx.args?.[0] ?? '');
    await this.locator(ctx.selector).fill(value);
  }
}