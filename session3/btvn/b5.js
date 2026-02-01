let totalRequests = 0;
let successCount = 0;
let rejectCount = 0;
let pendingCount = 0;

let choice;

do {
  do {
    choice = prompt("Có yêu cầu đặt mượn trước mới không? (có/không)");
    if (choice) choice = choice.trim().toLowerCase();
  } while (choice !== "có" && choice !== "không");

  if (choice === "không") {
    console.log("KẾT THÚC CA LÀM VIỆC");
    break;
  }

  totalRequests++;

  let readerName = prompt("Nhập tên bạn đọc:").trim();
  let bookCode = prompt("Nhập mã sách muốn đặt trước:").trim();
  let bookName = prompt("Nhập tên sách (tham khảo):").trim();

  let waitDays;
  do {
    waitDays = Number(prompt("Nhập số ngày dự kiến chờ (>=1):"));
  } while (isNaN(waitDays) || waitDays < 1);

  let priority;
  do {
    priority = Number(
      prompt("Nhập mức ưu tiên (1 = SV, 2 = GV/NCS, 3 = Đặc cách):"),
    );
  } while (priority !== 1 && priority !== 2 && priority !== 3);

  if (waitDays > 45) {
    rejectCount++;
    console.log("Từ chối: Thời gian chờ quá lâu (>45 ngày)");
  } else if (priority === 3) {
    successCount++;
    console.log("Đặt trước thành công - Ưu tiên đặc cách cao nhất");
  } else if (priority === 2 && waitDays <= 30) {
    successCount++;
    console.log("Đặt trước thành công - Ưu tiên giảng viên/nghiên cứu");
  } else if (priority === 1 && waitDays <= 21) {
    successCount++;
    console.log("Đặt trước thành công");
  } else {
    pendingCount++;
    console.log("Đặt trước tạm thời - Chờ xét duyệt thêm");
  }
} while (true);

console.log("BÁO CÁO TỔNG HỢP");
console.log("Tổng số yêu cầu đã xử lý:", totalRequests);
console.log("Số yêu cầu đặt trước thành công:", successCount);
console.log("Số yêu cầu bị từ chối:", rejectCount);
console.log("Số yêu cầu chờ xét duyệt:", pendingCount);
