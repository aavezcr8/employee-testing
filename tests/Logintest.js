const { Builder, By, until } = require("selenium-webdriver");
require("geckodriver");

(async function loginTest() {

  let driver = await new Builder().forBrowser("firefox").build();

  try {

    // Open login page
    await driver.get("http://localhost:3000/login.html");

    // Wait for username field
    await driver.wait(until.elementLocated(By.id("username")), 5000);

    // Enter username & password
    await driver.findElement(By.id("username")).sendKeys("aavez");
    await driver.findElement(By.id("password")).sendKeys("1234");

    // Click login button
    let loginBtn = await driver.findElement(By.tagName("button"));
    await loginBtn.click();

    // Wait until redirected to index page
    await driver.wait(until.urlContains("index.html"), 5000);

    let currentUrl = await driver.getCurrentUrl();

    if (currentUrl.includes("index.html")) {
      console.log("Login Test Passed ✅");
    } else {
      console.log("Login Test Failed ❌ - No Redirect");
    }

  } catch (err) {
    console.log("Login Test Failed ❌");
    console.log(err);
  } finally {
  await driver.sleep(8000);
  await driver.quit();
}
})();
