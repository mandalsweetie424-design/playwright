import { test, expect} from '@playwright/test';
import { loginPage } from '../pages/loginpage.po';

test.describe("Verify Login", () => {

    test("Verify Login with valid credentials", async ({ page }) => {

        const login = new loginPage(page)
        await login.launchUrl()
        await login.verifyLogo()
        await login.loginwithCreds(process.env.APP_USERNAME,process.env.APP_PASSWORD)
        await login.loginSuccess()



    })

})