const { Builder, By, until } = require("selenium-webdriver");
require("geckodriver");

(async function viewEmployeeTest() {

  let driver = await new Builder().forBrowser("firefox").build();

  try {

    await driver.get("http://localhost:3000/viewEmployee.html");

    await driver.sleep(3000);

    console.log("Current URL:", await driver.getCurrentUrl());

    let source = await driver.getPageSource();
    console.log("Page Loaded Length:", source.length);

    let buttons = await driver.findElements(By.tagName("button"));
    console.log("Buttons Found:", buttons.length);

    if (buttons.length > 0) {
      await buttons[0].click();
      console.log("TEST PASSED✅");
    } else {
      console.log("No Button Found ❌");
    }

  } catch (err) {
    console.log("Test Failed ❌");
    console.log(err);
  } finally {
  await driver.sleep(8000);
  await driver.quit();
}

})();
