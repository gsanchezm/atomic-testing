import type { ActionHandler } from '../ActionHandler';

import { Click } from './Click';
import { Type } from './Type';
import { Press } from './Press';
import { GetText } from './GetText';
import { SelectByText } from './SelectByText';
import { WaitVisible } from './WaitVisible';
import { AssertVisible } from './AssertVisible';
import { AssertCountGreaterThan } from './AssertCountGreaterThan';
import { ClickAll } from './ClickAll';
import { GetAllTexts } from './GetAllTexts';
import { Count } from './Count';
import { FindIndexByText } from './FindIndexByText';
import { ClickNth } from './ClickNth';

export const playwrightHandlers: ActionHandler[] = [
    new Click(),
    new Type(),
    new Press(),
    new GetText(),
    new SelectByText(),
    new WaitVisible(),
    new AssertVisible(),
    new AssertCountGreaterThan(),
    new ClickAll(),
    new GetAllTexts(),
    new Count(),
    new FindIndexByText(),
    new ClickNth()
];
