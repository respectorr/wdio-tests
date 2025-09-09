import MainPage from "./../pages/main.page.js"
import GameDevPage from "./../pages/gamedev.page.js"
import GameDevTopRatesPage from "./../pages/gamedevToprates.page.js"
import SalaryPage from "./../pages/salary.page.js"
import JobsPage from "./../pages/jobs.js";
import CommunitiesPage from "./../pages/communities.js";


describe("Webdriverio MainPage",  () => {

    xit("done", async () => {
        await browser.url('https://dou.ua');   

        await MainPage.clickOnForumBtn()
        await browser.pause(2000)

        await MainPage.clickOnBandBtn()
        await browser.pause(2000)

        await MainPage.clickOnSalariesBtn()
        await browser.pause(2000)

        await MainPage.clickOnGameDevBtn()
        await browser.pause(2000)

        //await expect(GameDevPage.companyGameDevsRateLink).toBeClickable()    
        
        await GameDevPage.clickOnTopGameRateLink()

        await expect(GameDevTopRatesPage.title).toHaveText("Матеріали на тему «топ ігор місяця»")  

    });

    itx("Home work checking site dou.ua", async () => {
        await browser.url('https://dou.ua');  

        await MainPage.clickOnSalariesBtn()
        await browser.pause(2000)
        await expect(SalaryPage.kvartal).toHaveText("I КВАРТИЛЬ")  

        await MainPage.clickOnJobsBtn()        
        await JobsPage.clickOnJobsSerachbtn()
        await expect(JobsPage.jobsResult).toBeDisplayedInViewport()

        await MainPage.clickOnCommunitiesBtn()
        await expect(CommunitiesPage.frontend).toBeDisplayedInViewport()
        await expect(CommunitiesPage.frontend).toBeDisplayedInViewport()
        await expect(CommunitiesPage.joinLink).toBeClickable()

    });

});