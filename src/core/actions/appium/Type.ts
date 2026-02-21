import { BaseAppiumHandler } from './BaseAppiumHandler';
import type { ActionContext } from '../ActionHandler';

export class Type extends BaseAppiumHandler {
  readonly name = 'type';

  async execute(ctx: ActionContext) {
    const value = String(ctx.args?.[0] ?? '');
    const el = await this.element(ctx.selector);
    await el.clearValue();
    await el.setValue(value);
  }
}