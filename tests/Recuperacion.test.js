import { expect, test } from "@playwright/test";

test("Envio de correo", async ({ page }) => {
  await page.goto("/Recuperar");

  await page.getByLabel("correo").fill("josedavidbaranquiroz2@gmail.com");
  await page.getByRole("button", { name: "Enviar enlace" }).click();

  await expect(page.locator(".mensaje.mensaje-info")).toBeVisible();
});

test("Cambio de contraseña", async ({ page }) => {
  await page.goto(
    "http://localhost:5173/RecuperarContraseña?token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MSwiY29ycmVvIjoiam9zZWRhdmlkYmFyYW5xdWlyb3oyQGdtYWlsLmNvbSIsInRpcG8iOiJyZWN1cGVyYWNpw7NuIiwiaWF0IjoxNzc5Mzc5MzcwLCJleHAiOjE3NzkzODAyNzB9.MUoXW4gMXUvFwARpRM0v3q2EJpxWQG0qyUlFZIvtKOY",
  );

  await page.locator("#password").fill("David123_");
  await page.getByLabel("confirmar").fill("David123_");
  await page.getByRole("button", { name: "Guardar nueva contraseña" }).click();
});
