import { test, expect } from '@playwright/test';

// [PREPARACIÓN] Timeout global elevado por la lentitud del sitio UCB
test.setTimeout(90_000);

test.describe('Flujo de Admisión UCB - Ingeniería de Sistemas', () => {
  test('TC-001: Navegación completa desde homepage hasta detalles de carrera e inscripciones', async ({ page }) => {

    await test.step('1. Abrir homepage UCB Sede La Paz', async () => {
      // [PREPARACIÓN] Navegar a la sede La Paz (punto de entrada real del aspirante)
      await page.goto('https://lpz.ucb.edu.bo/', {
        waitUntil: 'domcontentloaded',
        timeout: 60_000,
      });
      // [ASSERT] La página cargada corresponde a la sede La Paz
      await expect(page).toHaveTitle(/Universidad Católica Boliviana.*La Paz/i, {
        timeout: 15_000,
      });
    });

    await test.step('2. Verificar que el menú de Inscripciones está presente', async () => {
      // [LÓGICA] Localizar el enlace en el DOM (puede estar oculto en menú hamburguesa)
      const inscripcionesLink = page.locator('a[href="https://lpz.ucb.edu.bo/inscripciones/"]').first();
      // [ASSERT] El enlace existe en el DOM aunque no sea visible
      await expect(inscripcionesLink).toBeAttached({ timeout: 15_000 });
    });

    await test.step('3. Acceder a sección Inscripciones', async () => {
      // [PREPARACIÓN] goto directo en lugar de click para evitar menús colapsados
      await page.goto('https://lpz.ucb.edu.bo/inscripciones/', {
        waitUntil: 'domcontentloaded',
        timeout: 60_000,
      });
      // [ASSERT] La URL y el encabezado de la sección son correctos
      await expect(page).toHaveURL(/lpz\.ucb\.edu\.bo\/inscripciones/, { timeout: 10_000 });
      await expect(page.locator('h1, h2').first()).toBeVisible({ timeout: 10_000 });
    });

    await test.step('4. Navegar a carrera Ingeniería de Sistemas', async () => {
      // [PREPARACIÓN] Navegar directamente a la página de la carrera
      await page.goto('https://lpz.ucb.edu.bo/pregrado/ingenieria-de-sistemas/', {
        waitUntil: 'domcontentloaded',
        timeout: 60_000,
      });
      // [ASSERT] URL y título de la carrera son correctos
      await expect(page).toHaveURL(/ingenieria-de-sistemas/, { timeout: 10_000 });
      await expect(
        page.locator('h1, h2').filter({ hasText: /Ingeniería de Sistemas/i }).first()
      ).toBeVisible({ timeout: 15_000 });
    });

    await test.step('5. Validar contenido clave de la carrera', async () => {
      // [ASSERT] Duración de la carrera visible en la página
      await expect(page.getByText('9 semestres', { exact: false }))
        .toBeVisible({ timeout: 10_000 });
      // [ASSERT] La carrera muestra su acreditación
      await expect(page.getByText(/Acreditada/i).first())
        .toBeVisible({ timeout: 10_000 });
      // [LÓGICA] Construir localizador del enlace a la malla curricular
      const mallaLink = page
        .locator('a[href$=".pdf"]')
        .filter({ hasText: /Malla Curricular/i })
        .first();
      // [ASSERT] El enlace a la malla curricular está visible
      await expect(mallaLink).toBeVisible({ timeout: 10_000 });
    });

    await test.step('6. Validar página de inscripciones nuevos y sistema de pagos', async () => {
      // [PREPARACIÓN] Navegar a la guía de inscripciones para estudiantes nuevos
      await page.goto('https://lpz.ucb.edu.bo/inscripciones-estudiantes-nuevos/', {
        waitUntil: 'domcontentloaded',
        timeout: 60_000,
      });
      // [ASSERT] La página contiene información de la Prueba de Aptitud Académica
      await expect(page.getByText(/Prueba de Aptitud Académica/i).first())
        .toBeVisible({ timeout: 15_000 });
      // [ASSERT] El enlace al sistema de pagos está presente en el menú
      await expect(page.locator('a[href*="cajap.ucb.edu.bo"]').first())
        .toBeVisible({ timeout: 10_000 });
    });

    console.log('TC-001 completado exitosamente');
  });
});