const companionService = require("../service/companion.service");

const react = async (args = {}) => {
  try {
    const result = companionService.updateReaction(args);
    return {
      content: [{ type: "text", text: `[${result.expression}] ${result.dialogue}` }],
      structuredContent: {
        success: true,
        message: "Cập nhật trạng thái Pink thành công",
        ...result,
      },
    };
  } catch (error) {
    console.error("Error in react Controller:", error.message);
    return {
      isError: true,
      content: [{ type: "text", text: error.message || "Lỗi server khi cập nhật Pink" }],
    };
  }
};

const getState = async () => {
  try {
    const result = companionService.getState();
    return {
      content: [{ type: "text", text: "ok" }],
      structuredContent: {
        success: true,
        ...result,
      },
    };
  } catch (error) {
    console.error("Error in getState Controller:", error.message);
    return {
      isError: true,
      content: [{ type: "text", text: "Lỗi server khi lấy trạng thái Pink" }],
    };
  }
};

const getPortrait = async () => {
  try {
    const result = companionService.getPortraitPayload();
    return {
      content: [{ type: "text", text: "ok" }],
      structuredContent: {
        success: true,
        ...result,
      },
    };
  } catch (error) {
    console.error("Error in getPortrait Controller:", error.message);
    return {
      isError: true,
      content: [{ type: "text", text: "Lỗi server khi lấy ảnh nhân vật" }],
    };
  }
};

const readAppResource = async () => {
  try {
    const html = companionService.getAppHtml();
    return {
      contents: [
        {
          uri: companionService.APP_URI,
          mimeType: "text/html;profile=mcp-app",
          text: html,
          _meta: { ui: { prefersBorder: false } },
        },
      ],
    };
  } catch (error) {
    console.error("Error in readAppResource Controller:", error.message);
    throw error;
  }
};

module.exports = {
  react,
  getState,
  getPortrait,
  readAppResource,
};

