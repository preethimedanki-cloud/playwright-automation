const { test, expect, request } = require('@playwright/test');
const SIX_EVENTS_RESPONSE = {
  data: [
    { id: 1, title: 'Tech Summit 2025', category: 'Conference', eventDate: '2025-06-01T10:00:00.000Z', venue: 'HICC', city: 'Hyderabad', price: '999', totalSeats: 200, availableSeats: 150, imageUrl: null, isStatic: false },
    { id: 2, title: 'Rock Night Live', category: 'Concert', eventDate: '2025-06-05T18:00:00.000Z', venue: 'Palace Grounds', city: 'Bangalore', price: '1500', totalSeats: 500, availableSeats: 300, imageUrl: null, isStatic: false },
    { id: 3, title: 'IPL Finals', category: 'Sports', eventDate: '2025-06-10T19:30:00.000Z', venue: 'Chinnaswamy', city: 'Bangalore', price: '2000', totalSeats: 800, availableSeats: 50, imageUrl: null, isStatic: false },
    { id: 4, title: 'UX Design Workshop', category: 'Workshop', eventDate: '2025-06-15T09:00:00.000Z', venue: 'WeWork', city: 'Mumbai', price: '500', totalSeats: 50, availableSeats: 20, imageUrl: null, isStatic: false },
    { id: 5, title: 'Lollapalooza India', category: 'Festival', eventDate: '2025-06-20T12:00:00.000Z', venue: 'Mahalaxmi Racecourse', city: 'Mumbai', price: '3000', totalSeats: 5000, availableSeats: 2000, imageUrl: null, isStatic: false },
    { id: 6, title: 'AI & ML Expo', category: 'Conference', eventDate: '2025-06-25T10:00:00.000Z', venue: 'Bangalore International Exhibition Centre', city: 'Bangalore', price: '750', totalSeats: 300, availableSeats: 180, imageUrl: null, isStatic: false },
  ], pagination: { page: 1, totalPages: 1, total: 6, limit: 12 },
};

const FOUR_EVENTS_RESPONSE = {
  data: [
    { id: 1, title: 'Tech Summit 2025', category: 'Conference', eventDate: '2025-06-01T10:00:00.000Z', venue: 'HICC', city: 'Hyderabad', price: '999', totalSeats: 200, availableSeats: 150, imageUrl: null, isStatic: false },
    { id: 2, title: 'Rock Night Live', category: 'Concert', eventDate: '2025-06-05T18:00:00.000Z', venue: 'Palace Grounds', city: 'Bangalore', price: '1500', totalSeats: 500, availableSeats: 300, imageUrl: null, isStatic: false },
    { id: 3, title: 'IPL Finals', category: 'Sports', eventDate: '2025-06-10T19:30:00.000Z', venue: 'Chinnaswamy', city: 'Bangalore', price: '2000', totalSeats: 800, availableSeats: 50, imageUrl: null, isStatic: false },
    { id: 4, title: 'UX Design Workshop', category: 'Workshop', eventDate: '2025-06-15T09:00:00.000Z', venue: 'WeWork', city: 'Mumbai', price: '500', totalSeats: 50, availableSeats: 20, imageUrl: null, isStatic: false },
  ], pagination: { page: 1, totalPages: 1, total: 4, limit: 12 },
};


test.beforeEach(async ({ page }) => {
  await page.goto("https://eventhub.rahulshettyacademy.com");
  await page.getByPlaceholder("you@email.com").fill("preethi.medanki@gmail.com");
  await page.locator("#password").fill("Preethi21#");
  await page.locator("#login-btn").click();

});


test('Banner IS visible when 6 events are returned', async ({ page }) => {

  await page.route("https://api.eventhub.rahulshettyacademy.com/api/events*", async route => {
    const response = await page.request.fetch(route.request());
    let body = JSON.stringify(SIX_EVENTS_RESPONSE);
    await route.fulfill(
      {
        response,
        body,
      });

   });

  await page.locator("#nav-events").click();
  await page.waitForResponse("**/api/events**");
  //await page.pause();
  await page.locator("[data-testid='event-card']").nth(1).waitFor();
  console.log(await page.locator("[data-testid='event-card']").allTextContents());
  expect(await page.locator("[data-testid='event-card']").nth(0).isVisible).toBeTruthy();
  const cardcount = await page.locator("[data-testid='event-card']").count();
  console.log(cardcount);
  expect(cardcount).toEqual(6);
  expect(await page.getByText("sandbox holds up to").isVisible).toBeTruthy();
  const text = await page.getByText("sandbox holds up to").textContent();
  console.log(text);
  expect(text).toContain('9 bookings');

});

test('Banner is NOT visible when 4 events are returned', async ({ page }) => {

  await page.route("https://api.eventhub.rahulshettyacademy.com/api/events*", async route => {
    const response = await page.request.fetch(route.request());
    let body = JSON.stringify(FOUR_EVENTS_RESPONSE);
    await route.fulfill(
      {
        response,
        body,
      });

   });

  await page.locator("#nav-events").click();
  await page.waitForResponse("**/api/events**");
  //await page.pause();
  await page.locator("[data-testid='event-card']").nth(1).waitFor();
  //console.log(await page.locator("[data-testid='event-card']").allTextContents());
  await expect(page.locator("[data-testid='event-card']").nth(0)).toBeVisible();
  const cardcount1 = await page.locator("[data-testid='event-card']").count();
  console.log(cardcount1);
  expect(cardcount1).toEqual(4);
  await expect(page.getByText("sandbox holds up to")).toBeHidden();

});


