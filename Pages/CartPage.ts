import { Page } from "@playwright/test";
import { cartPageLocators } from "../Locators/CartPageLocators";

export class CartPage {

    constructor(private page : Page){}

    async clickOnContinueShopping(){

        await this.page.locator(cartPageLocators.continueShoppingButton).click()
    }

    async getCartpageElements(){

        return{
            cartTitle : this.page.locator(cartPageLocators.cartTitle),
            shoppingCart : this.page.locator(cartPageLocators.continueShoppingButton),
            checkOut : this.page.locator(cartPageLocators.checkOutButton)
        }
    }

    async getCartProducts(){

         const allNames = await this.page.locator(cartPageLocators.productNames).allTextContents()
            const allDescription = await this.page.locator(cartPageLocators.productDescription).allTextContents()
            const allPrices = await this.page.locator(cartPageLocators.productPrice).allTextContents()
        
            const allCartProducts = allNames.map((_,i)=>
                
                ({
                    name : allNames[i].trim(),
                    description : allDescription[i].trim(),
                    price : allPrices[i].trim()
        
            }))
        
            return allCartProducts
    }

    async removeFirstProduct(){

        await this.page.locator(cartPageLocators.removeButton).click()
    }

    async clickOnCheckoutButton(){
        await this.page.locator(cartPageLocators.checkOutButton).click()
    }
}