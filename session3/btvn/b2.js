let muonSach = prompt("hôm nay có mấy lần mượn sách hả thủ thư ? ");
muonSach = Number(muonSach);

for (let i = 1; i < muonSach + 1; i++) {
  console.log(`---------- người mượn thứ ${i} ----------`);

  let name = prompt(`nhập tên người mượn sách thứ ${i}: `).trim().toLowerCase();
  let bookName = prompt(` nhập tên sách đuợc mượn thứ ${i}: `)
    .trim()
    .toLowerCase();
  let borrowingDay = Number(prompt(` nhập ngày mượn: thứ ${i}`));

  console.log(`tên người mượn ${i}: ${name}`);
  console.log(`tên sách đã mượn ${i}: ${bookName}`);
  console.log(`số ngày mượn ${i}: ${borrowingDay}`);

  console.log("-----------------------------------------");
  if (borrowingDay > 0 && borrowingDay <= 14) {
    console.log("trả đúng hạn");
  } else if (borrowingDay > 15 && borrowingDay < 21) {
    console.log("Trả muộn nhẹ, phạt nhắc nhở 3 tỷ đồng ");
  } else if (borrowingDay > 21) {
    console.log("Quá hạn nghiêm trọng, ghi biên bản phạt");
  } else {
    console.log(" ngày mượn không hợp lệ ");
  }
  console.log("-----------------------------------------");
}
