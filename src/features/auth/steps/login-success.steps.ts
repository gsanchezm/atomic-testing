import { Given, When, Then } from "@cucumber/cucumber";
import { loginWithValidCredentials, verifyVisualBaseline } from "./auth-login-success.usecases.js";

Given("the application is launched on the login screen", async function () {
  await this.navigateToLoginScreen();
});

When("an OmniPizza user submits valid credentials for {string}", async function (username: string) {
  this.loginResult = await loginWithValidCredentials(this, username, "pizza123");
});

Then("the system grants access with a bearer token", async function () {
  const { access_token, token_type } = this.loginResult;
  expect(access_token).toBeTruthy();
  expect(token_type).toBe("bearer");
});

Then("the system returns the username {string} and behavior {string}", async function (username: string, behavior: string) {
  expect(this.loginResult.username).toBe(username);
  expect(this.loginResult.behavior).toBe(behavior);
});

When("an OmniPizza user views the login screen", async function () {
  // Login screen is already displayed from Background step
});

Then("the system displays the login screen matching the visual baseline {string}", async function (baselineKey: string) {
  await verifyVisualBaseline(this, baselineKey);
});
