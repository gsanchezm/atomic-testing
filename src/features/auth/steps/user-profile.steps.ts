import { Given, When, Then } from "@cucumber/cucumber";
import {
  authenticateUser,
  requestProfileUnauthenticated,
  requestUserProfile,
  verifyProfileData,
  verifyProfileMetadata,
  verifyUnauthorizedError,
} from "../usecases/auth-user-profile.usecases";

Given(
  "an OmniPizza user is authenticated as {string}",
  async function (username: string) {
    this.context = await authenticateUser(username);
  }
);

Given(
  "an OmniPizza user has no valid authentication token",
  async function () {
    this.context = await requestProfileUnauthenticated();
  }
);

When("they request their user profile", async function () {
  this.result = await requestUserProfile(this.context);
});

Then(
  "the system responds with profile data containing username {string}",
  async function (expectedUsername: string) {
    verifyProfileData(this.result, expectedUsername);
  }
);

Then(
  "the system includes the user behavior and description",
  async function () {
    verifyProfileMetadata(this.result);
  }
);

Then(
  "the system responds with a 401 unauthorized error",
  async function () {
    verifyUnauthorizedError(this.result);
  }
);
