export async function fillUsername(world: any, username: string): Promise<void> {
  // TODO: Adapter placeholder — delegate to platform-specific driver
  // Playwright: await page.fill(locators.usernameInput, username)
  // Appium: await $(locators.usernameInput).setValue(username)
  // API: store username in world context
  throw new Error("TODO: Implement fillUsername adapter");
}

export async function fillPassword(world: any, password: string): Promise<void> {
  // TODO: Adapter placeholder — delegate to platform-specific driver
  // Playwright: await page.fill(locators.passwordInput, password)
  // Appium: await $(locators.passwordInput).setValue(password)
  // API: store password in world context
  throw new Error("TODO: Implement fillPassword adapter");
}

export async function submitLoginExpectingFailure(world: any): Promise<{ status: number }> {
  // TODO: Adapter placeholder — delegate to platform-specific driver
  // Playwright: await page.click(locators.loginButton), intercept response status
  // Appium: await $(locators.loginButton).click(), intercept response status
  // API: POST /api/auth/login -> expect 401 or 403
  throw new Error("TODO: Implement submitLoginExpectingFailure adapter");
}

export async function readErrorMessage(world: any): Promise<{ visible: boolean; type: string }> {
  // TODO: Adapter placeholder — delegate to platform-specific driver
  // Playwright: await page.isVisible(locators.loginErrorMessage), read text
  // Appium: await $(locators.loginErrorMessage).isDisplayed(), read text
  // API: parse error response body { detail: string }
  throw new Error("TODO: Implement readErrorMessage adapter");
}
