class ResourcesPage{

    get checkSubsText() { return $('#hero-section-brand-heading')}
    get inputEmail() { return $('input[type="email"]')}
    get country() { return $('#country')}    
    get checkbox() { return $('input[type="checkbox"]')}
    get submitBtn() { return $('button[type="submit"]')}  
    get checkTextThanks() { return $('#hero-section-brand-heading') } 
   
    async sendEmail(){
        await this.inputEmail.setValue("example@i.ua")
    }
    async selectCountry(){
        await this.country.selectByIndex("224")
    }     
    async clickOnCheckbox(){
        await this.checkbox.click()
    }
    async clickOnSubmitBtn(){
        await this.submitBtn.click()
    }   
}

export default new ResourcesPage()