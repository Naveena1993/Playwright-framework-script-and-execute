import { Page } from "@playwright/test"
import { checkoutOverviewPageLocators } from "../Locators/CheckoutOverviewLocators"

export class checkoutOverviewPage{

    constructor(private page : Page){}

    async getCheckoutOverviewElements(){

        return{
            pageInfo : await this.page.locator(checkoutOverviewPageLocators.pageInfo),
            cancelButtin : await this.page.locator(checkoutOverviewPageLocators.cancelButton),
            finishButton : await this.page.locator(checkoutOverviewPageLocators.finishButton)
        }
    }

    async getOverviewProducts(){

         const allNames = await this.page.locator(checkoutOverviewPageLocators.productNames).allTextContents()
            const allDescription = await this.page.locator(checkoutOverviewPageLocators.productDescription).allTextContents()
            const allPrices = await this.page.locator(checkoutOverviewPageLocators.productPrice).allTextContents()
        
            const allOverviewProducts = allNames.map((_,i)=>
                
                ({
                    name : allNames[i].trim(),
                    description : allDescription[i].trim(),
                    price : allPrices[i].trim()
        
            }))
        
            return allOverviewProducts
    }

    async getItemTotal(){
        const text = await this.page.locator(checkoutOverviewPageLocators.itemTotal).textContent()
        return parseFloat(text!.replace("Item total: $", "").trim())
    }

    async gettax(){
        const text = await this.page.locator(checkoutOverviewPageLocators.tax).textContent()
        return parseFloat(text!.replace("Tax: $", "").trim())
    }

    async getTotal(){
        const text = await this.page.locator(checkoutOverviewPageLocators.total).textContent()
        return parseFloat(text!.replace("Total: $", "").trim())
    }

    async clickCancel(){
        await this.page.locator(checkoutOverviewPageLocators.cancelButton).click()
    }

    async clickOnFinish(){
        await this.page.locator(checkoutOverviewPageLocators.finishButton).click()
    }
}