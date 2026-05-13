import { Page } from "@playwright/test"

const LoginUI = {
    //selectores
    txtWelcome: (page: Page) => page.getByRole('heading', { name: 'welcome!' }),
    inputEmail: (page: Page) => page.getByRole('textbox', { name: 'Email' }),
    inputPassword: (page: Page) => page.getByRole('textbox', { name: 'Password' }),
    buttonSignIn: (page: Page) => page.locator('//button[normalize-space()="Sign in"]'),
    txtToastMessage: (page: Page) => page.locator('//p[@class="message-text"]'),
    txtFormError: (page: Page) => page.locator('//li[@class="form-error__list-item"]'),
    toggleMenu: (page: Page) => page.getByLabel('tOGGLE MENU')

}

export default LoginUI;