import { test } from "@playwright/test";

test.use({
  storageState: "playwright/.auth/admin.json",
});

async function paginaDocentes(page) {
  await page.goto("/admin/docentes");
}

async function cerrarAlerta(page) {
  const modal = page.getByRole("dialog");

  if (await modal.isVisible().catch(() => false)) {
    const botonEntendido = modal.getByRole("button", {
      name: /entendido|ok|aceptar/i,
    });

    if (await botonEntendido.isVisible().catch(() => false)) {
      await botonEntendido.click();
    }
  }
}

/*test("Acceso a la lista de docentes", async ({ page }) => {
  await paginaDocentes(page);
});

test("Creacion de docente", async ({ page }) => {
  await paginaDocentes(page);

  await page.getByRole("button", { name: "+ Crear nuevo docente" }).click();

  await page.getByPlaceholder("Nombre completo").fill("Angelina");
  await page.getByPlaceholder("Apellidos completos").fill("Quiroz");
  await page.locator('select[name="escuela"]').selectOption({ index: 1 });

  await page.getByPlaceholder("nombre@ipn.mx").fill("xkokuzx2@gmail.com");
  await page.getByPlaceholder("••••••••").fill("Prueba123_");

  await page.getByRole("button", { name: "Guardar" }).click();

  await cerrarAlerta(page);
});
*/

/*test("Editar docente", async ({ page }) => {
  await paginaDocentes(page);

  await page.getByRole("button", { name: "Editar" }).nth(1).click();

  await page.locator('[name="nombre"]').fill("Catalina");
  await page.locator('[name="apellidos"]').fill("Cruz");

  await page.getByRole("button", { name: "Guardar" }).click();

  await cerrarAlerta(page);
});
*/

/*test("Eliminar docente", async ({ page }) => {
  await paginaDocentes(page);

  await page.getByRole("button", { name: "Ver" }).nth(1).click();
  await page.getByRole("button", { name: "Eliminar permanentemente" }).click();

  await page
    .getByPlaceholder("Contraseña del administrador")
    .fill("Administrador123!");

  await page.getByRole("button", { name: "Eliminar" }).click();
});*/
