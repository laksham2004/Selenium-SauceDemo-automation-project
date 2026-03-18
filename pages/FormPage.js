const {By,until} = require('selenium-webdriver');
class FormPage{
    constructor(driver){
        this.driver = driver;
        this.checkoutBtn = By.id('checkout');
        this.firstname = By.id('first-name');
        this.lastname = By.id('last-name');
        this.postalCode = By.id('postal-code');
        this.submit = By.id('continue');
        this.complete = By.id('finish');
        this.title = By.className('title');
    }
    async openForm(){
        await this.driver.findElement(this.checkoutBtn).click();
        let title = await this.driver.wait(
            until.elementLocated(this.title),
            10000);
        await this.driver.wait(
            until.elementTextIs(title, 'Checkout: Your Information'),
        10000 )
    }
    async formFill(fname,lname,zipcode){
        let first = await this.driver.wait(until.elementLocated(this.firstname),
        10000);
        await this.driver.wait(until.elementIsVisible(first), 10000);
        await first.sendKeys(fname);
        let last = await this.driver.wait(until.elementLocated(this.lastname),
        10000);  
        await this.driver.wait(until.elementIsVisible(last), 10000);
        await last.sendKeys(lname);
        let zip = await this.driver.wait(until.elementLocated(this.postalCode),
        10000);
        await this.driver.wait(until.elementIsVisible(zip), 10000);
        await zip.sendKeys(zipcode);
        await this.driver.findElement(this.postalCode).sendKeys(zipcode);
        await this.driver.sleep(500);
    }
    async submitForm(){
        let btn = await this.driver.wait(until.elementLocated(this.submit),
        10000);
        await btn.click();
        let title = await this.driver.wait(until.elementLocated(this.title),
        10000);
        await this.driver.wait(until.elementTextIs(title, 'Checkout: Overview'),
        10000);
    }
    async completeCheckout(){
        await this.driver.findElement(this.complete).click();
        let header = await this.driver.wait(until.elementLocated(By.className('complete-header')),
        10000);
        let text = await header.getText();
        if (text !== 'Thank you for your order!') {
            throw new Error('Order not completed');}
        }}module.exports = FormPage;