/**
 * KuszCanvas: the main-menu switch for blackboard mode writes the plugin
 * setting, redraws every open drawing and saves, the same as the settings
 * page. Markdown text always renders, so it has no switch.
 */
import assert from "node:assert/strict";
import test from "node:test";
import {
  RENDER_FLAG_SETTINGS,
  setRenderFlagSetting,
} from "../../src/core/managers/renderFlagToggles.ts";

const fakePlugin = () => {
  const calls = [];
  return {
    calls,
    settings: { blackboardDarkMode: true },
    saveSettings: async () => {
      calls.push("save");
    },
  };
};
const fakeView = (plugin, name) => ({
  redrawAfterRenderFlagChange: () => {
    plugin.calls.push(
      `redraw ${name} bb=${plugin.settings.blackboardDarkMode}`,
    );
    return true;
  },
});

test("lists the one switchable render setting", () => {
  assert.deepEqual([...RENDER_FLAG_SETTINGS], ["blackboardDarkMode"]);
});

test("sets the flag, redraws every open drawing, then saves", async () => {
  const plugin = fakePlugin();
  const views = [fakeView(plugin, "a"), fakeView(plugin, "b")];
  await setRenderFlagSetting(plugin, "blackboardDarkMode", false, () => views);
  assert.equal(plugin.settings.blackboardDarkMode, false);
  assert.deepEqual(plugin.calls, ["redraw a bb=false", "redraw b bb=false", "save"]);
});

test("rejects an unknown setting, a non-boolean value or a missing plugin", async () => {
  const plugin = fakePlugin();
  await assert.rejects(
    setRenderFlagSetting(plugin, "dynamicStyling", true, () => []),
    /not a render flag/,
  );
  // retired with common host protocol 5
  await assert.rejects(
    setRenderFlagSetting(plugin, "renderMarkdownInText", true, () => []),
    /not a render flag/,
  );
  await assert.rejects(
    setRenderFlagSetting(plugin, "blackboardDarkMode", "yes", () => []),
    /true or false/,
  );
  await assert.rejects(
    setRenderFlagSetting(null, "blackboardDarkMode", true, () => []),
    /plugin/,
  );
  assert.deepEqual(plugin.calls, []);
  assert.equal(plugin.settings.blackboardDarkMode, true);
});
