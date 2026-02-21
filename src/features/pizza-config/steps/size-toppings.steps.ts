import { Given, When, Then } from '@cucumber/cucumber';
import {
  givenUserViewsPizzaBuilder,
  whenTheySelectSize,
  whenTheyAddToppings,
  whenTheyChangeSize,
  thenSystemDisplaysUnitPrice,
  thenSystemShowsConfiguredPizzaSummary,
  givenUserHasConfiguredPizza,
} from '../usecases/pizza-config-size-toppings.usecases';

Given(
  'an OmniPizza user views the pizza builder for {string}',
  async function (pizzaName: string) {
    await givenUserViewsPizzaBuilder(this, pizzaName);
  }
);

Given(
  'an OmniPizza user has configured a {string} pizza with {string}',
  async function (size: string, toppings: string) {
    await givenUserHasConfiguredPizza(this, size, toppings);
  }
);

When('they select size {string}', async function (size: string) {
  await whenTheySelectSize(this, size);
});

When('they add toppings {string}', async function (toppings: string) {
  await whenTheyAddToppings(this, toppings);
});

When('they change the size to {string}', async function (size: string) {
  await whenTheyChangeSize(this, size);
});

Then('the system displays the updated unit price', async function () {
  const result = await thenSystemDisplaysUnitPrice(this);
  if (!result.priceVisible) throw new Error('Unit price not displayed');
});

Then('the system shows the configured pizza summary', async function () {
  const result = await thenSystemShowsConfiguredPizzaSummary(this);
  if (!result.summaryVisible) throw new Error('Pizza summary not displayed');
});

Then(
  'the system recalculates and displays the new unit price',
  async function () {
    const result = await thenSystemDisplaysUnitPrice(this);
    if (!result.priceVisible) throw new Error('Updated unit price not displayed');
  }
);
