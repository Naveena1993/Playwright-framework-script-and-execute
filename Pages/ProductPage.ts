import { Page } from "@playwright/test";
import { productPageLocators } from "../Locators/ProductPageLocators";

export class ProductPage {

    constructor(private page : Page)
    { }

    async logout(){
        await this.page.click(productPageLocators.settingIcon)
        await this.page.click(productPageLocators.logoutLink)
    }

    async openAboutPage(){

        await this.page.click(productPageLocators.settingIcon)
        await this.page.click(productPageLocators.aboutLink)
    }

    async validateAllProductsDisplayed(){
        const names = await this.page.locator(productPageLocators.productNames).allTextContents()
        const description = await this.page.locator(productPageLocators.productDescription).allTextContents()
        const price = await this.page.locator(productPageLocators.productPrice).allTextContents()
        const buttons = await this.page.locator(productPageLocators.addToCartButton).count()

        if(names.length == 0)
            throw new Error("No products found")

        if(names.length !== description.length || names.length !== price.length || names.length !== buttons)
            throw new Error("Mismatch among the product details")
 }


 async addFirstProductToCart(){

    await this.page.locator(productPageLocators.addToCartButton).first().click()

 }

 async addAllProductsToCart(){

    const buttons = await this.page.locator(productPageLocators.addToCartButton)
    const count = await buttons.count()

    for(let i=0; i<count; i++){

        await buttons.nth(i).click()
        // await this.page.waitForTimeout(3000)
    }
}

async addSpecificProductsToCart(productName : string[]){

    const addProducts = await this.page.locator(productPageLocators.productNames)
    const count = await addProducts.count()
    for(let i=0;i<count;i++){
        const name = await addProducts.nth(i).textContent()
        if(name && productName.includes(name.trim())){
            await this.page.locator(productPageLocators.addToCartButton).nth(i).click()
            await this.page.waitForTimeout(3000)
        }

    }
}

async filterByNameAtoZ(){

    this.page.selectOption(productPageLocators.filterDDdropdown, "az")
}

async filterByNameZtoA(){

    this.page.selectOption(productPageLocators.filterDDdropdown, "za")
    await this.page.waitForTimeout(3000)
}

async filterByPriceowtoHigh(){

    this.page.selectOption(productPageLocators.filterDDdropdown, "lohi")
     await this.page.waitForTimeout(3000)
}

async filterByPriceHightoLow(){

    this.page.selectOption(productPageLocators.filterDDdropdown, "hilo")
     await this.page.waitForTimeout(3000)
}

async getProductNames(){

    return await this.page.locator(productPageLocators.filterDDdropdown).allTextContents()
}

async getProductPrices(){

  const prices =  await this.page.locator(productPageLocators.productPrice).allTextContents()
  return prices.map(price => parseFloat(price.replace('$', '')))
}

async clickOnCartLink(){
    await this.page.locator(productPageLocators.cartLink).click()
}

async getFirstProductDetails(){

    const name = await this.page.locator(productPageLocators.productNames).first().textContent()
    const description = await this.page.locator(productPageLocators.productDescription).first().textContent()
    const price = await this.page.locator(productPageLocators.productPrice).first().textContent()

    return {
        name : name?.trim(),
        description : description?.trim(),
        price : price?.trim()
    }
}


async getAllProductDetails(){

    const allNames = await this.page.locator(productPageLocators.productNames).allTextContents()
    const allDescription = await this.page.locator(productPageLocators.productDescription).allTextContents()
    const allPrices = await this.page.locator(productPageLocators.productPrice).allTextContents()

    const allProducts = allNames.map((_,i)=>
        
        ({
            name : allNames[i].trim(),
            description : allDescription[i].trim(),
            price : allPrices[i].trim()

    }))

    return allProducts
    //array of object [{name, description, price}, {}, {}]
}

async getSpecificProductsDetails(productName : string[]){

    const allNames = await this.page.locator(productPageLocators.productNames).allTextContents()
    const allDescription = await this.page.locator(productPageLocators.productDescription).allTextContents()
    const allPrices = await this.page.locator(productPageLocators.productPrice).allTextContents()

    const allProducts = allNames.map((_,i)=>
        
        ({
            name : allNames[i].trim(),
            description : allDescription[i].trim(),
            price : allPrices[i].trim()

    }))

    return allProducts.filter(p => productName.includes(p.name))

}
}