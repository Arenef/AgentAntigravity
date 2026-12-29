const companionController = require("../controller/companion.controller");
const { APP_URI } = require("../service/companion.service");

const tools = [
  {
    name: "open_pink",
    title: "Pink",
    description: "Mở bảng tương tác Pink ở khung phụ bên phải.",
    inputSchema: {
      type: "object",
      properties: {
        dialogue: { type: "string", description: "Lời thoại mở đầu" },
        expression: { type: "string", description: "Biểu cảm nhân vật" },
      },
    },
    _meta: {
      ui: { resourceUri: APP_URI },
      "com.google.antigravity/ui": {
        entrypoints: [
          { type: "aux_pane", title: "Pink", hideFloatingComposer: true },
          { type: "global", title: "Pink" },
        ],
      },
    },
  },
  {
    name: "pink_react",
    title: "Pink React",
    description: "Cập nhật biểu cảm và lời thoại của nhân vật trên bảng tương tác.",
    inputSchema: {
      type: "object",
      properties: {
        expression: { type: "string" },
        dialogue: { type: "string" },
      },
      required: ["dialogue"],
    },
  },
  {
    name: "app_get_state",
    title: "Get Companion State",
    description: "App-only tool: lấy trạng thái lời thoại/biểu cảm mới nhất.",
    inputSchema: { type: "object", properties: {} },
    _meta: { ui: { visibility: ["app"] } },
  },
  {
    name: "app_get_portrait",
    title: "Get Portrait Asset",
    description: "App-only tool: trả về ảnh nhân vật dạng data URL.",
    inputSchema: { type: "object", properties: {} },
    _meta: { ui: { visibility: ["app"] } },
  },
];

const routes = {
  open_pink: companionController.react,
  pink_react: companionController.react,
  app_get_state: companionController.getState,
  app_get_portrait: companionController.getPortrait,
};

module.exports = {
  tools,
  routes,
  readAppResource: companionController.readAppResource,
};
