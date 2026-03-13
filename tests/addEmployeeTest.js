const { Builder, By, until } = require("selenium-webdriver");
require("geckodriver");

(async function addEmployeeTest() {

  let driver = await new Builder().forBrowser("firefox").build();

  try {

    await driver.get("http://localhost:3000/addEmployee.html");

    await driver.findElement(By.id("name")).sendKeys("Rahul");
    await driver.findElement(By.id("department")).sendKeys("IT");
    await driver.findElement(By.id("salary")).sendKeys("30000");

    await driver.findElement(By.tagName("button")).click();

    await driver.sleep(2000);

    console.log("Add Employee Test Passed ✅");

  } catch (err) {
    console.log("Add Employee Test Failed ❌");
    console.log(err);
  } 
})();
