export class yourinfo{
    constructor(page){
        this.page=page
        this.FirstNameField = page.locator('#first-name')
        this.LastNameField = page.locator('#last-name')
        this.ZipCodeField = page.locator('#postal-code')
        this.continueButton = page.locator('#continue')
    }
    async fillYourInfo(firstname, lastname, zipcode){
        await this.FirstNameField.fill(firstname)
        await this.LastNameField.fill(lastname)
        await this.ZipCodeField.fill(zipcode)
        await this.continueButton.click()
    }
}