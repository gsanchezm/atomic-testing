import type { LoginResult } from "./auth-login-success.usecases.js";

export async function fillUsername(world: any, username: string): Promise<void> {
  // TODO: Adapter placeholder — delegate to platform-specific driver
  // Playwright: await page.fill(locators.usernameInput, username)
  // Appium: await $(locators.usernameInput).setValue(username)
  // API: store username in world context for login request
  throw new Error("TODO: Implement fillUsername adapter");
}

export async function fillPassword(world: any, password: string): Promise<void> {
  // TODO: Adapter placeholder — delegate to platform-specific driver
  // Playwright: await page.fill(locators.passwordInput, password)
  // Appium: await $(locators.passwordInput).setValue(password)
  // API: store password in world context for login request
  throw new Error("TODO: Implement fillPassword adapter");
}

export async function submitLogin(world: any): Promise<LoginResult> {
  // TODO: Adapter placeholder — delegate to platform-specific driver
  // Playwright: await page.click(locators.loginButton), capture response
  // Appium: await $(locators.loginButton).click(), capture response
  // API: POST /api/auth/login {username, password} -> LoginResponse
  throw new Error("TODO: Implement submitLogin adapter");
}

export async function captureVisualSnapshot(world: any, baselineKey: string): Promise<void> {
  // TODO: Adapter placeholder — visual comparison against baseline
  // Playwright: await expect(page).toHaveScreenshot(baselineKey)
  // Appium: await driver.compareScreen(baselineKey)
  throw new Error("TODO: Implement captureVisualSnapshot adapter");
}
