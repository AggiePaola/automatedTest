import { test } from '@playwright/test';
import LoginPage from '../../src/pages/LoginPage';
import ExcelManager from '../../src/utils/managerFiles/ExcelManager';
import { URL } from '../../playwright.config';

let dataExcel: ExcelManager;
let loginPage: LoginPage;

test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    dataExcel = new ExcelManager('Login');

    await page.goto(URL);

    console.log(`Ingresa a la URL: ${URL}`);
});
//definicion de test
test('@loginExitoso', async ({ page }, testInfo) => {
    await test.step('Dado que el usuario ingresa a ultimateqa', async () => {
        dataExcel.setCase('@loginExitoso');
    });
    await test.step('Cuando ingresa usuario, email y clave', async () => {
        await loginPage.login(testInfo, await dataExcel.getData('Email'), await dataExcel.getData('Clave'));
    });
    await test.step('Entonces validar el ingreso exitoso', async () => {
        await loginPage.validateSuccessful(testInfo, await dataExcel.getData('Nombre Usuario'));
    });
});

test('@loginFallido', async ({ page }, testInfo) => {
    await test.step('Dado que el usuario ingresa a ultiamteqa', async () => {
        dataExcel.setCase('@loginFallido');
    });
    await test.step('Cuando ingresa usuario, email y clave', async () => {
        const email = await dataExcel.getData('Email');
        const clave = await dataExcel.getData('Clave');
        await loginPage.login(testInfo, email, clave);
        await page.waitForTimeout(5000);
    });
});

test.afterEach(async ({ page }) => {
    await page.close();
});