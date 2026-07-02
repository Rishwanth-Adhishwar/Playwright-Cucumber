import { CustomWorld } from "../../hooks/world";
import { Given, When, Then } from "@cucumber/cucumber";
import { expect } from "@playwright/test";

Given("the user is on the automation exercise home page", async function (this: CustomWorld) {
    await this.page.goto("https://automationexercise.com/", { waitUntil: "domcontentloaded", timeout: 60000 });
});

Given("user clicks on the Signup or Login link", async function (this: CustomWorld) {
    await this.page.locator("a[href='/login']").click();
});

When("user enters the email as {string}", async function (this: CustomWorld, email) {
    await this.page.locator("input[data-qa='login-email']").fill(email);
});

When("user enters the password as {string}", async function (this: CustomWorld, password) {
    await this.page.locator("input[data-qa='login-password']").fill(password);
});

When("user clicks on the login button", async function (this: CustomWorld) {
    await this.page.locator("button[data-qa='login-button']").click();
});

Then("user should be logged in successfully", async function (this: CustomWorld) {
    await expect(this.page.locator("a:has-text('Logged in as')")).toBeVisible();
});

Then("user should see an invalid login error", async function (this: CustomWorld) {
    await expect(this.page.locator(".login-form p")).toHaveText("Your email or password is incorrect!");
});