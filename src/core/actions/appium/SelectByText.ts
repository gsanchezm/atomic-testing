import { BaseAppiumHandler } from './BaseAppiumHandler';
import type { ActionContext } from '../ActionHandler';
import { env } from '@core/config/env';

export class SelectByText extends BaseAppiumHandler {
  readonly name = 'selectByText';

  private readonly platformAttributes: Record<string, string[]> = {
    ios: ['name', 'label', 'value'],
    android: ['name', 'content-desc'],
  };

  async execute(ctx: ActionContext) {
    const expectedRaw = String(ctx.args?.[0] ?? '').trim();

    if (!expectedRaw) {
      throw new Error('selectByText requires a text value as first argument');
    }

    const expected = expectedRaw.toLowerCase();
    const list = await this.elements(ctx.selector, 5000);
    const seen: string[] = [];

    for (const el of list) {
      const candidate = await this.resolveCandidateText(el);

      if (!candidate) continue;

      seen.push(candidate);

      if (candidate.toLowerCase() === expected) {
        await el.click();
        return;
      }
    }

    throw new Error(
      `selectByText: item "${expectedRaw}" not found for selector: ${ctx.selector}. Seen: ${seen.slice(0, 15).join(' | ')}`
    );
  }

  private async resolveCandidateText(el: any): Promise<string> {
    const baseText = String((await el.getText()) ?? '').trim();

    const attributes = this.platformAttributes[env.platform] ?? [];

    let extraText = '';
    for (const attr of attributes) {
      const val = String((await el.getAttribute(attr)) ?? '').trim();
      if (val) {
        extraText = val;
        break;
      }
    }

    return baseText || extraText;
  }
}