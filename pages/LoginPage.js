const { By } = require('selenium-webdriver');
class LoginPage{
    constructor(driver){
        this.driver = driver;
        this.username = By.id('user-name')
        this.password = By.id('password')
        this.loginBtn = By.id('login-button')}
    async login(username,password){
        await this.driver.findElement(this.username).sendKeys(username);
        await this.driver.findElement(this.password).sendKeys(password);
        await this.driver.findElement(this.loginBtn).click();
    }}module.exports = LoginPage;