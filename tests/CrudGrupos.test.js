import { test, expect } from "@playwright/test";

test("Acceso a la lista de grupos", async ({ page }) => {
  await page.goto("http://localhost:5173/Grupos");
  await expect(page).toHaveURL("http://localhost:5173/Grupos");
});

test("Creacion de grupo", async ({ page }) => {
  await page.goto("http://localhost:5173/Grupos");

  await page.getByRole("button", { name: "+ Crear nuevo grupo" }).click();
  await page.locator("#nombre").fill("3A");
  await page.selectOption("#turno", "Mixto");
  await page.getByRole("button", { name: "Crear grupo" }).click();

  await expect(page).toHaveURL("http://localhost:5173/Grupos");
});


test("Editar grupo", async ({ page }) => {
  await page.goto("http://localhost:5173/Grupos");

  await page.getByRole("button", { name: "Editar" }).nth(3).click();
  await page.locator("#nombre").fill("3C");
  await page.selectOption("#turno", { index: 2 });
  await page.getByRole("button", { name: "Guardar grupo" }).click();

  await expect(page).toHaveURL("http://localhost:5173/Grupos");
});


test("Eliminar grupo", async ({ page }) => {
  await page.goto("http://localhost:5173/Grupos");

  await page.getByRole("button", { name: "Eliminar" }).nth(3).click();
  await expect(page).toHaveURL("http://localhost:5173/Grupos");
});
