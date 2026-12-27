import test from "node:test";
import assert from "node:assert/strict";
import { getEmbeddedBrowser, getPlatform } from "./platform.js";

test("Apple mobile devices including iPadOS in desktop mode", () => {
  for (const device of ["iPad", "iPhone", "iPod"]) {
    assert.equal(getPlatform({ userAgent: `Mozilla/5.0 (${device})` }), "ios");
  }
  assert.equal(getPlatform({ platform: "MacIntel", maxTouchPoints: 5 }), "ios");
  assert.equal(getPlatform({ platform: "MacIntel", maxTouchPoints: 0 }), null);
});

test("HarmonyOS takes precedence over the Android compatibility token", () => {
  for (const token of ["HarmonyOS", "OpenHarmony", "ArkWeb", "OHOS"]) {
    assert.equal(getPlatform({ userAgent: `Mozilla/5.0 (Linux; Android 12; ${token})` }), "harmony");
  }
  assert.equal(getPlatform({ userAgent: "Mozilla/5.0 (Linux; Android 15)" }), "android");
});

test("unknown and desktop browsers keep every platform", () => {
  assert.equal(getPlatform({ userAgent: "Mozilla/5.0 (Windows NT 10.0)" }), null);
  assert.equal(getPlatform({ userAgent: "Mozilla/5.0 Mobile" }), null);
  assert.equal(getPlatform({}), null);
});

test("embedded browser tips do not block QQ Browser or Safari", () => {
  assert.equal(getEmbeddedBrowser("MicroMessenger/8.0.49"), "微信");
  assert.equal(getEmbeddedBrowser("iPhone Mobile DingTalk/6"), "钉钉");
  assert.equal(getEmbeddedBrowser("MQQBrowser/6.2 TBS/1 QQ/8.9"), "QQ");
  assert.equal(getEmbeddedBrowser("Weibo (iPhone)"), "微博");
  assert.equal(getEmbeddedBrowser("Mobile MQQBrowser/14.0"), null);
  assert.equal(getEmbeddedBrowser("Mobile/15E148 Safari/604.1"), null);
});
