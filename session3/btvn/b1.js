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
  if (borrowingDay <= 14) {
    console.log("     Mượn thành công      ");
  } else {
    console.log("Thời gian mượn vượt quy định (tối đa 14 ngày)");
  }
  console.log("-----------------------------------------");
}
/*

cn1

Tk: admin
Mk: 12345
Cách làm: viết vòng for chạy 3 lần, bên trong là validate, nếu sai chạy tiếp , 3 lần báo khóa 


6 ( dòng) -  for i cho số replate trong dòng 
6  ( cột ) - for j bên trong cho số cột nó spawm

11 12 13 14 15 16
21
31
41
51
61------------- 66

( số hàng  -   số cột  )
 if số hàng === số cột ( i == j ) : cột ưu tiên

cn3



năm 0 5000 + 10 % =
    1 5500 + 10% = 
    2 6050 + 10% = 5500 + 550
    3 6655

nhập vào: số sách, phí bảo trì , số năm sự đoán

menu giá bảo trì 
phí bảo trì mỗi quyển * số sách === năm 1 ( in phiBaoTri)
forr replate số năm ......


năm 1 =                     vd 5.000

        phiBaoTriMoi = PhiBaoTri *1.1
        phiBaoTriMoi = PhiBaoTri
console.log ( tổng phi bảo trì là: ${phiBaoThiMoi})
năm 2 = phiBaoTri *1.1      vd 5.000 * 1.1
năm 3 = phiBaoTri *1.1      
... năm đã dự đoán 

năm 1: 100% 
năm 2: 110% 
năm 3: 110% * 110% = 121%  ( 1.1 * 1.1 )  

năm 6 110%^6

cn4
cho ng dùng nhập n 
list 1: 1 đến n
list 2: có validate   



 */
