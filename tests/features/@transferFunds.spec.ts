import { test } from '@playwright/test';
import ParaBankLoginPage from '../../src/pages/ParaBankLoginPage';
import TransferFundsPage from '../../src/pages/TransferFundsPage';
import ExcelManager from '../../src/utils/managerFiles/ExcelManager';

const PARABANK_URL = 'https://parabank.parasoft.com/parabank/index.htm';

let dataExcel: ExcelManager;
let loginPage: ParaBankLoginPage;
let transferPage: TransferFundsPage;

test.beforeEach(async ({ page }) => {
    loginPage = new ParaBankLoginPage(page);
    transferPage = new TransferFundsPage(page);
    dataExcel = new ExcelManager('TransferFunds');

    await page.goto(PARABANK_URL);
    console.log(`Ingresa a la URL: ${PARABANK_URL}`);
});

test('@transferFundsExitoso', async ({ page }, testInfo) => {
    await test.step('Dado que el usuario inicia sesión en ParaBank', async () => {
        dataExcel.setCase('@transferFundsExitoso');
        await loginPage.login(
            testInfo,
            await dataExcel.getData('Username'),
            await dataExcel.getData('Password')
        );
    });

    await test.step('Cuando navega a Transfer Funds en Account Services completa el formulario', async () => {
        await transferPage.navigateToTransferFunds();
        await transferPage.fillTransferForm(
            testInfo,
            await dataExcel.getData('Amount'),
            await dataExcel.getData('FromAccount'),
            await dataExcel.getData('ToAccount')
        );
    });

    await test.step('Y hace clic en Transfer y validar mensaje exitoso', async () => {
        await transferPage.submitTransfer();
        await transferPage.validateTransferComplete(testInfo);
    });
});

test.afterEach(async ({ page }) => {
    await page.close();
});
