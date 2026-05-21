import { expect, test } from "@playwright/test";

test.use({
  storageState: undefined,
});

test("Inicio de sesión Administrador", async ({ page }) => {
  //Ir a la pantalla de inicio de sesión
  await page.goto("/");
  await page.getByRole("button", { name: "¿Eres docente?" }).click();
  await expect(page).toHaveURL("/Login");

  //Ingresar claves de acceso
  await page.locator("#correo").fill("administrador@gmail.com");
  await page.locator("#password").fill("Administrador123!");

  //Acceder a la vista de administrador
  await page.getByRole("button", { name: "Iniciar sesión" }).click();
  await expect(page).toHaveURL("/admin/docentes");
});

test("Inicio de sesión Docente", async ({ page }) => {
  //Ir a la pantalla de inicio de sesión
  await page.goto("/");
  await page.getByRole("button", { name: "¿Eres docente?" }).click();
  await expect(page).toHaveURL("/Login");

  //Ingresar claves de acceso
  await page.locator("#correo").fill("josedavidbaranquiroz2@gmail.com");
  await page.locator("#password").fill("David123_");

  //Acceder a la vista de docente
  await page.getByRole("button", { name: "Iniciar sesión" }).click();
  await expect(page).toHaveURL("/Alumnos");
});

test("Inicio de sesión Alumno", async ({ page }) => {
  //Ir a la pantalla de inicio de sesión
  await page.goto("/");

  //Ingresar clave de acceso
  await page.locator("#id").fill("BA7CM71");

  //Acceder a la vista de alumno
  await page.getByRole("button", { name: "Comenzar" }).click();
  await expect(page).toHaveURL("/alumno/BA7CM71");
});

test("Datos incorrectos", async ({ page }) => {
  //Ir a la pantalla de inicio de sesión
  await page.goto("/");
  await page.getByRole("button", { name: "¿Eres docente?" }).click();
  await expect(page).toHaveURL("/Login");

  //Ingresar mal los datos
  await page.getByLabel("correo").fill("luis@ana.com");
  await page.locator("#password").fill("12345123");

  //Se muestra el mensaje de error
  await page.getByRole("button", { name: "Iniciar sesión" }).click();
  await expect(page.locator("#swal2-html-container")).toHaveText(
    "Credenciales incorrectas",
  );

  //Se cierra el mensaje de error
  await page.getByRole("button", { name: "entendido" }).click();
  await expect(page.locator(".swal2-popup")).not.toBeVisible();
});
