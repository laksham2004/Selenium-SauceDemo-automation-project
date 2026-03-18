const { By,until } = require('selenium-webdriver');
class ProductPage{
    constructor(driver){
        this.driver = driver;
        this.products = By.className('btn_inventory');
        this.productNames = By.className('inventory_item_name');
        this.cartBadge = By.className('shopping_cart_badge');
        this.title = By.className('title');
    }
async addFirstNProducts(n){
    await this.driver.wait( async()=>{
        let title = await this.driver.findElement(this.title);
        let text = await title.getText();
        return text ===  'Products';},
        10000);
        let productItems = await this.driver.findElements(this.productNames);
        await this.driver.wait(until.elementsLocated(this.products),
        10000);
        if (productItems.length < n) {
            throw new Error('Not enough products');}
            let names = [];
            let items = await this.driver.findElements(this.products);
            for(let i=0;i<n;i++){
                names.push(await productItems[i].getText());
                await items[i].click();
            }return names;
}
async getCartCount() {
    let badge = await this.driver.wait(
        until.elementLocated(this.cartBadge),
        10000
    );

    return await badge.getText();
}}module.exports = ProductPage;