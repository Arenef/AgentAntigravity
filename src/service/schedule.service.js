const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");
const companionService = require("./companion.service");

let scheduleFilePath = "";

const todayStr = () => {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
};

const ensureSeed = () => {
  if (fs.existsSync(scheduleFilePath)) return;
  const today = todayStr();
  const seed = [
    {
      id: "seed-1",
      date: today,
      startTime: "06:30",
      endTime: "07:15",
      title: "Chạy bộ buổi sáng & giãn cơ",
      category: "Sức khỏe",
      note: "Chạy nhẹ 3km quanh công viên, uống đủ nước.",
      done: true,
    },
    {
      id: "seed-2",
      date: today,
      startTime: "08:30",
      endTime: "11:30",
      title: "Đọc tài liệu & viết code tính năng mới",
      category: "Công việc",
      note: "Hoàn thiện bố cục giao diện lịch trình và kiểm tra responsive.",
      done: true,
    },
    {
      id: "seed-3",
      date: today,
      startTime: "12:00",
      endTime: "13:30",
      title: "Ăn trưa & nghỉ ngơi",
      category: "Cá nhân",
      note: "Ngủ trưa 20 phút để nạp lại năng lượng cho buổi chiều.",
      done: false,
    },
    {
      id: "seed-4",
      date: today,
      startTime: "14:00",
      endTime: "15:30",
      title: "Họp nhóm & review tiến độ dự án",
      category: "Công việc",
      note: "Thống nhất các đầu việc ưu tiên trong ngày.",
      done: false,
    },
  ];
  fs.writeFileSync(scheduleFilePath, JSON.stringify(seed, null, 2), "utf8");
};

const initScheduleService = (dataDir) => {
  fs.mkdirSync(dataDir, { recursive: true });
  scheduleFilePath = path.join(dataDir, "schedules.json");
  ensureSeed();
};

const getAllSchedules = () => {
  try {
    const parsed = JSON.parse(fs.readFileSync(scheduleFilePath, "utf8"));
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.error("Error in getAllSchedules Service:", error.message);
    return [];
  }
};

const saveAllSchedules = (items) => {
  try {
    fs.writeFileSync(scheduleFilePath, JSON.stringify(items, null, 2), "utf8");
    companionService.bumpScheduleVersion();
    return items;
  } catch (error) {
    console.error("Error in saveAllSchedules Service:", error.message);
    throw new Error("Lỗi khi lưu danh sách lịch trình");
  }
};

const getSchedulesByDate = (date) => {
  try {
    const targetDate = date || todayStr();
    const items = getAllSchedules()
      .filter((x) => x.date === targetDate)
      .sort((a, b) => String(a.startTime || "").localeCompare(String(b.startTime || "")));
    return { date: targetDate, items };
  } catch (error) {
    console.error("Error in getSchedulesByDate Service:", error.message);
    throw new Error("Lỗi khi lấy danh sách lịch trình");
  }
};

const addSchedule = ({ title, startTime, endTime, date, category, note } = {}) => {
  try {
    const items = getAllSchedules();
    const newItem = {
      id: `sch-${crypto.randomBytes(4).toString("hex")}`,
      date: date || todayStr(),
      startTime: startTime || "09:00",
      endTime: endTime || "10:00",
      title: title || "Công việc mới",
      category: category || "Công việc",
      note: note || "",
      done: false,
    };
    items.push(newItem);
    saveAllSchedules(items);
    return newItem;
  } catch (error) {
    console.error("Error in addSchedule Service:", error.message);
    throw new Error("Lỗi khi thêm lịch trình");
  }
};

const toggleSchedule = (id, done) => {
  try {
    const items = getAllSchedules();
    let updated = null;
    for (const item of items) {
      if (item.id === id) {
        item.done = typeof done === "boolean" ? done : !Boolean(item.done);
        updated = item;
        break;
      }
    }
    if (updated) saveAllSchedules(items);
    return updated;
  } catch (error) {
    console.error("Error in toggleSchedule Service:", error.message);
    throw new Error("Lỗi khi cập nhật trạng thái lịch trình");
  }
};

const deleteSchedule = ({ id, title, date } = {}) => {
  try {
    const items = getAllSchedules();
    const titleQ = String(title || "").trim().toLowerCase();
    const kept = [];
    const deleted = [];

    for (const item of items) {
      const matchId = Boolean(id && item.id === id);
      const matchTitle = Boolean(
        !id &&
          titleQ &&
          String(item.title || "").toLowerCase().includes(titleQ) &&
          (!date || item.date === date)
      );
      if (matchId || matchTitle) deleted.push(item);
      else kept.push(item);
    }

    if (deleted.length > 0) saveAllSchedules(kept);
    return deleted;
  } catch (error) {
    console.error("Error in deleteSchedule Service:", error.message);
    throw new Error("Lỗi khi xóa lịch trình");
  }
};

module.exports = {
  initScheduleService,
  getAllSchedules,
  saveAllSchedules,
  getSchedulesByDate,
  addSchedule,
  toggleSchedule,
  deleteSchedule,
};

