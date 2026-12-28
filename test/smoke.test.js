const assert = require("node:assert/strict");
const { spawnSync } = require("node:child_process");
const path = require("node:path");
const { test } = require("node:test");
const { listingSchema, reviewSchema } = require("../utils/schema");
const getCoordinates = require("../utils/geocode");

test("listing validation accepts a complete listing and rejects negative pricing", () => {
  const listing = { title: "Room", description: "Quiet room", price: 1000, location: "Dehradun", country: "India" };
  assert.equal(listingSchema.validate({ listing }).error, undefined);
  assert.ok(listingSchema.validate({ listing: { ...listing, price: -1 } }).error);
});

test("review validation accepts valid input and rejects an invalid rating", () => {
  assert.equal(reviewSchema.validate({ rating: 5, comment: "Nice room" }).error, undefined);
  assert.ok(reviewSchema.validate({ rating: 6, comment: "" }).error);
});

test("geocoding refuses a missing key before a network request and parses a synthetic response", async () => {
  const oldKey = process.env.GEOAPIFY_KEY;
  const oldFetch = global.fetch;
  try {
    delete process.env.GEOAPIFY_KEY;
    global.fetch = async () => { throw new Error("Unexpected network request"); };
    await assert.rejects(getCoordinates("Dehradun"), /GEOAPIFY_KEY is not configured/);
    process.env.GEOAPIFY_KEY = "synthetic-test-only";
    global.fetch = async (url) => {
      const request = new URL(url);
      assert.equal(request.hostname, "api.geoapify.com");
      assert.equal(request.searchParams.get("text"), "Dehradun");
      assert.equal(request.searchParams.get("apiKey"), "synthetic-test-only");
      return { ok: true, json: async () => ({ features: [{ geometry: { coordinates: [78, 30] } }] }) };
    };
    assert.deepEqual(await getCoordinates("Dehradun"), { lng: 78, lat: 30 });
  } finally {
    global.fetch = oldFetch;
    if (oldKey === undefined) delete process.env.GEOAPIFY_KEY;
    else process.env.GEOAPIFY_KEY = oldKey;
  }
});

test("app entry point rejects missing configuration with a clear error", () => {
  const result = spawnSync(process.execPath, [path.resolve(__dirname, "../app.js")], {
    env: { NODE_ENV: "production" }, encoding: "utf8", timeout: 5000,
  });
  assert.equal(result.error, undefined);
  assert.equal(result.status, 1);
  assert.match(result.stderr, /Missing required environment variables: ATLAS_URL, SECRET/);
});
