export async function fetchProtectedEndpoint(world: any): Promise<{ status: number }> {
  // TODO: Adapter placeholder — delegate to platform-specific driver
  // API: GET /api/auth/profile with expired/invalid Authorization header -> 401
  // Also applies to GET /api/pizzas or any protected endpoint
  throw new Error("TODO: Implement fetchProtectedEndpoint adapter");
}

export async function navigateToProtectedScreen(world: any): Promise<void> {
  // TODO: Adapter placeholder — delegate to platform-specific driver
  // Playwright: await page.goto('/catalog') with expired token in storage
  // Appium: navigate to protected screen with expired session
  throw new Error("TODO: Implement navigateToProtectedScreen adapter");
}

export async function checkAuthState(world: any): Promise<boolean> {
  // TODO: Adapter placeholder — delegate to platform-specific driver
  // Playwright: verify localStorage/sessionStorage auth token is cleared
  // Appium: verify app auth state is cleared
  // API: N/A (stateless)
  throw new Error("TODO: Implement checkAuthState adapter");
}

export async function checkCurrentScreen(world: any, screenName: string): Promise<boolean> {
  // TODO: Adapter placeholder — delegate to platform-specific driver
  // Playwright: check URL contains '/login' or locators.loginScreen is visible
  // Appium: verify login screen element is displayed
  throw new Error("TODO: Implement checkCurrentScreen adapter");
}
