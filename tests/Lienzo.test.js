import { expect, test } from "@playwright/test";

test("Trazado de lienzo", async ({ page }) => {
  //Ir a la pantalla de inicio de sesión
  await page.goto("/");

  //Ingresar clave de acceso
  await page.locator("#id").fill("BA7CM71");

  //Acceder a la vista de alumno
  await page.getByRole("button", { name: "Comenzar" }).click();
  await expect(page).toHaveURL("/alumno/BA7CM71");

  //Acceso al ejercicio
  await page.locator(".ea-card-badge").click();
  const canvas = page.locator(".upper-canvas").nth(1);
  const cuadro = await canvas.boundingBox();

  //Se posiciona el ratón
  await page.mouse.move(cuadro.x + 20, cuadro.y + 20);
  await page.mouse.down();

  //Se hace el trazado
  await page.mouse.move(cuadro.x + 80, cuadro.y + 60);
  await page.mouse.move(cuadro.x + 140, cuadro.y + 100);
  await page.mouse.move(cuadro.x + 200, cuadro.y + 140);
  await page.mouse.up();

  //Se toma captura de pantalla del trazado
  await expect(canvas).toHaveScreenshot("canvas.png");

  //Se limpia el lienzo y se toma captura
  await page.getByRole("button", { name: "limpiar" }).nth(1).click();
  await expect(canvas).toHaveScreenshot("canvas_limpio.png");
});
