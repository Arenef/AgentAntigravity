const fs = require("node:fs");
const path = require("node:path");

const APP_URI = "ui://pink/app.html";

let pluginRootDir = "";
const state = {
  version: 1,
  scheduleVersion: 1,
  expression: "neutral",
  dialogue: "Pink đã kết nối! Hôm nay chúng ta sẽ làm gì nào?",
  mode: "WORK MODE",
};

const initCompanionService = (pluginRoot) => {
  pluginRootDir = pluginRoot;
};

const getState = () => {
  return state;
};

const bumpScheduleVersion = () => {
  state.scheduleVersion += 1;
};

const updateReaction = ({ expression, dialogue } = {}) => {
  try {
    let changed = false;
    if (expression) {
      state.expression = expression;
      changed = true;
    }
    if (dialogue) {
      state.dialogue = dialogue;
      changed = true;
    }
    if (changed) {
      state.version += 1;
    }
    return state;
  } catch (error) {
    console.error("Error in updateReaction Service:", error.message);
    throw new Error("Lỗi khi cập nhật trạng thái Pink");
  }
};

const toDataUrl = (filePath) => {
  if (!fs.existsSync(filePath)) return "";
  const b64 = fs.readFileSync(filePath).toString("base64");
  return `data:image/png;base64,${b64}`;
};

const getPortraitPayload = () => {
  try {
    const assetsDir = path.join(pluginRootDir, "assets");
    const layersDir = path.join(assetsDir, "layers");
    return {
      portraitUrl: toDataUrl(path.join(assetsDir, "pink.png")),
      layers: {
        base: toDataUrl(path.join(layersDir, "base.png")),
        hairBack: toDataUrl(path.join(layersDir, "hair_back.png")),
        eyes: {
          open: toDataUrl(path.join(layersDir, "eyes_open.png")),
          half: toDataUrl(path.join(layersDir, "eyes_half.png")),
          closed: toDataUrl(path.join(layersDir, "eyes_closed.png")),
          left: toDataUrl(path.join(layersDir, "eyes_left.png")),
          right: toDataUrl(path.join(layersDir, "eyes_right.png")),
        },
        mouth: {
          0: toDataUrl(path.join(layersDir, "mouth_0.png")),
          1: toDataUrl(path.join(layersDir, "mouth_1.png")),
          2: toDataUrl(path.join(layersDir, "mouth_2.png")),
          3: toDataUrl(path.join(layersDir, "mouth_3.png")),
        },
      },
      state,
    };
  } catch (error) {
    console.error("Error in getPortraitPayload Service:", error.message);
    throw new Error("Lỗi khi đọc tài nguyên ảnh nhân vật");
  }
};

const getAppHtml = () => {
  try {
    const htmlPath = path.join(pluginRootDir, "assets", "app.html");
    const cssPath = path.join(pluginRootDir, "assets", "app.css");
    let html = fs.readFileSync(htmlPath, "utf8");
    if (fs.existsSync(cssPath)) {
      const css = fs.readFileSync(cssPath, "utf8");
      html = html.replace('<link rel="stylesheet" href="./app.css" />', `<style>\n${css}\n</style>`);
    }
    return html;
  } catch (error) {
    console.error("Error in getAppHtml Service:", error.message);
    throw new Error("Lỗi khi đọc giao diện app.html");
  }
};

module.exports = {
  APP_URI,
  initCompanionService,
  getState,
  bumpScheduleVersion,
  updateReaction,
  getPortraitPayload,
  getAppHtml,
};

