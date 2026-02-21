import { strict as assert } from "node:assert";
import {
  type AuthContext,
  type ProfileResult,
  fetchProfile,
  loginUser,
} from "../actions/auth-user-profile.actions";

export async function authenticateUser(username: string): Promise<AuthContext> {
  return loginUser(username, "pizza123");
}

export async function requestProfileUnauthenticated(): Promise<AuthContext> {
  return { token: null, authenticated: false };
}

export async function requestUserProfile(context: AuthContext): Promise<ProfileResult> {
  return fetchProfile(context);
}

export function verifyProfileData(result: ProfileResult, expectedUsername: string): void {
  assert.equal(result.status, 200, `Expected 200 but got ${result.status}`);
  assert.ok(result.body, "Response body should not be null");
  assert.equal(result.body.username, expectedUsername);
}

export function verifyProfileMetadata(result: ProfileResult): void {
  assert.ok(result.body, "Response body should not be null");
  assert.ok(result.body.behavior, "Profile should include behavior");
  assert.ok(result.body.description, "Profile should include description");
}

export function verifyUnauthorizedError(result: ProfileResult): void {
  assert.equal(result.status, 401, `Expected 401 but got ${result.status}`);
}
