import {
  fetchProtectedEndpoint,
  navigateToProtectedScreen,
  checkAuthState,
  checkCurrentScreen
} from "./auth-session-expired.actions.js";

export interface ProtectedResourceResult {
  status: number;
}

export async function requestProtectedResourceWithExpiredToken(
  world: any
): Promise<ProtectedResourceResult> {
  const result = await fetchProtectedEndpoint(world);
  return { status: result.status };
}

export async function navigateToProtectedScreenWithExpiredToken(
  world: any
): Promise<void> {
  await navigateToProtectedScreen(world);
}

export async function verifyAuthCleared(world: any): Promise<boolean> {
  return await checkAuthState(world);
}

export async function verifyRedirectedToLogin(world: any): Promise<boolean> {
  return await checkCurrentScreen(world, "login");
}
