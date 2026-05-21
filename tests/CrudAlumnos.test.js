import { test } from "@playwright/test";

test.use({
  storageState: "playwright/.auth/docente.json",
});

async function paginaDocentes(page) {
  await page.goto("/Alumnos");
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

/*test("Acceso a la lista de alumnos", async ({ page }) => {
  await paginaDocentes(page);
});

test("Creacion de alumnos", async ({ page }) => {
  await paginaDocentes(page);

  await page.getByRole("button", { name: "+ Crear nuevo alumno" }).click();

  await page.getByPlaceholder("Nombre del alumno").fill("Luis");
  await page.getByPlaceholder("Apellidos del alumno").fill("Baran");

  await page.getByRole("button", { name: "Guardar" }).click();

  await cerrarAlerta(page);
});*/

/*test("Editar alumno", async ({ page }) => {
  await paginaDocentes(page);

  await page.getByRole("button", { name: "Editar" }).click();

  await page.locator('[name="nombres"]').fill("Luis Angel");
  await page.locator('[name="apellidos"]').fill("Baran Quiroz");

  await page.getByRole("button", { name: "Guardar" }).click();

  await cerrarAlerta(page);
});
*/
/*test("Eliminar alumno", async ({ page }) => {
  await paginaDocentes(page);

  await page.getByRole("button", { name: "Eliminar" }).click();

  await page.getByPlaceholder("Contraseña").fill("David123_");

  await page.getByRole("button", { name: "Eliminar" }).click();
});*/
