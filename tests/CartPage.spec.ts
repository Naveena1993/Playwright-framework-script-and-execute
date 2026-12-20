import { test, expect } from "@playwright/test"
import { BASE_URL, USERNAME, PASSWORD } from "../Utils/envConfig"
import { ProductPage } from "../Pages/ProductPage"
import { LoginPage } from "../Pages/LoginPage"
import { LoginLocators } from "../Locators/LoginLocators"
import { productPageLocators } from "../Locators/ProductPageLocators"
import { productsCart } from "../test-data/products"
import { CartPage } from "../Pages/CartPage"

test.describe("Cart page validation", () => {

    let loginPage: LoginPage
    let productPage: ProductPage
    let cartPage : CartPage

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page)
        productPage = new ProductPage(page)
        cartPage = new CartPage(page)

        await page.goto(BASE_URL)
        await loginPage.login(USERNAME, PASSWORD)
        await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")
    })

    test("Validate cart page URL and UI Elements", async({page}) =>{

        await productPage.addFirstProductToCart()
        await productPage.clickOnCartLink()
        await expect(page).toHaveURL("https://www.saucedemo.com/cart.html")
        const ui = cartPage.getCartpageElements()
        await expect((await ui).cartTitle).toBeVisible()
        await expect((await ui).shoppingCart).toBeVisible()
        await expect((await ui).checkOut).toBeVisible()
        
    })


    test("Validate continue shopping functionality", async({page}) =>{
        await productPage.addFirstProductToCart()
        await productPage.clickOnCartLink()
        await cartPage.clickOnContinueShopping()
        await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")

})


    test("Validate first product in the cart page", async({page}) =>{
        const firstProduct = await productPage.getFirstProductDetails()
        await productPage.addFirstProductToCart()
        await productPage.clickOnCartLink()
        await page.waitForTimeout(2000)
        const cartProducts = await cartPage.getCartProducts()
        expect(cartProducts[0]).toEqual(firstProduct)
    })


    test("Validate all products added to the cart page", async({page}) =>{
        const allProductDetails = await productPage.getAllProductDetails()
        await productPage.addAllProductsToCart()
        await productPage.clickOnCartLink()
        const cartProducts = await cartPage.getCartProducts()
        expect(cartProducts).toEqual(allProductDetails)
    })

    test("Validate specific products added to cart page", async({page}) =>{

        const getSpecificProductDetails = await productPage.getSpecificProductsDetails(productsCart)
        await productPage.addSpecificProductsToCart(productsCart)
        await productPage.clickOnCartLink()
        const cartProducts = await cartPage.getCartProducts()
        expect(cartProducts).toEqual(getSpecificProductDetails)
    })

    test("Validate remove product functionality", async({page}) =>{

        await productPage.addAllProductsToCart()
        await productPage.clickOnCartLink()

        const initialProducts = await cartPage.getCartProducts()
        expect(initialProducts.length).toBeGreaterThan(0)

        await cartPage.removeFirstProduct()
        const getUpdatedProductDetails = await cartPage.getCartProducts()
        expect(getUpdatedProductDetails.length).toBe(initialProducts.length-1)
        })
})

