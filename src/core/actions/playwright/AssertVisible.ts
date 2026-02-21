import { BasePlaywrightHandler } from './BasePlaywrightHandler';
import type { ActionContext } from '../ActionHandler';
import { strict as assert } from 'assert';

export class AssertVisible extends BasePlaywrightHandler {
  readonly name = 'assertVisible';

  async execute(ctx: ActionContext) {
    const visible = await this.locator(ctx.selector).isVisible();
    assert.equal(visible, true, `Expected element to be visible: ${ctx.selector}`);
  }
}