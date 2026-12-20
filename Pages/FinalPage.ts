import { Page } from "@playwright/test"
import { finalPageLocators } from "../Locators/FinalPageLocators"

export class FinalPage{

    constructor(private page : Page){}

    async getFinalpageElements(){
        return{
            pageInfor : this.page.locator(finalPageLocators.pageInfo),
            successMessage : this.page.locator(finalPageLocators.successMsg),
            backHomeButton : this.page.locator(finalPageLocators.bacKHomeButton)
        }

    }

    async getSuccessMessageText(){
       const text = this.page.locator(finalPageLocators.successMsg).textContent()
       return text
    }

    async clickOnBackHomeButton(){
        await this.page.locator(finalPageLocators.bacKHomeButton).click()
    }

}