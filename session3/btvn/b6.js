let totalFeedback = 0;
let seriousComplaint = 0;
let mediumComplaint = 0;
let lightComplaint = 0;
let improvementSuggestion = 0;
let positiveFeedback = 0;

let choice;

do {
  do {
    choice = prompt("Có khiếu nại/phản hồi mới từ bạn đọc không? (có/không)");
    if (choice) choice = choice.trim().toLowerCase();
  } while (choice !== "có" && choice !== "không");

  if (choice === "không") {
    console.log("KẾT THÚC CA LÀM VIỆC");
    break;
  }

  totalFeedback++;

  let readerName;
  do {
    readerName = prompt("Nhập tên bạn đọc:");
  } while (!readerName || readerName.trim() === "");

  let cardCode = prompt("Nhập mã thẻ bạn đọc (có thể để trống):");

  let feedbackType;
  do {
    feedbackType = Number(
      prompt(
        "Nhập loại phản hồi (1 = Khiếu nại, 2 = Đề xuất, 3 = Phản hồi tích cực):",
      ),
    );
  } while (feedbackType !== 1 && feedbackType !== 2 && feedbackType !== 3);

  let severityLevel = 0;
  if (feedbackType === 1) {
    do {
      severityLevel = Number(
        prompt(
          "Nhập mức độ nghiêm trọng (1 = Nhẹ, 2 = Trung bình, 3 = Nghiêm trọng):",
        ),
      );
    } while (severityLevel !== 1 && severityLevel !== 2 && severityLevel !== 3);
  }

  let content = prompt("Nhập nội dung ngắn gọn:");

  if (feedbackType === 1 && severityLevel === 3) {
    seriousComplaint++;
    console.log("Chuyển ngay lãnh đạo - Khiếu nại nghiêm trọng");
  } else if (feedbackType === 1 && severityLevel === 2) {
    mediumComplaint++;
    console.log("Ghi nhận, sẽ xử lý trong ngày - Khiếu nại trung bình");
  } else if (feedbackType === 1 && severityLevel === 1) {
    lightComplaint++;
    console.log("Xử lý ngay tại quầy - Khiếu nại nhẹ");
  } else if (feedbackType === 2) {
    improvementSuggestion++;
    console.log("Cảm ơn! Đề xuất đã được ghi nhận");
  } else if (feedbackType === 3) {
    positiveFeedback++;
    console.log("Cảm ơn bạn đã phản hồi tích cực!");
  }
} while (true);

console.log("BÁO CÁO TỔNG HỢP");
console.log("Tổng số phản hồi/khiếu nại đã xử lý:", totalFeedback);
console.log("Số khiếu nại nghiêm trọng:", seriousComplaint);
console.log("Số khiếu nại trung bình:", mediumComplaint);
console.log("Số khiếu nại nhẹ:", lightComplaint);
console.log("Số đề xuất cải thiện:", improvementSuggestion);
console.log("Số phản hồi tích cực:", positiveFeedback);
