// Check HarmonyOS first. Some browsers include the Android compatibility token.
export function getPlatform({ userAgent = "", platform, maxTouchPoints }) {
  if (/HarmonyOS|OpenHarmony|ArkWeb|\bOHOS\b/i.test(userAgent)) return "harmony";
  if (/iPhone|iPod|iPad/i.test(userAgent) || (platform === "MacIntel" && maxTouchPoints > 1)) return "ios";
  if (/Android/i.test(userAgent)) return "android";
  return null;
}

export function getEmbeddedBrowser(userAgent) {
  if (/MicroMessenger/i.test(userAgent)) return "微信";
  if (/DingTalk/i.test(userAgent)) return "钉钉";
  if (/\bQQ\//i.test(userAgent)) return "QQ";
  if (/Weibo/i.test(userAgent)) return "微博";
  return null;
}
