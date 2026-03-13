const { Builder, By, until } = require("selenium-webdriver");
require("geckodriver");

(async function assignTaskTest() {

  let driver = await new Builder().forBrowser("firefox").build();

  try {

    await driver.get("http://localhost:3000/assignTask.html");

    await driver.wait(until.elementLocated(By.id("emp")), 5000);

    await driver.findElement(By.id("emp")).sendKeys("Rahul");
    await driver.findElement(By.id("task")).sendKeys("Complete Project");

    await driver.findElement(By.tagName("button")).click();

    await driver.sleep(2000);

    console.log("Assign Task Test Passed ✅");

  } catch (err) {
    console.log("Assign Task Test Failed ❌");
    console.log(err);
  } finally {
  await driver.sleep(8000);
  await driver.quit();
}
})();
