let choice;
let borrowedDays; // ngày mượn
let extendDays; // ngày gia hạn
let totalDays; // mượn + gia hạn

let success; // gia hạn thành công
success = Number(success);
let fail;
fail = Number(fail);
do {
  choice = prompt("Có yêu cầu gia hạn mới không? (có/không)")
    .toLowerCase()
    .trim();

  if (choice === "không") {
    fail++;
    console.log("------ thống kê làm việc ----------");
    console.log(`số giao hạn thành công: ${success}`);
    console.log(`số giao hạn thất bại: ${success}`);
    console.log(" kết thúc chương trình ");
    break;
  }
  if (choice === "có") {
    let yourName = prompt("tên của bạn là: ");
    let bookName = prompt("tên sách bạn mượn: ");
    do {
      borrowedDays = Number(prompt("Số ngày mượn hiện tại (≥ 1): "));
      if (borrowedDays < 1 || isNaN(borrowedDays)) {
        alert("Số ngày mượn ko hợp lệ .Vui lòng nhập lại!");
      }
    } while (borrowedDays < 1 || isNaN(borrowedDays));
    do {
      extendDays = Number(
        prompt(" Số ngày muốn gia hạn thêm (số nguyên ≥ 1) "),
      );
      if (extendDays < 1 || isNaN(extendDays)) {
        alert("  ko hợp lệ .Vui lòng nhập lại!");
      }
    } while (extendDays < 1 || isNaN(extendDays));
    totalDays = borrowedDays + extendDays;

    if (totalDays > 60) {
      console.log("Không được gia hạn: Tổng thời gian vượt quá 60 ngày tối đa");
    } else if (totalDays > 45) {
      console.log("Không được gia hạn: Đã mượn quá lâu ( > 45 ngày)");
    } else {
      console.log("Gia hạn thành công");
    }
    success++;
  }
} while (true);
