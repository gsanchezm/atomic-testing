import { Given, When, Then } from "@cucumber/cucumber";
import {
  requestProtectedResourceWithExpiredToken,
  navigateToProtectedScreenWithExpiredToken,
  verifyAuthCleared,
  verifyRedirectedToLogin
} from "./auth-session-expired.usecases.js";

Given("a user session with an expired JWT token", async function () {
  await this.setupExpiredSession();
});

When("an OmniPizza user requests a protected resource with the expired token", async function () {
  this.apiResult = await requestProtectedResourceWithExpiredToken(this);
});

Then("the system rejects the request with a {int} status", async function (statusCode: number) {
  expect(this.apiResult.status).toBe(statusCode);
});

When("an OmniPizza user navigates to a protected screen with an expired token", async function () {
  this.navigationResult = await navigateToProtectedScreenWithExpiredToken(this);
});

Then("the system clears the authentication state", async function () {
  const cleared = await verifyAuthCleared(this);
  expect(cleared).toBe(true);
});

Then("the system redirects to the login screen", async function () {
  const redirected = await verifyRedirectedToLogin(this);
  expect(redirected).toBe(true);
});
