import { test } from '@playwright/test';
import { LoginPage } from '../hybrid/locactions';
import { LogoutPage } from '../hybrid/logout';

import loginData from '../hybrid/testdata.json';
import dotenv from 'dotenv';
dotenv.config({ path: './hybrid/.env' });

test('Login Scenario', async ({ page }) => {

  await page.goto(process.env.URL!);  //URL from env file

  const loginPageInstance = new LoginPage(page);
  const logoutPageInstance=new LogoutPage(page);
  
  await loginPageInstance.loginToApplication(loginData.username, loginData.password);

  await page.waitForTimeout(1000);
  await logoutPageInstance.logoutApplication();
   await page.waitForTimeout(1000);
 
  await loginPageInstance.closeApplication();
});