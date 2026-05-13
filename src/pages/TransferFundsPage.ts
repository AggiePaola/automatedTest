import { expect, Page } from "@playwright/test";
import TransferFundsUI from "../selectors/TransferFundsUI";
import ActionsObjects from "../utils/webActions/ActionsObjects";

export default class TransferFundsPage {
    private readonly page: Page;
    private readonly actions: ActionsObjects;

    constructor(page: Page) {
        this.page = page;
        this.actions = new ActionsObjects(this.page);
    }

    async navigateToTransferFunds() {
        await TransferFundsUI.linkTransferFunds(this.page).click();
        // Esperar que los selects de cuentas estén poblados (se llenan via AJAX)
        await this.page.waitForFunction(
            () => (document.querySelector('#fromAccountId') as HTMLSelectElement)?.options.length > 0,
            { timeout: 10000 }
        );
    }

    async fillTransferForm(
        testInfo: { attach: Function },
        amount: string,
        fromAccount: string,
        toAccount: string
    ) {
        await TransferFundsUI.inputAmount(this.page).clear();
        await TransferFundsUI.inputAmount(this.page).fill(amount);
        await TransferFundsUI.selectFromAccount(this.page).selectOption({ value: fromAccount });
        await TransferFundsUI.selectToAccount(this.page).selectOption({ value: toAccount });
        await this.actions.takeScreenshot(testInfo);
    }

    async submitTransfer() {
        await TransferFundsUI.buttonTransfer(this.page).click();
    }

    async validateTransferComplete(testInfo: { attach: Function }) {
        await expect(TransferFundsUI.txtTransferComplete(this.page))
            .toContainText('Transfer Complete!', { timeout: 10000 });
        console.log('Validación exitosa: transferencia completada');
        await this.actions.takeScreenshot(testInfo);
    }
}
