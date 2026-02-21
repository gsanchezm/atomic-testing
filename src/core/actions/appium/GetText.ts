import { BaseAppiumHandler } from './BaseAppiumHandler';
import type { ActionContext } from '../ActionHandler';

export class GetText extends BaseAppiumHandler {
  readonly name = 'getText';

  async execute(ctx: ActionContext) {
    const el = await this.element(ctx.selector);
    return el.getText();
  }
}