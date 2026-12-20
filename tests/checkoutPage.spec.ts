import { test, expect } from "@playwright/test"
import { BASE_URL, USERNAME, PASSWORD } from "../Utils/envConfig"
import { ProductPage } from "../Pages/ProductPage"
import { LoginPage } from "../Pages/LoginPage"
import { LoginLocators } from "../Locators/LoginLocators"
import { CartPage } from "../Pages/CartPage"
import { CheckoutPage } from "../Pages/CheckoutPage"
import { checkoutData } from "../test-data/checkOutData"

test.describe("checkout page validation", () => {

    let loginPage: LoginPage
    let productPage: ProductPage
    let cartPage : CartPage
    let checkoutPage : CheckoutPage

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page)
        productPage = new ProductPage(page)
        cartPage = new CartPage(page)
        checkoutPage = new CheckoutPage(page)

        await page.goto(BASE_URL)
        await loginPage.login(USERNAME, PASSWORD)
        await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")
        await productPage.addFirstProductToCart()
        await productPage.clickOnCartLink()
    })

    test("validate checkoutpage UI elements and url", async({page}) =>{

        await cartPage.clickOnCheckoutButton()
        await expect(page).toHaveURL("https://www.saucedemo.com/checkout-step-one.html")
        const elements = await checkoutPage.getCheckoutElements()
        await expect(elements.PageInfo).toBeVisible()
        await expect(elements.continue).toBeVisible()
        await expect(elements.cancel).toBeVisible()
    })

        test("validate cancel button functionality", async({page}) =>{
        
            await cartPage.clickOnCheckoutButton()
            await checkoutPage.clickOnCancelButton()
            await expect(page).toHaveURL("https://www.saucedemo.com/cart.html")
    })

        test("validate continue button functionality", async({page}) =>{
        
            await cartPage.clickOnCheckoutButton()
            await checkoutPage.fillCheckoutDetails(checkoutData.firstName, checkoutData.lastName, checkoutData.postalCode)
            await checkoutPage.clickOnContinueButton()
    })

    test("validate the error message", async({page}) =>{

        await cartPage.clickOnCheckoutButton()
        await checkoutPage.clickOnContinueButton()
        const error = await checkoutPage.getErrorMessage()
        expect(error?.trim()).toBe("Error: First Name is required")
    })
  
})