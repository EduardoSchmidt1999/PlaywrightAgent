import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';
import { AdminHeader } from '../pages/AdminHeader.js';
import { AdminSidebar } from '../pages/AdminSidebar.js';
import { AppearancePage } from '../pages/AppearancePage.js';

type TwygoFixtures = {
  loginPage: LoginPage;
  adminHeader: AdminHeader;
  adminSidebar: AdminSidebar;
  appearancePage: AppearancePage;
};

export const test = base.extend<TwygoFixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  adminHeader: async ({ page }, use) => {
    await use(new AdminHeader(page));
  },
  adminSidebar: async ({ page }, use) => {
    await use(new AdminSidebar(page));
  },
  appearancePage: async ({ page }, use) => {
    await use(new AppearancePage(page));
  },
});

export { expect } from '@playwright/test';
