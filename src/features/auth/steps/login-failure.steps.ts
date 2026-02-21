import { Given, When, Then } from "@cucumber/cucumber";
import { loginWithInvalidCredentials, loginAsLockedOutUser } from "./auth-login-failure.usecases.js";

Given("the application is launched on the login screen", async function () {
  await this.navigateToLoginScreen();
});

When("an OmniPizza user submits invalid credentials", async function () {
  this.loginResult = await loginWithInvalidCredentials(this);
});

When("an OmniPizza user submits credentials for {string}", async function (username: string) {
  this.loginResult = await loginAsLockedOutUser(this, username, "pizza123");
});

Then("the system rejects the login with a {int} status", async function (statusCode: number) {
  expect(this.loginResult.status).toBe(statusCode);
});

Then("the system displays an invalid credentials error message", async function () {
  expect(this.loginResult.errorVisible).toBe(true);
  expect(this.loginResult.errorType).toBe("invalid_credentials");
});

Then("the system displays a locked account error message", async function () {
  expect(this.loginResult.errorVisible).toBe(true);
  expect(this.loginResult.errorType).toBe("locked_out");
});
