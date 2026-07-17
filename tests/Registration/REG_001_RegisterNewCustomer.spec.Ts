import { test, expect } from '@playwright/test';

test.only("Complete Employee Lifecycle (Admin + Employee + Admin)", async ({ page }) => {
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    await expect(page.getByRole('img', { name: 'company-branding' })).toBeVisible();
    await page.getByPlaceholder('Username').click();
    await page.getByPlaceholder('Username').fill('Admin');
    await page.getByPlaceholder('Password').click();
    await page.getByPlaceholder('Password').fill('admin123');
    await page.getByRole('button', { name: 'Login' }).click();
    // Verify Dashboard URL
    await expect(page).toHaveURL(/dashboard/);

    // Verify Dashboard heading
    await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();

    // Verify Left Menu
    await expect(page.locator('.oxd-sidepanel')).toBeVisible();
    // Verify Logged-in User Profile
    const loggedInUser = await page.locator('.oxd-userdropdown-name').textContent();
    console.log(loggedInUser);

    await page.getByRole('link', { name: 'PIM' }).click();
    await expect(page).toHaveURL(/pim/);
    await expect(page.getByRole('heading', { name: 'PIM' })).toBeVisible();
    await page.getByRole('button', { name: 'Add' }).click();
    await expect(page.getByText('Add Employee')).toBeVisible();

    // Fill employee details
    await page.getByPlaceholder('First Name').fill('John');
    await page.getByPlaceholder('Middle Name').fill('A');
    await page.getByPlaceholder('Last Name').fill('Smith');
    const EmployeeID = await page.locator(".oxd-input").last().inputValue();
    console.log(`Employee ID: ${EmployeeID}`);
    await page.getByRole('button', { name: 'Save' }).click();
    await expect(page.getByText('Successfully Saved')).toBeVisible();
    await page.pause();





});
