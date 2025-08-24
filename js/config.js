// Cấu hình cho Web Chúc Mừng Sinh Nhật
const BIRTHDAY_CONFIG = {
  // Thay đổi ngày sinh nhật thực tế ở đây
  birthday: "27/06/2003", // Định dạng: dd/mm/yyyy

  // Tên người được chúc mừng sinh nhật
  personName: "Bạn",

  // Câu hỏi cho từng ổ khóa
  questions: {
    1: {
      question: "Sinh nhật của aiu bn là bao nhiêu :3",
      hint: "Nhập ngày sinh nhật theo định dạng dd/mm/yyyy",
    },
    2: {
      question: "Mình yêu nhau ngày mấy nhở :3",
      hint: "Nhập ngày yêu nhau theo định dạng dd/mm/yyyy",
    },
    3: {
      question:
        "Sinh nhật của em iu là ngày mí dạ ... (23082011) :)))) này toi hỏi cho bị chửi nma vẫn nhập đi !!!",
      hint: "Nhập ngày sinh nhật theo định dạng dd/mm/yyyy",
    },
  },

  // Thông báo khi mở từng ổ khóa
  unlockMessages: {
    1: "Tốt :))) em đã mở được ổ khóa đầu tiền ^^",
    2: "Tốt :))) em đã mở được ổ khóa tiếp theo ^^",
    3: ":))) em đã hoàn thành bây giờ là phần thưởng của em :3",
  },

  // Thông báo lỗi khi nhập sai
  errorMessages: {
    1: "Cái này mà sai cơ á :))) coi chừng tôi !!!",
    2: "Cái này mà sai cơ á :))) coi chừng tôi !!!",
    3: "Cái này mà sai toi cũng chịu ....",
  },

  // Thông báo khi mở hết tất cả ổ khóa
  allUnlockedMessage: {
    title: "🎂🎉🎊",
    message: "Tất cả ổ khóa đã được mở!",
    subtitle: "Chuẩn bị cho điều bất ngờ tiếp theo...",
  },
};

// Xuất cấu hình để sử dụng trong script.js
if (typeof module !== "undefined" && module.exports) {
  module.exports = BIRTHDAY_CONFIG;
}
