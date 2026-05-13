import { Page } from "@playwright/test";

export default class ActionsObjects {
    private page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async takeScreenshot(testInfo: { attach: Function }) {
        const screenshot = await this.page.screenshot();
        await testInfo.attach('screenshot', {
            body: screenshot,
            contentType: 'image/png',
        });
    }
}