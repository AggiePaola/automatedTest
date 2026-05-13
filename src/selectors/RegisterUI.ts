import { Page } from "@playwright/test";

const RegisterUI = {
    // Enlace para ir al formulario de registro
    linkRegister: (page: Page) => page.locator('a[href*="register.htm"]'),

    // Campos de información personal
    inputFirstName: (page: Page) => page.locator('#customer\\.firstName'),
    inputLastName: (page: Page) => page.locator('#customer\\.lastName'),
    inputAddress: (page: Page) => page.locator('#customer\\.address\\.street'),
    inputCity: (page: Page) => page.locator('#customer\\.address\\.city'),
    inputState: (page: Page) => page.locator('#customer\\.address\\.state'),
    inputZipCode: (page: Page) => page.locator('#customer\\.address\\.zipCode'),
    inputPhone: (page: Page) => page.locator('#customer\\.phoneNumber'),
    inputSsn: (page: Page) => page.locator('#customer\\.ssn'),

    // Campos de credenciales
    inputUsername: (page: Page) => page.locator('#customer\\.username'),
    inputPassword: (page: Page) => page.locator('#customer\\.password'),
    inputConfirm: (page: Page) => page.locator('#repeatedPassword'),

    // Botón de registro
    buttonRegister: (page: Page) => page.locator('input[value="Register"]'),

    // Mensaje de registro exitoso - ParaBank muestra "Welcome <username>" en #rightPanel
    txtWelcome: (page: Page) => page.locator('#rightPanel'),
};

export default RegisterUI;
