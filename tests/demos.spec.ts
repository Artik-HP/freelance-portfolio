import { test, expect } from "@playwright/test";

test("калькулятор: известный результат и границы ввода", async ({ page }) => {
  await page.goto("/demos/cleaning");
  await page.getByLabel("Площадь, м²").fill("80");
  await page.getByLabel("Тип уборки").selectOption("70");
  await page.getByLabel("Мытьё окон — 600 ₴").check();
  await page.getByLabel("Чистка духовки — 350 ₴").check();
  await expect(page.locator(".estimate strong")).toHaveText(/6\s550 ₴/);
  await expect(page.locator(".estimate")).toContainText(
    "80 м² × 70 ₴ + окна 600 ₴ + духовка 350 ₴",
  );
  for (const bad of ["", "-1", "1001"]) {
    await page.getByLabel("Площадь, м²").fill(bad);
    await expect(page.locator("#area-error")).toBeVisible();
    await expect(page.locator(".estimate strong")).toHaveText("—");
  }
  await page.getByLabel("Площадь, м²").fill("10");
  await expect(page.locator("#area-error")).toHaveCount(0);
});

test("каталог: совместные фильтры, сортировка, пустой результат и сброс", async ({
  page,
}) => {
  await page.goto("/demos/furniture");
  await expect(page.locator(".product-card")).toHaveCount(12);
  await page.getByLabel("Поиск", { exact: true }).fill("Стол");
  await page
    .getByRole("combobox", { name: "Категория", exact: true })
    .selectOption("Столы");
  await page.getByLabel("Цена до, ₴").fill("5000");
  await page.getByLabel("Сортировка").selectOption("down");
  await expect(page.locator(".product-card h2")).toHaveText([
    "Стол Круг",
    "Стол Мини",
  ]);
  await page.getByLabel("Поиск", { exact: true }).fill("несуществующий");
  await expect(
    page.getByRole("heading", { name: "Ничего не найдено" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Сбросить фильтры" }).click();
  await expect(page.locator(".product-card")).toHaveCount(12);
});

test("избранное сохраняется после перезагрузки", async ({ page }) => {
  await page.goto("/demos/furniture");
  await page
    .getByRole("button", { name: "В избранное: Стол Мини", exact: true })
    .click();
  await page.reload();
  await expect(
    page.getByRole("button", { name: "Убрать из избранного: Стол Мини" }),
  ).toHaveAttribute("aria-pressed", "true");
  await page.getByRole("checkbox", { name: /Избранное/ }).check();
  await expect(page.locator(".product-card h2")).toHaveText(["Стол Мини"]);
});

test("заявка: создание, редактирование всех полей, сохранение и поиск", async ({
  page,
}) => {
  await page.goto("/demos/requests");
  await page.getByLabel("Имя клиента").fill("Тестовый клиент");
  await page.getByLabel("Услуга", { exact: true }).fill("Тестовый лендинг");
  await page.getByLabel("Сумма, ₴").fill("1234");
  await page.getByLabel("Дата", { exact: true }).fill("2026-09-23");
  await page.getByRole("button", { name: "Добавить заявку" }).click();
  const row = page
    .locator(".request-row")
    .filter({ hasText: "Тестовый клиент" });
  await expect(row).toContainText("2026-09-23");
  await row.getByRole("button", { name: "Изменить" }).click();
  await page.getByLabel("Услуга", { exact: true }).fill("Обновлённый каталог");
  await page.getByLabel("Сумма, ₴").fill("2500");
  await page.getByLabel("Дата", { exact: true }).fill("2026-10-01");
  await page
    .getByRole("combobox", { name: "Статус", exact: true })
    .selectOption("Завершена");
  await page.getByRole("button", { name: "Сохранить", exact: true }).click();
  await page.reload();
  await expect(row).toContainText("Обновлённый каталог");
  await expect(row).toContainText("2026-10-01");
  await expect(row).toContainText("Завершена");
  await page.getByLabel("Поиск", { exact: true }).fill("Тестовый");
  await page.getByLabel("Статус заявки").selectOption("Завершена");
  await expect(page.locator(".request-row")).toHaveCount(1);
  await expect(page.locator(".stats strong").first()).toHaveText("4");
  await expect(page.locator(".stats strong").last()).toHaveText(/28\s000 ₴/);
});

test("удаление и сброс требуют подтверждения", async ({ page }) => {
  await page.goto("/demos/requests");
  await page
    .locator(".request-row")
    .first()
    .getByRole("button", { name: "Удалить" })
    .click();
  await page.getByRole("button", { name: "Отменить", exact: true }).click();
  await expect(page.locator(".request-row")).toHaveCount(3);
  await page
    .locator(".request-row")
    .first()
    .getByRole("button", { name: "Удалить" })
    .click();
  await page.getByRole("button", { name: "Подтвердить", exact: true }).click();
  await page.reload();
  await expect(page.locator(".request-row")).toHaveCount(2);
  await page.getByRole("button", { name: "Сбросить демоданные" }).click();
  await page.getByRole("button", { name: "Отменить", exact: true }).click();
  await expect(page.locator(".request-row")).toHaveCount(2);
  await page.getByRole("button", { name: "Сбросить демоданные" }).click();
  await page.getByRole("button", { name: "Подтвердить", exact: true }).click();
  await expect(page.locator(".request-row")).toHaveCount(3);
});

for (const payload of ["{broken", JSON.stringify({ wrong: true })]) {
  test("повреждённое хранилище: " + payload, async ({ page }) => {
    await page.addInitScript((value) => {
      localStorage.setItem("portfolio-favorites-v1", value);
      localStorage.setItem("portfolio-requests-v1", value);
    }, payload);
    await page.goto("/demos/furniture");
    await expect(page.getByText(/Сохранённые данные повреждены/)).toBeVisible();
    await expect(page.locator(".product-card")).toHaveCount(12);
    await page.goto("/demos/requests");
    await expect(page.getByText(/Сохранённые данные повреждены/)).toBeVisible();
    await expect(page.locator(".request-row")).toHaveCount(3);
  });
}

test("запрещённое хранилище: честная ошибка вместо фиктивного сохранения", async ({
  page,
}) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, "localStorage", {
      get() {
        throw new DOMException("Blocked", "SecurityError");
      },
    });
  });
  await page.goto("/demos/furniture");
  await expect(page.getByText(/Хранилище браузера недоступно/)).toBeVisible();
  await page
    .getByRole("button", { name: "В избранное: Стол Мини", exact: true })
    .click();
  await expect(page.getByRole("status")).toContainText("Не удалось сохранить");
  await page.goto("/demos/requests");
  await expect(page.locator(".request-row")).toHaveCount(3);
  await page.getByLabel("Имя клиента").fill("Тест");
  await page.getByLabel("Услуга", { exact: true }).fill("Тест");
  await page.getByLabel("Сумма, ₴").fill("100");
  await page.getByLabel("Дата", { exact: true }).fill("2026-09-23");
  await page.getByRole("button", { name: "Добавить заявку" }).click();
  await expect(page.getByRole("status")).toContainText(
    "Изменения не сохранены",
  );
  await expect(page.locator(".request-row")).toHaveCount(3);
});
