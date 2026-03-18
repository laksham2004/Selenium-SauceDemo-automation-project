const {By,until} = require('selenium-webdriver');
class CartPage{
    constructor(driver){
        this.driver = driver;
        this.cartLink = By.className('shopping_cart_link');
        this.title = By.className('title');
        this.Itemnames = By.className('inventory_item_name');
    }
    async openCart(){
        await this.driver.findElement(this.cartLink).click();
        let title = await this.driver.wait(until.elementLocated(this.title),
        10000);
        await this.driver.wait(until.elementTextIs(title, 'Your Cart'),
        10000);}

    async nameMatch(){
        let CartItemNames = await this.driver.findElements(this.Itemnames);
        let names = [];
        for (let item of CartItemNames){
            names.push(await item.getText());
        }
        return names
    }}module.exports = CartPage;