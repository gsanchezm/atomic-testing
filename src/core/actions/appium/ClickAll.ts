import { BaseAppiumHandler } from './BaseAppiumHandler';
import type { ActionContext } from '../ActionHandler';

export class ClickAll extends BaseAppiumHandler {
  readonly name = 'clickAll';

  async execute(ctx: ActionContext) {
    const els = await this.elements(ctx.selector, 5000);
    for (const el of els) {
      await el.click();
    }
  }
}

