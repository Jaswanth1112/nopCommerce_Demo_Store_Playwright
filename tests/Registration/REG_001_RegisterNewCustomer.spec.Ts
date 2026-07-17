import {test,expect} from '@playwright/test';

test.only("REG_001 - Verify user can register successfully", async ({page}) =>
    {
        const baseUrl ='https://demo.nopcommerce.com/';
        await page.goto(baseUrl);
        await expect(page).toHaveTitle('nopCommerce demo store');
        await page.locator('ico-register').click();
        await expect(page.getByText('Your Personal Details')).toBeVisible();
        await page.getByLabel('Male').check();
        await page.locator('#FirstName').fill('John');
        await page.locator('#LastName').fill('Doe');
        await page.locator("#Email").fill('john@test.com');
        await page.locator('#Company').fill('OPENAI');
        await page.locator('#Password').fill('Test@1234');
        await page.locator('#ConfirmPassword').fill('Test@1234');
        await page.locator('#register-button').click();
        await expect(page.getByText('Your registration completed')).toBeVisible();

    });
