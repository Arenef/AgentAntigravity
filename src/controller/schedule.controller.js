const scheduleService = require("../service/schedule.service");

const getSchedules = async (args = {}) => {
  try {
    const result = scheduleService.getSchedulesByDate(args.date);
    return {
      content: [{ type: "text", text: JSON.stringify(result.items) }],
      structuredContent: {
        success: true,
        message: "Lấy danh sách lịch trình thành công",
        ...result,
      },
    };
  } catch (error) {
    console.error("Error in getSchedules Controller:", error.message);
    return {
      isError: true,
      content: [{ type: "text", text: "Lỗi server khi lấy danh sách lịch trình" }],
    };
  }
};

const addSchedule = async (args = {}) => {
  try {
    const requiredFields = ["title", "startTime", "endTime"];
    for (const field of requiredFields) {
      if (!args[field]) {
        return {
          isError: true,
          content: [{ type: "text", text: `Thiếu ${field} hợp lệ` }],
        };
      }
    }

    const result = scheduleService.addSchedule(args);
    return {
      content: [{ type: "text", text: `Đã thêm lịch trình: ${result.title} (${result.startTime}-${result.endTime})` }],
      structuredContent: {
        success: true,
        message: "Thêm lịch trình thành công",
        item: result,
      },
    };
  } catch (error) {
    console.error("Error in addSchedule Controller:", error.message);
    return {
      isError: true,
      content: [{ type: "text", text: "Lỗi server khi thêm lịch trình" }],
    };
  }
};

const toggleSchedule = async (args = {}) => {
  try {
    const { id, done } = args;
    if (!id) {
      return {
        isError: true,
        content: [{ type: "text", text: "Thiếu id hợp lệ" }],
      };
    }

    const result = scheduleService.toggleSchedule(id, done);
    if (!result) {
      return {
        isError: true,
        content: [{ type: "text", text: "Không tìm thấy lịch trình" }],
      };
    }

    return {
      content: [{ type: "text", text: "ok" }],
      structuredContent: {
        success: true,
        message: "Cập nhật trạng thái lịch trình thành công",
        item: result,
      },
    };
  } catch (error) {
    console.error("Error in toggleSchedule Controller:", error.message);
    return {
      isError: true,
      content: [{ type: "text", text: "Lỗi server khi cập nhật lịch trình" }],
    };
  }
};

const deleteSchedule = async (args = {}) => {
  try {
    const { id, title, date } = args;
    if (!id && !title) {
      return {
        isError: true,
        content: [{ type: "text", text: "Thiếu id hoặc title hợp lệ" }],
      };
    }

    const deleted = scheduleService.deleteSchedule({ id, title, date });
    const message = deleted.length
      ? `Đã xóa ${deleted.length} mục lịch trình: ${deleted.map((d) => d.title).join(", ")}`
      : "Không tìm thấy mục lịch trình phù hợp để xóa.";

    return {
      content: [{ type: "text", text: message }],
      structuredContent: {
        success: deleted.length > 0,
        message,
        deletedCount: deleted.length,
        deleted,
      },
    };
  } catch (error) {
    console.error("Error in deleteSchedule Controller:", error.message);
    return {
      isError: true,
      content: [{ type: "text", text: "Lỗi server khi xóa lịch trình" }],
    };
  }
};

const appGetSchedules = async () => {
  try {
    const items = scheduleService.getAllSchedules();
    return {
      content: [{ type: "text", text: "ok" }],
      structuredContent: { success: true, items },
    };
  } catch (error) {
    console.error("Error in appGetSchedules Controller:", error.message);
    return {
      isError: true,
      content: [{ type: "text", text: "Lỗi server khi đọc lịch trình" }],
    };
  }
};

const appSaveSchedules = async (args = {}) => {
  try {
    if (!Array.isArray(args.items)) {
      return {
        isError: true,
        content: [{ type: "text", text: "Thiếu danh sách items hợp lệ" }],
      };
    }

    const items = scheduleService.saveAllSchedules(args.items);
    return {
      content: [{ type: "text", text: "ok" }],
      structuredContent: { success: true, items },
    };
  } catch (error) {
    console.error("Error in appSaveSchedules Controller:", error.message);
    return {
      isError: true,
      content: [{ type: "text", text: "Lỗi server khi lưu lịch trình" }],
    };
  }
};

module.exports = {
  getSchedules,
  addSchedule,
  toggleSchedule,
  deleteSchedule,
  appGetSchedules,
  appSaveSchedules,
};

