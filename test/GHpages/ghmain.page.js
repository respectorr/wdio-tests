class GhMainPage{

    get signUpBtn() { return $('.HeaderMenu-link--sign-up') } 
    get textMillon() { return $('//*[text()="Millions of developers and businesses call GitHub home"]') }
    get secondLinkCapilot() { return $$('a[href="/github-copilot/pro"]')[1] }
    get checkTextCopilot() { return $('h1.text-center') }
    get submitBtn() { return $('form[action="/github-copilot/pro/signup"]') }
    get subscribeBtn() { return $('a[href="https://resources.github.com/newsletter/"]') }
    get searchBtn() { return $('span[data-target="qbsearch-input.inputButtonText"]') }
    get inputSearchBtn() { return $('#query-builder-test') }
    get firstLink() { return $$('a[class="prc-Link-Link-85e08"]')[0] }
    get PricingBtn() { return $('a[href="https://github.com/pricing"]') }

    async clickOnSignUpBtn(){
        await this.signUpBtn.click()
    }
    async clickOnsScondLinkCapilot(){
        await this.secondLinkCapilot.click()
    }
    async clickOnSubmitBtn(){
        await this.submitBtn.click()
    }
    async clickOnSubscribeBtn(){
        await this.subscribeBtn.click()
    }
    async clickOnSearchBtn(){
        await this.searchBtn.click()
    }
    async searchText(sometext){
        await this.inputSearchBtn.setValue(sometext)
    }
    async checkAttr(sometext){
        await this.firstLink.getAttribute(sometext)
    }
    async clickPricingBtn(){
        await this.PricingBtn.click()
    }       
}

export default new GhMainPage()