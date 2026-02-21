import { fillUsername, fillPassword, submitLogin, captureVisualSnapshot } from "./auth-login-success.actions.js";

export interface LoginResult {
  access_token: string;
  token_type: string;
  username: string;
  behavior: string;
}

export async function loginWithValidCredentials(
  world: any,
  username: string,
  password: string
): Promise<LoginResult> {
  await fillUsername(world, username);
  await fillPassword(world, password);
  const result = await submitLogin(world);
  return result as LoginResult;
}

export async function verifyVisualBaseline(
  world: any,
  baselineKey: string
): Promise<void> {
  await captureVisualSnapshot(world, baselineKey);
}
