import { test, expect } from "@playwright/test"
import { BASE_URL, USERNAME, PASSWORD } from "../Utils/envConfig"
import { ProductPage } from "../Pages/ProductPage"
import { LoginPage } from "../Pages/LoginPage"
import { LoginLocators } from "../Locators/LoginLocators"
import { CartPage } from "../Pages/CartPage"
import { CheckoutPage } from "../Pages/CheckoutPage"
import { checkoutData } from "../test-data/checkOutData"
import { checkoutOverviewPageLocators } from "../Locators/CheckoutOverviewLocators"
import { productsCart } from "../test-data/products"
import { checkoutOverviewPage } from "../Pages/CheckoutOverviewPage"

test.describe("checkout overview page validation", () => {

    let loginPage: LoginPage
    let productPage: ProductPage
    let cartPage : CartPage
    let checkoutPage : CheckoutPage
    let checkoutOverview : checkoutOverviewPage

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page)
        productPage = new ProductPage(page)
        cartPage = new CartPage(page)
        checkoutPage = new CheckoutPage(page)
        checkoutOverview = new checkoutOverviewPage(page)

        await page.goto(BASE_URL)
        await loginPage.login(USERNAME, PASSWORD)
        await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")
        await productPage.getSpecificProductsDetails(productsCart)
        await productPage.clickOnCartLink()
        await cartPage.clickOnCheckoutButton()
        await checkoutPage.fillCheckoutDetails(checkoutData.firstName, checkoutData.lastName, checkoutData.postalCode)
        await checkoutPage.clickOnContinueButton()
    })

    test("validate checkout overview UI and url", async({page}) =>{
      await expect(page).toHaveURL("https://www.saucedemo.com/checkout-step-two.html")
      const elements = await checkoutOverview.getCheckoutOverviewElements()
      await expect(elements.pageInfo).toBeVisible()
      await expect(elements.cancelButtin).toBeVisible()
      await expect(elements.finishButton).toBeVisible()

    })

    test("validate cancel button functionality", async({page}) =>{
        await checkoutOverview.clickCancel()
        await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")

    })

    test("validate item total calculation", async({page}) =>{

        const overviewProducts = await checkoutOverview.getOverviewProducts()
        const calculatedTotal = await overviewProducts.reduce((sum, {price}) => sum + parseFloat(price.replace("$","")),0)
        const UIItemTotal = await checkoutOverview.getItemTotal()
        expect(calculatedTotal).toBe(UIItemTotal)
    })

    test("Validate final total (Itemtotal + tax)", async({page}) =>{
        
        const itemTotal = await checkoutOverview.getItemTotal()
        const tax = await checkoutOverview.gettax()
        const total = await checkoutOverview.getTotal()

        const ecpectedFinalTotal = itemTotal + tax
        expect(total).toBe(ecpectedFinalTotal)
    })

    test("validate finish button functionality", async({page}) =>{
        
    })

  
})