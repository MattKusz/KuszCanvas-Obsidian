/**
 * KuszCanvas: the common host adapter exposes the blackboard render flag as
 * a live read of plugin settings. Protocol 4 dropped protocol 3's accent
 * colour; protocol 5 drops the Markdown-text flag (Markdown always renders,
 * and bold/italic/underline are stored as ranges, not Markdown).
 */
import assert from "node:assert/strict";
import test from "node:test";
import { createObsidianCommonHostAdapter } from "../../src/core/managers/obsidianCommonHostAdapter.ts";

const fakePlugin = (settings) => ({
  settings,
  app: { getAccentColor: () => "#8a5cf5" },
  excalidrawConfig: null,
  getObsidianDevice: () => null,
  getPreferredUIMode: () => "tray",
  getHighlightColor: () => "#0076ff",
});

test("adapter passes the engine protocol through unchanged", () => {
  const adapter = createObsidianCommonHostAdapter(
    fakePlugin({ blackboardDarkMode: true }),
    5,
  );
  assert.equal(adapter.protocolVersion, 5);
});

test("the blackboard flag is read live from the current settings object", () => {
  const plugin = fakePlugin({ blackboardDarkMode: false });
  const adapter = createObsidianCommonHostAdapter(plugin, 5);

  assert.equal(adapter.isBlackboardModeEnabled(), false);
  plugin.settings.blackboardDarkMode = true;
  assert.equal(adapter.isBlackboardModeEnabled(), true);

  // settings reloads replace the whole object; the adapter must follow
  plugin.settings = { blackboardDarkMode: false };
  assert.equal(adapter.isBlackboardModeEnabled(), false);
});

test("the blackboard flag is a strict boolean even for malformed settings", () => {
  const adapter = createObsidianCommonHostAdapter(
    fakePlugin({ blackboardDarkMode: "yes" }),
    5,
  );
  assert.equal(adapter.isBlackboardModeEnabled(), false);
});

test("adapter no longer exposes an accent colour (protocol 4)", () => {
  const adapter = createObsidianCommonHostAdapter(fakePlugin({}), 5);
  assert.equal("getAccentColor" in adapter, false);
});

test("adapter no longer exposes a Markdown-text flag (protocol 5)", () => {
  const adapter = createObsidianCommonHostAdapter(
    fakePlugin({ renderMarkdownInText: true }),
    5,
  );
  assert.equal("isMarkdownTextRenderingEnabled" in adapter, false);
});
