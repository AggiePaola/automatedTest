import { expect, Page } from "@playwright/test";
import LoginUI from "../selectors/LoginUI";
import ActionsObjects from "../utils/webActions/ActionsObjects";

export default class LoginPage {
    private readonly page: Page;
    private readonly actions: ActionsObjects;
    constructor(page: Page) {
        this.page = page;
        this.actions = new ActionsObjects(this.page);
    }

    async login(testInfo: { attach: Function }, email: string, password: string) {
        await LoginUI.inputEmail(this.page).click();
        await LoginUI.inputEmail(this.page).fill(email);
        await LoginUI.inputPassword(this.page).click();
        await LoginUI.inputPassword(this.page).fill(password);
        await this.actions.takeScreenshot(testInfo);
        await LoginUI.buttonSignIn(this.page).click();
    }

    async validateFailed(testInfo: { attach: Function }) {
        await expect(LoginUI.txtFormError(this.page)).toContainText("Invalid email or password");
        console.log('Validación exitosa ingreso fallido');
        await this.actions.takeScreenshot(testInfo);
    }
    async validateSuccessful(testInfo: { attach: Function }, txtusername: string) {
        await expect(LoginUI.toggleMenu(this.page)).toBeVisible();
        await expect(LoginUI.toggleMenu(this.page)).toContainText(txtusername);
        console.log('Validación exitosa ingreso exitoso');
        await this.actions.takeScreenshot(testInfo);
    }
} 
