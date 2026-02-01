let password;
let attempt = 0;
let isLoginSuccess = false;

while (attempt < 3) {
  password = prompt("Nhập mật khẩu đăng nhập:");
  attempt++;

  if (password === "admin123") {
    console.log("Đăng nhập thành công");
    isLoginSuccess = true;
    break;
  } else {
    console.log("Mật khẩu sai");
  }
}

if (!isLoginSuccess) {
  console.log("Hệ thống bị khóa");
} else {
  let choice;

  do {
    choice = Number(
      prompt(
        "===== MENU =====\n" +
          "1. Nhập lô sách mới\n" +
          "2. Vẽ sơ đồ kệ sách\n" +
          "3. Thoát\n" +
          "Chọn chức năng (1-3):",
      ),
    );

    switch (choice) {
      case 1:
        let count = Number(prompt("Bạn muốn nhập bao nhiêu cuốn sách?"));
        let totalPrice = 0;

        for (let i = 1; i <= count; i++) {
          let price = Number(prompt(`Nhập giá tiền cuốn sách thứ ${i}:`));

          if (price <= 0 || isNaN(price)) {
            console.log("Giá không hợp lệ, bỏ qua");
            continue;
          }

          totalPrice += price;
        }

        console.log("Tổng giá trị nhập kho đợt này là:", totalPrice);
        break;

      case 2:
        for (let area = 1; area <= 3; area++) {
          for (let shelf = 1; shelf <= 5; shelf++) {
            if (area === 2 && shelf === 3) {
              console.log("Khu vực 2 - Kệ 3 (Đang sửa chữa)");
              continue;
            }
            console.log(`Khu vực ${area} - Kệ ${shelf}`);
          }
        }
        break;

      case 3:
        console.log("Hẹn gặp lại!");
        break;

      default:
        console.log("Lựa chọn không hợp lệ");
    }
  } while (choice !== 3);
}
