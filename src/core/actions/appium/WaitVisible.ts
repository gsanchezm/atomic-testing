import { BaseAppiumHandler } from './BaseAppiumHandler';
import type { ActionContext } from '../ActionHandler';

export class WaitVisible extends BaseAppiumHandler {
  readonly name = 'waitVisible';

  async execute(ctx: ActionContext) {
    const timeout = Number(ctx.args?.[0] ?? 5000);
    await this.element(ctx.selector, timeout);
  }
}