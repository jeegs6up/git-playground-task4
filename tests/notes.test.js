const test = require("node:test");
const assert = require("node:assert");

const fs = require("fs");
const os = require("os");
const path = require("path");
const { spawnSync } = require("node:child_process");

// Must be set before the store is loaded so tests never touch real notes.
const NOTES_FILE = path.join(fs.mkdtempSync(path.join(os.tmpdir(), "notes-")), "notes.json");
process.env.NOTES_FILE = NOTES_FILE;
const store = require("../lib/store");
const { matches } = store;

function reset(notes) {
  fs.writeFileSync(NOTES_FILE, JSON.stringify({ nextId: notes.length + 1, notes }));
}

function cli(...args) {
  const run = spawnSync("node", [path.join(__dirname, "..", "notes.js"), ...args], {
    env: { ...process.env, NOTES_FILE },
    encoding: "utf8",
  });
  return run.stdout.trim();
}

const notes = [
  { id: 1, text: "buy milk" },
  { id: 2, text: "call the bank" },
  { id: 3, text: "milk the almonds" },
];

test("search finds every note that contains the term", () => {
  const result = matches(notes, "milk");
  assert.strictEqual(result.length, 2);
});

test("search finds a single containing note", () => {
  const result = matches(notes, "bank");
  assert.strictEqual(result.length, 1);
  assert.strictEqual(result[0].id, 2);
});

test("search returns nothing when no note contains the term", () => {
  const result = matches(notes, "xyz");
  assert.strictEqual(result.length, 0);
});

test("edit returns false for a missing id and true when it updates", () => {
  reset([{ id: 1, text: "a" }]);
  assert.strictEqual(store.edit(99, "x"), false);
  assert.strictEqual(store.edit(1, "b"), true);
  assert.strictEqual(store.all()[0].text, "b");
});

test("cli edit reports updated, missing, bad id, and empty text", () => {
  reset([{ id: 1, text: "a" }]);
  assert.strictEqual(cli("edit", "1", "new"), "Updated note #1");
  assert.strictEqual(cli("edit", "99", "new"), "No note #99 found");
  assert.strictEqual(cli("edit", "abc", "new"), "Note id must be a positive number.");
  assert.strictEqual(cli("edit", "1"), "Usage: notes edit <id> <new text>");
  assert.strictEqual(store.all()[0].text, "new");
});

test("cli delete rejects a non-numeric id", () => {
  reset([{ id: 1, text: "a" }]);
  assert.strictEqual(cli("delete", "abc"), "Usage: notes delete <id>");
  assert.strictEqual(store.all().length, 1);
});
