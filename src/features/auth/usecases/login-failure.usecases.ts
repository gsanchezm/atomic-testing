import {
  fillUsername,
  fillPassword,
  submitLoginExpectingFailure,
  readErrorMessage
} from "./auth-login-failure.actions.js";

export interface LoginFailureResult {
  status: number;
  errorVisible: boolean;
  errorType: string;
}

export async function loginWithInvalidCredentials(world: any): Promise<LoginFailureResult> {
  await fillUsername(world, "invalid_user");
  await fillPassword(world, "wrong_password");
  const result = await submitLoginExpectingFailure(world);
  const errorInfo = await readErrorMessage(world);
  return {
    status: result.status,
    errorVisible: errorInfo.visible,
    errorType: errorInfo.type
  };
}

export async function loginAsLockedOutUser(
  world: any,
  username: string,
  password: string
): Promise<LoginFailureResult> {
  await fillUsername(world, username);
  await fillPassword(world, password);
  const result = await submitLoginExpectingFailure(world);
  const errorInfo = await readErrorMessage(world);
  return {
    status: result.status,
    errorVisible: errorInfo.visible,
    errorType: errorInfo.type
  };
}
