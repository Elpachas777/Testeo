import { test, expect } from "@playwright/test";

test("Acceso a la lista de alumnos", async ({ page }) => {
  await page.goto("http://localhost:5173/Alumnos");
  await expect(page).toHaveURL("http://localhost:5173/Alumnos");
});

test("Creacion de alumnos", async ({ page }) => {
  await page.goto("http://localhost:5173/Alumnos");

  await page.getByRole("button", { name: "crear" }).click();
  await page.locator("#nombre").fill("Angelina");
  await page.getByLabel("apellidos").fill("Quiroz");
  await page.getByRole("button", { name: "Crear alumno" }).click();

  await expect(page).toHaveURL("http://localhost:5173/Alumnos");
});
test("Editar alumno", async ({ page }) => {
  await page.goto("http://localhost:5173/Alumnos");

  await page.getByRole("button", { name: "Editar" }).nth(1).click();
  await page.locator("#nombre").fill("Odi");
  await page.getByLabel("apellidos").fill("Quiroz");
  await page.getByRole("button", { name: "Guardar alumno" }).click();

  await expect(page).toHaveURL("http://localhost:5173/Alumnos");
});
 

test("Eliminar alumno", async ({ page }) => {
  await page.goto("http://localhost:5173/Alumnos");

  await page.getByRole("button", { name: "Eliminar" }).nth(1).click();
  await expect(page).toHaveURL("http://localhost:5173/Alumnos");
});
