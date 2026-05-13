import { test } from '@playwright/test';
import ParaBankLoginPage from '../../src/pages/ParaBankLoginPage';
import ExcelManager from '../../src/utils/managerFiles/ExcelManager';

const PARABANK_URL = 'https://parabank.parasoft.com/parabank/index.htm';

let dataExcel: ExcelManager;
let loginPage: ParaBankLoginPage;

test.beforeEach(async ({ page }) => {
    loginPage = new ParaBankLoginPage(page);
    dataExcel = new ExcelManager('ParaBankLogin');

    await page.goto(PARABANK_URL);
    console.log(`Ingresa a la URL: ${PARABANK_URL}`);
});

test('@parabankLoginExitoso', async ({ page }, testInfo) => {
    await test.step('Dado que el usuario ingresa a ParaBank', async () => {
        dataExcel.setCase('@parabankLoginExitoso');
    });

    await test.step('Cuando ingresa username y password válidos', async () => {
        await loginPage.login(
            testInfo,
            await dataExcel.getData('Username'),
            await dataExcel.getData('Password')
        );
    });

    await test.step('Entonces valida que el inicio de sesión fue exitoso', async () => {
        await loginPage.validateLoginSuccessful(testInfo, await dataExcel.getData('NombreCompleto'));
    });
});

test('@parabankLoginFallido', async ({ page }, testInfo) => {
    await test.step('Dado que el usuario ingresa a ParaBank', async () => {
        dataExcel.setCase('@parabankLoginFallido');
    });

    await test.step('Cuando ingresa credenciales inválidas', async () => {
        await loginPage.login(
            testInfo,
            await dataExcel.getData('Username'),
            await dataExcel.getData('Password')
        );
    });

    await test.step('Entonces valida que el login fue rechazado', async () => {
        await loginPage.validateLoginFailed(testInfo);
    });
});

test.afterEach(async ({ page }) => {
    await page.close();
});
