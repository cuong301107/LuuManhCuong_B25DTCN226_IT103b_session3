let choice;

let success = Number(success);
let fail = Number(fail);
// barcode: mã vạch

do {
  let choice = "Tiếp tục kiểm kê sách tiếp theo? (có/không)"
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
    do {
      let barcode = prompt(" nhập mã sách");
      if ((barcode = "")) {
        alert("mã vạch khoomg đucợ để trống");
      }
    } while ((barcode = ""));
    let bookName = prompt("nhập tên sách:");
    do {
      let numberOfBooks = prompt("số lượng thực tế trong kho");
      if (bookName < -1) {
        alert("số lượng không hợp lệ ");
      }
    } while (bookName < -1);
  }
} while (true);
