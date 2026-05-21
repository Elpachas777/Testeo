import { test } from "@playwright/test";

test.use({
  storageState: "playwright/.auth/docente.json",
});

async function paginaGrupos(page) {
  await page.goto("/Grupos");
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

/*test("Acceso a la lista de grupos", async ({ page }) => {
  await paginaGrupos(page);
});

test("Creacion de grupo", async ({ page }) => {
  await paginaGrupos(page);
  await page.getByRole("button", { name: "+ Crear nuevo grupo" }).click();
  await page.getByPlaceholder("Ejemplo: 5CV3").fill("3A");
  await page.locator('select[name="turno"]').selectOption({ index: 3 });
  await page.getByRole("button", { name: "Guardar" }).click();
  await cerrarAlerta(page);
});
*/

/*test("Editar grupo", async ({ page }) => {
  await paginaGrupos(page);

  await page.getByRole("button", { name: "Editar" }).click();
  await page.getByPlaceholder("3A").fill("3C");
  await page.locator('select[name="turno"]').selectOption({ index: 2 });
  await page.getByRole("button", { name: "Guardar grupo" }).click();

  await cerrarAlerta(page);
});
*/

test("Eliminar grupo", async ({ page }) => {
  await paginaGrupos(page);

  await page.getByRole("button", { name: "Eliminar" }).click();
  await page.getByPlaceholder("Contraseña").fill("David123_");

  await page.getByRole("button", { name: "Eliminar" }).click();
});
