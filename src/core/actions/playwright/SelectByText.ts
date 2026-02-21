import { BasePlaywrightHandler } from './BasePlaywrightHandler';
import type { ActionContext } from '../ActionHandler';

export class SelectByText extends BasePlaywrightHandler {
  readonly name = 'selectByText';

  async execute(ctx: ActionContext) {
    const expectedRaw = String(ctx.args?.[0] ?? '').trim();
    if (!expectedRaw) throw new Error('selectByText requires a text value');

    const list = this.locator(ctx.selector);
    const count = await list.count();

    for (let i = 0; i < count; i++) {
      const item = list.nth(i);
      const text = (await item.innerText()).trim();
      if (text === expectedRaw) {
        await item.click();
        return;
      }
    }

    throw new Error(`selectByText: item with text "${expectedRaw}" not found for selector: ${ctx.selector}`);
  }
}