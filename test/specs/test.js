import { browser, expect } from '@wdio/globals'
import assert from "assert/ strict"

describe("Webdriverio main page", () => {
    xit("should have correct title", async () => {
        await browser.url('https://webdriver.io/');
        const title = await browser.getTitle()
        console.log("Origin " + title);       

        await expect(browser).toHaveTitle('WebdriverIO · Next-gen browser and mobile automation test framework for Node.js | WebdriverIO')
    });

    xit("should show addValue command", async () => {
        await browser.url('https://the-internet.herokuapp.com/login');
        let input = await $("#username")
        await input.addValue("hello")
        await browser.pause(2000)   
        await input.addValue("123")
        await browser.pause(2000)

        await expect(input).toHaveValue("hello123")
    });
     xit("should show setValue command", async () => {
        await browser.url('https://the-internet.herokuapp.com/login');

        let input = await $("#username")
        await input.addValue("world")
        await browser.pause(2000)   

        console.log(await input.getValue());   
        await expect(input).toHaveValue("world")
    });
    xit("should show click command", async () => {
        await browser.url('https://the-internet.herokuapp.com/login');

        let loginButton = await $(".radius")
        await browser.pause(2000)   
        await loginButton.click()
        await browser.pause(4000) 

        let inputUsername = await $("#username")
        await inputUsername.addValue("tomsmith")
        await browser.pause(2000) 

        let inputPassword = await $("#password")
        await inputPassword.addValue("SuperSecretPassword!")
        await browser.pause(2000) 

        await loginButton.click()
        await browser.pause(4000)  
    });

    xit("should show getAttribute command", async () => {
        await browser.url('https://dou.ua/search');

        let inputSearch = await $("#gsc-i-id1")
        let attr = await inputSearch.getAttribute("aria-label")
        console.log("Placeholder attribute is: " + attr) // outputs: шукати

        await inputSearch.setValue("Cat")
        attr = await inputSearch.getValue()
        await browser.pause(2000) 
        console.log("Value attribute is: " + attr) 
    });
    xit("should show getLocation command", async () => {
        await browser.url('https://dou.ua/');

        let inputSearch = await $("#txtGlobalSearch")
        let location = await inputSearch.getLocation()
        console.log("location is: " + location) // outputs: x, y

        let xlocation = await inputSearch.getLocation("x")
        console.log("location by x is: " + xlocation) // outputs: x
    });
    xit("should show getText command", async () => {
        await browser.url('https://webdriver.io/');

        let subtitle = await $('.hero__subtitle')        
        console.log("Subtitle text is: " + await subtitle.getText()) // outputs: Next-gen browser...
    });

    xit("Home work", async () => {
        await browser.url('https://webdriver.io/');
        await browser.maximizeWindow()

        await browser.pause(2000) 
        let navBarApi = await $('.navbar__item[href="/docs/api"]') 
        navBarApi.click()     
        await browser.pause(2000) 
//Checking page
        await expect(browser).toHaveUrl('https://webdriver.io/docs/api')
        await expect($('h1.=Introduction')).toHaveText('Introduction')
        await expect($('a.=WebDriver')).toHaveHref('/docs/api/webdriver')

       let search = await $('.DocSearch-Button-Placeholder').click()
       await browser.pause(2000) 
// Send into search and .clearValue()
       let inputSearch = await $('.DocSearch-Input')
       await inputSearch.addValue("all is done")       
       await inputSearch.clearValue()
       await browser.pause(2000)
    });

    xit("Should show if an element is clickable", async () => {
        await browser.url('https://webdriver.io/');

        const blogButton = await $('.navbar__item[href="/docs/gettingstarted"]') 
        let clickable = await blogButton.isClickable()
        console.log("Is clicable: " + clickable)
        
    });

    xit("Should show if an element is displayed", async () => {
        await browser.url('https://webdriver.io/');

        const blogButton = await $('.button[href="/docs/gettingstarted"]') 
        let displayed = await blogButton.isDisplayed()
        console.log("Is displayed: " + displayed)
        
    });

    xit("Should show if an element is visible", async () => {
        await browser.url('https://webdriver.io/');

        const blogButton = await $('.button[href="/docs/gettingstarted"]') 
        let visible = await blogButton.isDisplayed({ withinViewport: true })
        console.log("Is blog bt visible in viewport: " + visible)
        
        const footer = await $('.footer__link-item[href="/docs/gettingstarted"]') 
        let footerIsDisp = await footer.isDisplayed({ withinViewport: true })
        console.log("Is footer visible in viewport: " + footerIsDisp)
        });

    xit("Should show if an element is enabled", async () => {
        await browser.url('https://webdriver.io/');

        const getStartedLink = await $('.button[href="/docs/gettingstarted"]') 
        let isEnabled = await getStartedLink.isEnabled()
        console.log("Is button isEnabled: " + isEnabled)        
    });  
    
    xit("Should show if an element is focused", async () => {
        await browser.url('https://webdriver.io/');

        const getStartedLink = await $('.button[href="/docs/gettingstarted"]') 
        let isFocused = await getStartedLink.isFocused()
        console.log("Is button isFocused before click : " + isFocused)       
        await browser.pause(2000)    
        await getStartedLink.click()
        isFocused = await getStartedLink.isFocused()
        console.log("Is button isFocused after click : " + isFocused)  
        await browser.pause(2000)  
    }); 

    xit("Should show save Screenshot", async () => {
        await browser.url('https://webdriver.io/');

        const getStartedLink = await $('.button[href="/docs/gettingstarted"]') 
        await browser.pause(4000)  
        await getStartedLink.scrollIntoView()
        await browser.pause(4000) 
        await getStartedLink.saveScreenshot('linkScreenshot.png')             
    }); 
    xit("Should swith to another window", async () => {
        await browser.url('https://webdriver.io/');
        
        await browser.newWindow('https://google.com/');
        await browser.pause(4000) 

        await browser.switchWindow('https://webdriver.io/');
        await browser.pause(4000)                     
    }); 
    
    xit("Should show wait untill command", async () => {
        await browser.url('https://webdriver.io/'); 

        await browser.waitUntil(async () => {
            return $('.button[href="/docs/gettingstarted"]').isDisplayed();
        }, 5000, "Button is not displayed")
    }); 

    xit("Should get html for certain element", async () => {
        await browser.url('https://webdriver.io/'); 

        const outerHTML = await $('.dropdown__menu').getHTML()
        console.log("outerHTML :" + outerHTML)

        const innerHTML = await $('.dropdown__menu').getHTML(false)
        console.log("innerHTML :" + innerHTML)
    }); 


    xit("Home work 2", async () => {
        await browser.url('https://webdriver.io/');
        await browser.maximizeWindow()
        await browser.pause(2000) 

        let navBarApi = await $('div a[href="/docs/api"]') 
        navBarApi.click()     
        await browser.pause(2000) 
// Scrolling and Checking Blog is displayed
        const blogFooter = await $('.footer__link-item[href="/blog"]')
        await blogFooter.scrollIntoView()
        let displayed = await blogFooter.isDisplayed()
        console.log("Is Blog displayed: " + displayed)
        await expect(blogFooter).toBeDisplayed()
// Checking visable and enable of Protocol Commands
        await browser.pause(2000)         
        const protocolCommand = await $('.pagination-nav__link[href="/docs/api/protocols"]')
        let visible = await protocolCommand.isDisplayed({ withinViewport: true })
        console.log("Is Protocol Commands visible in viewport: " + visible)

        let isEnabled = await protocolCommand.isEnabled()
        console.log("Is Protocol Commands isEnabled: " + isEnabled) 
        await browser.pause(2000) 
//  Checking if WebDriver Protocol is displayed   
        await protocolCommand.click()   
        await browser.waitUntil(async () => {
            return $('#webdriver-protocol').isDisplayed();
        }, 5000, "WebDriver Protocol is not displayed")

    });      

});

