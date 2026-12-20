import { test, expect } from "@playwright/test"
import { BASE_URL, USERNAME, PASSWORD } from "../Utils/envConfig"
import { ProductPage } from "../Pages/ProductPage"
import { LoginPage } from "../Pages/LoginPage"
import { LoginLocators } from "../Locators/LoginLocators"
import { productPageLocators } from "../Locators/ProductPageLocators"
import { productsCart } from "../test-data/products"

test.describe("Product page validation", () => {

    let loginPage: LoginPage
    let productPage: ProductPage

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page)
        productPage = new ProductPage(page)

        await page.goto(BASE_URL)
        await loginPage.login(USERNAME, PASSWORD)
        await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")
    })

    test("validate Logout functionality", async ({ page }) => {

        await productPage.logout()
        await expect(page.locator(LoginLocators.loginButton)).toBeVisible()
    })

    test("Validate About page and navigate back", async ({ page }) => {

        await productPage.openAboutPage()
        await expect(page.locator(productPageLocators.requestDemoButton)).toBeVisible()
        await expect(page.locator(productPageLocators.startFreeButton)).toBeVisible()
        await page.goBack()
        await expect(page.locator(productPageLocators.settingIcon)).toBeVisible()

    })

    test("validate product page", async({page}) =>{

        await productPage.validateAllProductsDisplayed()
        await productPage.addFirstProductToCart()
        await productPage.addAllProductsToCart()
    })

    test("validate all products added to cart", async({page}) =>{

        await productPage.addAllProductsToCart()
    })

    test("validate adding specific products to cart", async({page}) =>{
        await productPage.addSpecificProductsToCart(productsCart)

    })


    test("Filter by name A to Z", async({page}) =>{

        await productPage.filterByNameAtoZ()
        const names = await productPage.getProductNames()
        const sorted = [...names].sort()
        expect(names).toEqual(sorted)

    })

        test("Filter by name Z to A", async({page}) =>{

        await productPage.filterByNameZtoA()
        const names = await productPage.getProductNames()
        const sorted = [...names].sort().reverse()
        expect(names).toEqual(sorted)

    })

      test.only("Filter by price low to high", async({page}) =>{

        await productPage.filterByPriceowtoHigh()
        const prices = await productPage.getProductPrices()
        const sortedPrice = [...prices].sort((a,b)=> a-b)
        expect(prices).toEqual(sortedPrice)

    })

          test.only("Filter by price high to low", async({page}) =>{

        await productPage.filterByPriceHightoLow()
        const prices = await productPage.getProductPrices()
        const sortedPrice = [...prices].sort((a,b)=> b-a)
        expect(prices).toEqual(sortedPrice)

    })
})
