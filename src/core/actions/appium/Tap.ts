import { BaseAppiumHandler } from './BaseAppiumHandler';
import type { ActionContext } from '../ActionHandler';
import { env } from '@core/config/env';

export class Tap extends BaseAppiumHandler {
  readonly name = 'tap';

  async execute(ctx: ActionContext) {
    const el = await this.element(ctx.selector);

    if (env.platform === 'ios') {
      try {
        const loc = await el.getLocation();
        const size = await el.getSize();
        const x = Math.round(loc.x + size.width / 2);
        const y = Math.round(loc.y + size.height / 2);

        await this.driver.execute('mobile: tap', { x, y });
        return;
      } catch {
        // fall back
      }
    }

    await el.click();
  }
}