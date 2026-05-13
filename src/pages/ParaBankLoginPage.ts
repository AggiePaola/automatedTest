import { expect, Page } from "@playwright/test";
import ParaBankLoginUI from "../selectors/ParaBankLoginUI";
import ActionsObjects from "../utils/webActions/ActionsObjects";

export default class ParaBankLoginPage {
    private readonly page: Page;
    private readonly actions: ActionsObjects;

    constructor(page: Page) {
        this.page = page;
        this.actions = new ActionsObjects(this.page);
    }

    async login(testInfo: { attach: Function }, username: string, password: string) {
        await ParaBankLoginUI.inputUsername(this.page).fill(username);
        await ParaBankLoginUI.inputPassword(this.page).fill(password);
        await this.actions.takeScreenshot(testInfo);
        await ParaBankLoginUI.buttonLogin(this.page).click();
    }

    async validateLoginSuccessful(testInfo: { attach: Function }, fullName: string) {
        await expect(ParaBankLoginUI.txtWelcome(this.page)).toContainText(fullName, { timeout: 10000 });
        console.log('Validación exitosa: sesión iniciada para ' + fullName);
        await this.actions.takeScreenshot(testInfo);
    }

    async validateLoginFailed(testInfo: { attach: Function }) {
        await expect(ParaBankLoginUI.txtError(this.page)).toBeVisible({ timeout: 10000 });
        console.log('Validación exitosa: login fallido detectado');
        await this.actions.takeScreenshot(testInfo);
    }
}
