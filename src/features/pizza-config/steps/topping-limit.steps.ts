import { Given, When, Then } from '@cucumber/cucumber';
import {
  givenUserHasSelectedMaxToppings,
  givenUserConfiguresPizza,
  whenTheyAttemptToAddAdditionalTopping,
  whenTheyAddExactlyMaxToppings,
  thenSystemDisplaysToppingLimitMessage,
  thenSystemDoesNotAddExtraTopping,
  thenSystemAcceptsAllToppings,
  thenSystemDisablesFurtherToppingSelection,
} from '../usecases/pizza-config-topping-limit.usecases';

Given(
  'an OmniPizza user has selected 10 toppings on a pizza',
  async function () {
    await givenUserHasSelectedMaxToppings(this);
  }
);

Given('an OmniPizza user configures a pizza', async function () {
  await givenUserConfiguresPizza(this);
});

When('they attempt to add an additional topping', async function () {
  await whenTheyAttemptToAddAdditionalTopping(this);
});

When('they add exactly 10 toppings', async function () {
  await whenTheyAddExactlyMaxToppings(this);
});

Then('the system displays a topping limit message', async function () {
  const result = await thenSystemDisplaysToppingLimitMessage(this);
  if (!result.messageVisible) throw new Error('Topping limit message not displayed');
});

Then('the system does not add the extra topping', async function () {
  const result = await thenSystemDoesNotAddExtraTopping(this);
  if (result.toppingCount !== 10) throw new Error(`Expected 10 toppings, got ${result.toppingCount}`);
});

Then('the system accepts all 10 toppings', async function () {
  const result = await thenSystemAcceptsAllToppings(this);
  if (result.toppingCount !== 10) throw new Error(`Expected 10 toppings, got ${result.toppingCount}`);
});

Then('the system disables further topping selection', async function () {
  const result = await thenSystemDisablesFurtherToppingSelection(this);
  if (!result.selectionDisabled) throw new Error('Topping selection not disabled');
});
