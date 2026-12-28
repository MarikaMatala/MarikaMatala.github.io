// CODE MAP / COMMENTING GUIDE
// File purpose: Automated tests for the Cultured Vault demo record count, structure, and uniqueness.
// Read from top to bottom: settings and helper functions come first, followed by tests or checks.

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { test } = require("node:test");

const root = path.resolve(__dirname, "..");
const demoPath = path.join(root, "The-Cultured-Vault-demo");
const appSource = fs.readFileSync(path.join(demoPath, "app.js"), "utf8");

// FUNCTION SECTION START: readBalancedArray.
function readBalancedArray(source, start) {
  let depth = 0;
  let inString = false;
  let escaped = false;

  for (let index = start; index < source.length; index += 1) {
    const character = source[index];

    if (inString) {
      if (escaped) escaped = false;
      else if (character === "\\") escaped = true;
      else if (character === '"') inString = false;
      continue;
    }

    if (character === '"') inString = true;
    else if (character === "[") depth += 1;
    else if (character === "]") {
      depth -= 1;
      if (depth === 0) return source.slice(start, index + 1);
    }
  }

  throw new Error("Could not find the end of the catalogue array.");
}

// FUNCTION SECTION START: readAdditionalWorks.
// FUNCTION SECTION END: readBalancedArray. The next section starts at the next definition or at the end of the file.
function readAdditionalWorks() {
  const marker = "const additionalWorks = ";
  const markerIndex = appSource.indexOf(marker);
  assert.notEqual(markerIndex, -1, "additionalWorks dataset should exist");
  const arrayStart = appSource.indexOf("[", markerIndex);
  return JSON.parse(readBalancedArray(appSource, arrayStart));
}

test("the demo contains 1,100 uniquely identified catalogue works", () => {
  const objectIds = [...appSource.matchAll(/(?:id:|"id":)"([^"]+)"/g)]
    .map((match) => match[1]);
  const additionalIds = readAdditionalWorks().map((entry) => entry[0]);
  const allIds = [...objectIds, ...additionalIds];

  assert.equal(objectIds.length, 1000, "the primary catalogue should contain 1,000 works");
  assert.equal(additionalIds.length, 100, "the additional catalogue should contain 100 works");
  assert.equal(allIds.length, 1100, "the complete catalogue should contain 1,100 works");
  assert.equal(new Set(allIds).size, allIds.length, "catalogue IDs must be unique");
});

test("the December release additions include dated availability and the attributed owner review", () => {
  const additionalWorks = readAdditionalWorks();

  assert.equal(additionalWorks.length, 100);
  assert.ok(additionalWorks.every((entry) => entry.length === 7));
  const marker = "const currentReleaseWorks = ";
  const markerIndex = appSource.indexOf(marker);
  assert.notEqual(markerIndex, -1, "December release dataset should exist");
  const arrayStart = appSource.indexOf("[", markerIndex);
  const currentWorks = JSON.parse(readBalancedArray(appSource, arrayStart));
  assert.equal(currentWorks.length, 100, "exactly 100 current additions should exist");
  assert.equal(new Set(currentWorks.map((work) => work.id)).size, 100, "new catalogue IDs must be unique");
  assert.ok(currentWorks.every((work) => work.availability && work.availabilityChecked === "2026-12-21"));
  const ownerReview = currentWorks.find((work) => work.id === "current-okyhuijarit");
  assert.equal(ownerReview.title, "Grifters");
  assert.equal(ownerReview.originalTitle, "Ökyhuijarit");
  assert.equal(ownerReview.ownerRating, 6.5);
  assert.match(ownerReview.ownerReview, /ending felt unsatisfying to me/i);
  assert.match(appSource, /Site creator’s review/);
  assert.match(appSource, /function renderCreatorReviewArchive/);
  assert.match(appSource, /creator-review-archive/);
  assert.match(appSource, /Test test · test numbers/);
  assert.match(appSource, /Placeholder test data, not a real rating/);
});

test("the visible catalogue count and English documentation agree with the dataset", () => {
  const html = fs.readFileSync(path.join(demoPath, "index.html"), "utf8");
  const readme = fs.readFileSync(path.join(demoPath, "README.md"), "utf8");

  assert.match(html, /id="total-count">1,100</);
  assert.match(html, /data-en="works in catalogue"/);
  assert.match(html, /data-tab-target="reviews">Reviews/);
  assert.doesNotMatch(html, /data-tab-target="creator-reviews"|data-tab-panel="creator-reviews"/);
  assert.match(html, /Reviews by the site creator/);
  const reviewsPanel = html.match(/<div class="tab-panel" id="panel-reviews"[\\s\\S]*?(?=<div class="tab-panel about-panel")/)?.[0] || "";
  assert.match(reviewsPanel, /id="creator-review-archive"/);
  assert.match(reviewsPanel, /id="personal-review-form"/);
  assert.match(html, /data-tab-target="contact">Contact/);
  assert.doesNotMatch(html, /Marika’s reviews|Marika’s review/);
  assert.doesNotMatch(appSource, /Marika’s rating|Marika’s review/);
  assert.match(readme, /catalogue of 1,100 works/);
  assert.doesNotMatch(readme, /550-entry sample catalogue|536 additions \(550 entries total\)/);
});

// FUNCTION SECTION END: readAdditionalWorks. The next section starts at the next definition or at the end of the file.