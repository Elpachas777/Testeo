import { test, expect } from "@playwright/test";

test("Envio de correo", async ({ page }) => {
  await page.goto("http://localhost:5173/Recuperar");

  await page.getByLabel("correo").fill("ana@ana.com");
  await page.getByRole("button", { name: "Enviar enlace" }).click();

  await expect(page.locator(".mensaje")).toHaveText(
    "Sigue las instrucciones que se enviaron a tu correo"
  );
});

test("Envio de correo", async ({ page }) => {
  await page.goto(
    "http://localhost:5173/RecuperarContrase%C3%B1a?token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MjUsImNvcnJlbyI6ImFuYUBhbmEuY29tIiwidGlwbyI6InJlY3VwZXJhY2nDs24iLCJpYXQiOjE3NjQwMTU1ODEsImV4cCI6MTc2NDAxNjQ4MX0.EPKyO3ay3aRuh4IoPFYNyCEc4I_-m3M6pQ-ARhHt7d8"
  );

  await page.locator("#password").fill("123456");
  await page.getByLabel("confirmar").fill("123456");
  await page.getByRole("button", { name: "Guardar nueva contraseña" }).click();
});
