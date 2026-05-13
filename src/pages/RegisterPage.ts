import { expect, Page } from "@playwright/test";
import RegisterUI from "../selectors/RegisterUI";
import ActionsObjects from "../utils/webActions/ActionsObjects";

export default class RegisterPage {
    private readonly page: Page;
    private readonly actions: ActionsObjects;

    constructor(page: Page) {
        this.page = page;
        this.actions = new ActionsObjects(this.page);
    }

    async navigateToRegister() {
        await RegisterUI.linkRegister(this.page).click();
    }

    async fillRegistrationForm(
        testInfo: { attach: Function },
        firstName: string,
        lastName: string,
        address: string,
        city: string,
        state: string,
        zipCode: string,
        phone: string,
        ssn: string,
        username: string,
        password: string,
        confirm: string
    ) {
        await RegisterUI.inputFirstName(this.page).fill(firstName);
        await RegisterUI.inputLastName(this.page).fill(lastName);
        await RegisterUI.inputAddress(this.page).fill(address);
        await RegisterUI.inputCity(this.page).fill(city);
        await RegisterUI.inputState(this.page).fill(state);
        await RegisterUI.inputZipCode(this.page).fill(zipCode);
        await RegisterUI.inputPhone(this.page).fill(phone);
        await RegisterUI.inputSsn(this.page).fill(ssn);
        await RegisterUI.inputUsername(this.page).fill(username);
        await RegisterUI.inputPassword(this.page).fill(password);
        await RegisterUI.inputConfirm(this.page).fill(confirm);
        await this.actions.takeScreenshot(testInfo);
    }

    async submitRegistration() {
        await RegisterUI.buttonRegister(this.page).click();
    }

    async validateRegistrationSuccessful(testInfo: { attach: Function }, username: string) {
        // Tras registro exitoso ParaBank redirige y muestra "Welcome <username>" en el h1 del panel derecho
        await this.page.waitForURL(/parabank\/register\.htm|parabank\/index\.htm/, { timeout: 10000 }).catch(() => { });
        await expect(RegisterUI.txtWelcome(this.page)).toContainText(username, { timeout: 10000 });
        console.log('Validación exitosa: registro completado para ' + username);
        await this.actions.takeScreenshot(testInfo);
    }
}
