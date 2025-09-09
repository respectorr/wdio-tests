import GhMainPage from "../GHpages/ghmain.page";
import SignUpPage from "../GHpages/signup.page";
import ResourcesPage from "../GHpages/resources";
import PricingPage from "../GHpages/pricing.page";
import { Key } from 'webdriverio';

describe("Webdriverio GHMainPage",  () => {

    it("Signing Up on github", async () => {
        await browser.url('https://github.com');  
        await browser.maximizeWindow()

        await GhMainPage.clickOnSignUpBtn()
        await browser.pause(2000)
//checking Singn up text
        await expect(SignUpPage.signUpText).toHaveText("Sign up for GitHub") 
//Sign up
        await SignUpPage.sendEmail()
        await SignUpPage.sendPassword()
        await SignUpPage.sendLogin()

        await SignUpPage.clickOnCheckbox()
        await browser.pause(4000)
    });

    it("Scrolling and trying Capilot github", async () => {
        await browser.url('https://github.com');  
        await browser.maximizeWindow()

        await GhMainPage.textMillon.scrollIntoView()
        await expect(GhMainPage.secondLinkCapilot).toBeDisplayedInViewport()
        await browser.pause(2000)
        await GhMainPage.clickOnsScondLinkCapilot()
        await browser.pause(2000)

        await expect(GhMainPage.checkTextCopilot).toHaveText("Try Copilot Pro for 30 days free") 
        await browser.pause(2000)
        await GhMainPage.clickOnSubmitBtn() 
    });

    it("Scrolling and trying ResourcesPage github", async () => {
        await browser.url('https://github.com');  
        await browser.maximizeWindow()

        await GhMainPage.subscribeBtn.scrollIntoView()        
        await browser.pause(2000)
        await expect(GhMainPage.subscribeBtn).toBeClickable()
        await GhMainPage.clickOnSubscribeBtn()

        await expect(browser).toHaveUrl('https://resources.github.com/newsletter/')
        await expect(ResourcesPage.checkSubsText).toHaveText("Subscribe to our developer newsletter") 

        await ResourcesPage.country.scrollIntoView()
        await ResourcesPage.sendEmail()
        await ResourcesPage.selectCountry()
        await browser.pause(2000)
        await ResourcesPage.clickOnCheckbox()
        await ResourcesPage.clickOnSubmitBtn()
        await browser.pause(2000)
        await expect(ResourcesPage.checkTextThanks).toHaveText("Thanks for subscribing!") 
        await browser.pause(2000)
    });
    
    it("Testing search on github", async () => {
        await browser.url('https://github.com');  
        await browser.maximizeWindow()
        await browser.pause(2000)
//Searching some text
        await GhMainPage.clickOnSearchBtn()
        await browser.pause(2000)
        await GhMainPage.searchText("act")
// Sending the Enter key
        browser.keys(Key.Enter);        
        await browser.pause(2000)
//Checking if "act" is in href 
        await expect(GhMainPage.firstLink).toHaveAttr('href', expect.stringContaining('act'))      
    });
    
    it("Testing Pricing on github", async () => {
        await browser.url('https://github.com');  
        await browser.maximizeWindow()
        await browser.pause(2000)
//Checking PricingPage by Compare features
        await GhMainPage.clickPricingBtn()
        await expect(PricingPage.checkPricing).toHaveText("Try the Copilot-powered platform") 
        await PricingPage.linkAllFeature.scrollIntoView()
        await browser.pause(2000)
        await PricingPage.clicklinkAllFeature()
        await PricingPage.textCompareFeature.scrollIntoView()
        await browser.pause(2000)
        await expect(PricingPage.textCompareFeature).toHaveText("Compare features")     
    });
});