class GameDevPage{
    
    get companyGameDevsRateLink() {return $('//*[text()="Топ-25 геймдев-компаній"]')}
    get topGameRateLink() {return $('//*[text()="Топ ігор місяця"]')}

    async clickOnTopGameRateLink(){
        await this.topGameRateLink.click()
    }

}

export default new GameDevPage()