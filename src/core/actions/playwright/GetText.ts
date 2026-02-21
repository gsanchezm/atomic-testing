import { BasePlaywrightHandler } from './BasePlaywrightHandler';
import type { ActionContext } from '../ActionHandler';

export class GetText extends BasePlaywrightHandler {
  readonly name = 'getText';

  async execute(ctx: ActionContext) {
    return this.locator(ctx.selector).innerText();
  }
}