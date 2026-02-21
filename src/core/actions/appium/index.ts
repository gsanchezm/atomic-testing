import type { ActionHandler } from '../ActionHandler';

import { Tap } from './Tap';
import { Type } from './Type';
import { GetText } from './GetText';
import { WaitVisible } from './WaitVisible';
import { AssertVisible } from './AssertVisible';
import { SelectByText } from './SelectByText';
import { HideKeyboard } from './HideKeyboard';
import { AssertCountGreaterThan } from './AssertCountGreaterThan';
import { ClickAll } from './ClickAll';
import { GetAllTexts } from './GetAllTexts';
import { Count } from './Count';
import { FindIndexByText } from './FindIndexByText';
import { ClickNth } from './ClickNth';
import { Swipe } from './Swipe';
import { ScrollDown } from './ScrollDown';

export const appiumHandlers: ActionHandler[] = [
    new Tap(),
    new Type(),
    new GetText(),
    new WaitVisible(),
    new AssertVisible(),
    new SelectByText(),
    new HideKeyboard(),
    new AssertCountGreaterThan(),
    new ClickAll(),
    new GetAllTexts(),
    new Count(),
    new FindIndexByText(),
    new ClickNth(),
    new Swipe(),
    new ScrollDown()
];
