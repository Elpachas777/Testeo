import { expect, test as setup } from "@playwright/test";

async function login(page, correo, contra, authFile, pagina) {
  //Ir a la pantalla de inicio de sesión
  await page.goto("/");
  await page.getByRole("button", { name: "¿Eres docente?" }).click();
  await expect(page).toHaveURL("/Login");

  //Ingresar claves de acceso
  await page.locator("#correo").fill(correo);
  await page.locator("#password").fill(contra);

  //Acceder a la vista de administrador
  await page.getByRole("button", { name: "Iniciar sesión" }).click();
  await expect(page).toHaveURL(pagina);

  // Guarda cookies y localStorage
  await page.context().storageState({ path: authFile });
}

setup("admin", async ({ page }) => {
  await login(
    page,
    "administrador@gmail.com",
    "Administrador123!",
    "playwright/.auth/admin.json",
    "/admin/docentes",
  );
});

setup("docente", async ({ page }) => {
  await login(
    page,
    "josedavidbaranquiroz2@gmail.com",
    "David123_",
    "playwright/.auth/docente.json",
    "/Alumnos",
  );
});
