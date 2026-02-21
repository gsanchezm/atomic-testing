import { BaseAppiumHandler } from './BaseAppiumHandler';
import type { ActionContext } from '../ActionHandler';
import { strict as assert } from 'assert';

export class AssertVisible extends BaseAppiumHandler {
  readonly name = 'assertVisible';

  async execute(ctx: ActionContext) {
    const el = await this.element(ctx.selector);
    const visible = await el.isDisplayed();
    assert.equal(visible, true, `Expected element to be visible: ${ctx.selector}`);
  }
}