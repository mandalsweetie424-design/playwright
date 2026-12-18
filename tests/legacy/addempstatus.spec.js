import { test, expect } from '@playwright/test';
test('verify admin can create employment status', async ({ page }) => {
    //Launching url
    await page.goto ('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    //Enter the username
    await page.locator("input[name='username']").fill ("Admin")
    //Enter Password
    await page.locator("input[name='password']").fill ("admin123")
    //Click on login button
    await page.locator("button[type='submit']").click()
    //verify dashboard url(currnt url)
    await expect(page).toHaveURL('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    //click on admin module
    await page.locator("//span[text()='Admin']").click()
    //click on job option
    await page.locator("//li[contains(.,'Job')]").click()
    //click on employement status
    await page.locator("//a[normalize-space(text())='Employment Status']").click()
    //click on add button
    await page.locator("//button[contains(.,'Add')]").click()
    //Enter name
    await page.locator("//label[normalize-space(text())='Name']/following::input").fill("part ttime job")
    //click on save button
    await page.locator("//button[@type='submit']").click()
    await expect(page).toHaveURL('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    //close the browser
    await page.close()
}
)
