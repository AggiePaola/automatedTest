import { test } from '@playwright/test';
import RegisterPage from '../../src/pages/RegisterPage';
import ExcelManager from '../../src/utils/managerFiles/ExcelManager';

const PARABANK_URL = 'https://parabank.parasoft.com/parabank/index.htm';

let dataExcel: ExcelManager;
let registerPage: RegisterPage;

test.beforeEach(async ({ page }) => {
    registerPage = new RegisterPage(page);
    dataExcel = new ExcelManager('Register');

    await page.goto(PARABANK_URL);
    console.log(`Ingresa a la URL: ${PARABANK_URL}`);
});

test('@registroExitoso', async ({ page }, testInfo) => {
    await test.step('Dado que el usuario ingresa a ParaBank y navega al formulario de registro', async () => {
        dataExcel.setCase('@registroExitoso');
        await registerPage.navigateToRegister();
    });

    await test.step('Cuando diligencia los datos personales del formulario', async () => {
        await registerPage.fillRegistrationForm(
            testInfo,
            await dataExcel.getData('FirstName'),
            await dataExcel.getData('LastName'),
            await dataExcel.getData('Address'),
            await dataExcel.getData('City'),
            await dataExcel.getData('State'),
            await dataExcel.getData('ZipCode'),
            await dataExcel.getData('Phone'),
            await dataExcel.getData('SSN'),
            await dataExcel.getData('Username'),
            await dataExcel.getData('Password'),
            await dataExcel.getData('Confirm')
        );
    });

    await test.step('Y hace clic en el botón Register', async () => {
        await registerPage.submitRegistration();
    });

    await test.step('Entonces valida que el registro fue exitoso', async () => {
        await registerPage.validateRegistrationSuccessful(testInfo, await dataExcel.getData('Username'));
    });
});

test.afterEach(async ({ page }) => {
    await page.close();
});
