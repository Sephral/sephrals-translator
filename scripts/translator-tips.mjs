/**
 * The "Did you know?" tips of the translator window (see tips.mjs). This module has no usage statistics, so the keys are
 * only tip keys: tipUsed is called where the feature runs.
 * @returns {object[]}
 */
export function translatorTips() {
  return [
    {key: "pick", text: "STL.Tips.pick", highlight: "[data-stl=pick]"},
    {key: "openWindow", text: "STL.Tips.openWindow"},
    {key: "useMe", text: "STL.Tips.useMe", highlight: "select[name=use]"},
    {key: "review", text: "STL.Tips.review", highlight: "[data-stl=review]"},
    {key: "export", text: "STL.Tips.export", highlight: "[data-stl=export]"},
    {key: "chat", text: "STL.Tips.chat"}
  ];
}
