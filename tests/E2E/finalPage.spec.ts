import { test, expect } from "@playwright/test"
import { BASE_URL, USERNAME, PASSWORD } from "../../Utils/envConfig"
import { ProductPage } from "../../Pages/ProductPage"
import { LoginPage } from "../../Pages/LoginPage"
import { LoginLocators } from "../../Locators/LoginLocators"
import { CartPage } from "../../Pages/CartPage"
import { CheckoutPage } from "../../Pages/CheckoutPage"
import { checkoutData } from "../../test-data/checkOutData"
import { checkoutOverviewPageLocators } from "../../Locators/CheckoutOverviewLocators"
import { productsCart } from "../../test-data/products"
import { checkoutOverviewPage } from "../../Pages/CheckoutOverviewPage"
import { FinalPage } from "../../Pages/FinalPage"
import { finalPageLocators } from "../../Locators/FinalPageLocators"

test.describe("Final page validation", () => {

    let loginPage: LoginPage
    let productPage: ProductPage
    let cartPage : CartPage
    let checkoutPage : CheckoutPage
    let checkoutOverview : checkoutOverviewPage
    let finalPage : FinalPage

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page)
        productPage = new ProductPage(page)
        cartPage = new CartPage(page)
        checkoutPage = new CheckoutPage(page)
        checkoutOverview = new checkoutOverviewPage(page)
        finalPage = new FinalPage(page)

        await page.goto(BASE_URL)
        await loginPage.login(USERNAME, PASSWORD)
        await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html/Engineer B")
        await productPage.getSpecificProductsDetails(productsCart)
        await productPage.clickOnCartLink()
        await cartPage.clickOnCheckoutButton()
        await checkoutPage.fillCheckoutDetails(checkoutData.firstName, checkoutData.lastName, checkoutData.postalCode)
        await checkoutPage.clickOnContinueButton()
        await checkoutOverview.clickOnFinish()
    })

    test("validate checkout overview page UI and url", async({page}) =>{
        await expect(page).toHaveURL("https://www.saucedemo.com/checkout-complete.html")
        const elements = await finalPage.getFinalpageElements()
        await expect(elements.pageInfor).toBeVisible()
        await expect(elements.backHomeButton).toBeVisible()
        await expect(elements.successMessage).toBeVisible()

    })

    test("validate success message", async({page}) =>{
        const successMessage = await finalPage.getSuccessMessageText()
        const expectedMessage = "Thank you for your order!"
        await expect(successMessage).toBe(expectedMessage)
    })

    test("validate back home button ", async({page}) =>{
        await finalPage.clickOnBackHomeButton()
        await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")
    })

      test("validate back home button 1234 ", async({page}) =>{
        await finalPage.clickOnBackHomeButton()
        await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")
    })

  
})