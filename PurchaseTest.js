const { Builder } = require('selenium-webdriver');
const chrome = require('selenium-webdriver/chrome')
const LoginPage = require('./pages/LoginPage');
const ProductPage = require('./pages/ProductPage');
const CartPage = require('./pages/CartPage');
const FormPage = require('./pages/FormPage');
let options = new chrome.Options();
options.addArguments('--incognito');
options.setUserPreferences({
    'credentials_enable_service': false,
    'profile.password_manager_enabled': false,
    'profile.password_manager_leak_detection': false
});
options.addArguments('--disable-notifications');
options.addArguments('--disable-infobars');
(async function purchaseTest() {
    let driver = await new Builder().forBrowser('chrome').setChromeOptions(options).build();
    let loginPage = new LoginPage(driver);
    let productPage = new ProductPage(driver);
    let cartPage = new CartPage(driver);
    let formPage = new FormPage(driver);
    try{
    let n = 2;
    await driver.get('https://www.saucedemo.com/');
    await loginPage.login('standard_user','secret_sauce');
    let productItems = await productPage.addFirstNProducts(n);
    let a = await productPage.getCartCount()
    if(a !== String(n)){
        throw new Error('cart count mismatch')
    }
    await cartPage.openCart();
    let cartItems = await cartPage.nameMatch();
    for(let Item of cartItems){
        if(!productItems.includes(Item)){
            throw new Error('items mismatch')
        }
    }
    await formPage.openForm();
    await formPage.formFill('someone','somewhere','10022');
    await formPage.submitForm();
    await formPage.completeCheckout();
    }finally{await driver.quit();}
})();