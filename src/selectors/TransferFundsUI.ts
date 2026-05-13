import { Page } from "@playwright/test";

const TransferFundsUI = {
    // Menú Account Services -> Transfer Funds
    linkTransferFunds: (page: Page) => page.locator('#leftPanel a', { hasText: 'Transfer Funds' }),

    // Campos del formulario
    inputAmount: (page: Page) => page.locator('#amount'),
    selectFromAccount: (page: Page) => page.locator('#fromAccountId'),
    selectToAccount: (page: Page) => page.locator('#toAccountId'),

    // Botón Transfer
    buttonTransfer: (page: Page) => page.locator('input[value="Transfer"]'),

    // Mensaje de confirmación - apunta específicamente al h1 con ese texto
    txtTransferComplete: (page: Page) => page.locator('#rightPanel h1.title', { hasText: 'Transfer Complete!' }),
};

export default TransferFundsUI;
