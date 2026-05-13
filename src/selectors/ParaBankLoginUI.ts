import { Page } from "@playwright/test";

const ParaBankLoginUI = {
    // Campos de login
    inputUsername: (page: Page) => page.locator('input[name="username"]'),
    inputPassword: (page: Page) => page.locator('input[name="password"]'),

    // Botón LOG IN
    buttonLogin: (page: Page) => page.locator('input[value="Log In"]'),

    // Mensaje de bienvenida tras login exitoso
    txtWelcome: (page: Page) => page.locator('#leftPanel .smallText'),

    // Mensaje de error login fallido
    txtError: (page: Page) => page.locator('#rightPanel .error'),
};

export default ParaBankLoginUI;
