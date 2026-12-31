import { Page,expect } from '@playwright/test';

export class LogoutPage {

  page: Page;
  threelines: any;
  logout: any;
  
  constructor(page: Page) {
    this.page = page;

    this.threelines = page.locator('#react-burger-menu-btn');
    this.logout = page.locator('//a[@data-test="logout-sidebar-link"]');
      }
 
  async logoutApplication() {
    await this.threelines.click();;
    await this.logout.click();
    await expect(this.page).toHaveURL('https://www.saucedemo.com/');
  }

  
  }
