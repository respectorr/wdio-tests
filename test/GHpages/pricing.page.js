class PricingPage{

    get checkPricing() { return $('h1.h2-mktg') }
    get linkAllFeature() { return $('*=Compare all features') }
    get textCompareFeature() { return $('h1.h1') }    
    
    async clicklinkAllFeature(){
        await this.linkAllFeature.click()
    }     
}

export default new PricingPage()