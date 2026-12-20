import {  Page } from "@playwright/test"
import { checkoutPageLocators } from "../Locators/CheckoutPageLocators"

export class CheckoutPage{

    constructor(private page : Page){}

    async getCheckoutElements(){

        return {
            PageInfo : this.page.locator(checkoutPageLocators.pageInfo),
            cancel : this.page.locator(checkoutPageLocators.cancelButton),
            continue : this.page.locator(checkoutPageLocators.continueButton)
        }
    }

    async fillCheckoutDetails(firstName : string, lastName: string, postalCode : string){
        await this.page.fill(checkoutPageLocators.firstName, firstName)
        await this.page.fill(checkoutPageLocators.lastName, lastName)
        await this.page.fill(checkoutPageLocators.zippostalcode, postalCode)
    }

    async clickOnCancelButton(){
        await this.page.locator(checkoutPageLocators.cancelButton).click()

    }

    async clickOnContinueButton(){
        await this.page.locator(checkoutPageLocators.continueButton).click()
    }

    async getErrorMessage(){
        return await this.page.locator(checkoutPageLocators.errorMessage).textContent()
    }
}