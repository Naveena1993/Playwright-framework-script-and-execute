import {test, expect} from 'playwright/test'
import { LoginLocators } from '../Locators/LoginLocators'
import { BASE_URL,USERNAME,PASSWORD } from '../Utils/envConfig'
import { LoginPage } from '../Pages/LoginPage'


test('Login to saucedemo application with valid credentials', async({page})=>

{

    const loginPage = new LoginPage(page)

    await page.goto(BASE_URL)
    await loginPage.login(USERNAME,PASSWORD)
    // await page.locator("#user-name").fill("standard_user")
    // await page.locator("#password").fill("secret_sauce")
    // await page.locator("#login-button").click()
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")
    console.log("Login is successful")
    await page.pause()
}
)