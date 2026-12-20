import assert from "node:assert/strict";

const base = new URL(
  process.argv[2] ?? "https://tech-conference-site-smoky.vercel.app",
);
const request = async (path) => {
  const response = await fetch(new URL(path, base), {
    signal: AbortSignal.timeout(15000),
  });
  assert.equal(
    response.status,
    200,
    path + " returned HTTP " + response.status,
  );
  return response;
};

const home = await (await request("/")).text();
const entry = home.match(/<script[^>]+src="([^"]+\.js)"/)?.[1];
assert.ok(entry, "Missing application script");
assert.match((await request(entry)).headers.get("content-type"), /javascript/);

for (const path of ["/schedule", "/schedule?day=2&track=tr_1", "/speakers"]) {
  const html = await (await request(path)).text();
  assert.ok(
    html.includes(entry) && html.includes('id="root"'),
    path + " did not load the application shell",
  );
  console.log("OK", path);
}
const data = await (await request("/data.json")).json();
assert.ok(data.speakers.length && data.talks.length, "Missing conference data");
console.log("OK /data.json");
