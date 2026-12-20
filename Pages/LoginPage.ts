import { LoginLocators } from "../Locators/LoginLocators";
import { Page } from "@playwright/test"

export class LoginPage
{
    constructor(private page : Page)
    {

    }

    async login(userName : string, password : string)
    {
        await this.page.fill(LoginLocators.UserNameInput,userName);
        await this.page.fill(LoginLocators.passwordInput,password )
        await this.page.click(LoginLocators.loginButton)
    }
}

