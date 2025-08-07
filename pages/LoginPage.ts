import{Page}from'@playwright/test';

export class LoginPage {
readonly page: Page;

constructor(page: Page) {
    this.page = page;
  }

  async goto() {
    await this.page.goto('https://magento.softwaretestingboard.com/');
  }

  async login(username: string, password: string) {
    await this.page.click('text=Sign In');
    await this.page.fill('#email', username);
    await this.page.fill('#pass', password);
    await this.page.click('#send2');
  }

getWelcomeMessage() {
  return this.page.locator('span.logged-in:visible', { hasText: 'Welcome, Teo Test!' });
}
}
