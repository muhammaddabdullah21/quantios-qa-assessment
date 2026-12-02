import { test, expect } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { LoginPage } from '../pages/LoginPage';

interface Credentials {
  username: string;
  password: string;
}

function loadCredentials(): Credentials {
  const parsed: unknown = JSON.parse(
    readFileSync(resolve(__dirname, 'credentials.json'), 'utf8'),
  );
  if (
    typeof parsed !== 'object' ||
    parsed === null ||
    !('username' in parsed) ||
    typeof parsed.username !== 'string' ||
    !('password' in parsed) ||
    typeof parsed.password !== 'string' ||
    !parsed.username ||
    !parsed.password
  ) {
    throw new Error('tests/credentials.json must contain non-empty username and password strings.');
  }
  return { username: parsed.username, password: parsed.password };
}

const { username: USERNAME, password: PASSWORD } = loadCredentials();

async function startWithValidCredentials(login: LoginPage) {
  await login.goto();
  await login.username.fill(USERNAME);
  await login.password.fill(PASSWORD);
  await expect(login.loginButton).toBeEnabled();
}

test.describe('Login', () => {
  test('successful login with valid credentials', async ({ page }) => {
    const login = new LoginPage(page);

    await login.goto();
    await login.login(USERNAME, PASSWORD);

    await expect(login.errorMessage).toBeHidden();
    await expect(login.logoutButton).toBeVisible();
    await expect(login.loginButton).toBeHidden();
  });

  test('login button stays disabled until both fields are filled', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await expect(login.loginButton).toBeDisabled();

    await login.username.fill(USERNAME);
    await expect(login.loginButton).toBeDisabled();

    await login.password.fill(PASSWORD);
    await expect(login.loginButton).toBeEnabled();
  });

  test('login button is disabled for an invalid username format', async ({ page }) => {
    const login = new LoginPage(page);
    await startWithValidCredentials(login);

    await login.username.fill('not-an-email');

    await expect(login.loginButton).toBeDisabled();
  });

  test('login button is disabled for an invalid password format', async ({ page }) => {
    const login = new LoginPage(page);
    await startWithValidCredentials(login);

    await login.password.fill('weak');

    await expect(login.loginButton).toBeDisabled();
  });

  test('login button is disabled when both username and password formats are invalid', async ({ page }) => {
    const login = new LoginPage(page);
    await startWithValidCredentials(login);

    await login.username.fill('not-an-email');
    await login.password.fill('weak');

    await expect(login.loginButton).toBeDisabled();
  });

  test('invalid password shows error', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.login(USERNAME, 'WrongPass1!');
    await expect(login.errorMessage).toHaveText(/invalid username or password/i);
    await expect(login.loginButton).toBeVisible();
    await expect(login.logoutButton).toBeHidden();
  });
});
