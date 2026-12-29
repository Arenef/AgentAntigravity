const scheduleController = require("../controller/schedule.controller");

const tools = [
  {
    name: "pink_schedule_list",
    title: "Xem lịch trình Pink",
    description: "Lấy danh sách lịch trình trong ngày (mặc định hôm nay).",
    inputSchema: {
      type: "object",
      properties: {
        date: { type: "string", description: "Ngày YYYY-MM-DD (tùy chọn)" },
      },
    },
  },
  {
    name: "pink_schedule_add",
    title: "Thêm lịch trình Pink",
    description: "Thêm một mục lịch trình mới cho người dùng.",
    inputSchema: {
      type: "object",
      properties: {
        title: { type: "string" },
        startTime: { type: "string", description: "HH:MM" },
        endTime: { type: "string", description: "HH:MM" },
        date: { type: "string", description: "YYYY-MM-DD" },
        category: { type: "string", description: "Công việc | Học tập | Cá nhân | Sức khỏe" },
        note: { type: "string" },
      },
      required: ["title", "startTime", "endTime"],
    },
  },
  {
    name: "pink_schedule_toggle",
    title: "Đánh dấu hoàn thành lịch trình",
    description: "Đánh dấu hoàn thành hoặc chưa hoàn thành một mục lịch trình theo id.",
    inputSchema: {
      type: "object",
      properties: {
        id: { type: "string" },
        done: { type: "boolean" },
      },
      required: ["id"],
    },
  },
  {
    name: "pink_schedule_delete",
    title: "Xóa lịch trình Pink",
    description: "Xóa một hoặc nhiều mục lịch trình theo id hoặc theo từ khóa tiêu đề.",
    inputSchema: {
      type: "object",
      properties: {
        id: { type: "string", description: "ID của mục lịch trình cần xóa" },
        title: { type: "string", description: "Từ khóa tiêu đề (nếu không truyền id)" },
        date: { type: "string", description: "Lọc theo ngày YYYY-MM-DD (tùy chọn)" },
      },
    },
  },
  {
    name: "app_schedule_get",
    title: "Get Schedules",
    description: "App-only tool: lấy toàn bộ lịch trình.",
    inputSchema: { type: "object", properties: {} },
    _meta: { ui: { visibility: ["app"] } },
  },
  {
    name: "app_schedule_save",
    title: "Save Schedules",
    description: "App-only tool: lưu toàn bộ danh sách lịch trình.",
    inputSchema: {
      type: "object",
      properties: { items: { type: "array" } },
      required: ["items"],
    },
    _meta: { ui: { visibility: ["app"] } },
  },
];

const routes = {
  pink_schedule_list: scheduleController.getSchedules,
  pink_schedule_add: scheduleController.addSchedule,
  pink_schedule_toggle: scheduleController.toggleSchedule,
  pink_schedule_delete: scheduleController.deleteSchedule,
  app_schedule_get: scheduleController.appGetSchedules,
  app_schedule_save: scheduleController.appSaveSchedules,
};

module.exports = {
  tools,
  routes,
};

