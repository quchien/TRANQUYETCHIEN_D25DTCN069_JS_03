let tong = 0;
let mat = 0;
let het = 0;
let nhieu = 0;
let binhThuong = 0;

while (true) {
  let tiep = prompt("Tiếp tục kiểm kê sách tiếp theo? (có/không)");

  if (tiep === "không") {
    break;
  }

  let ma = "";
  while (ma === "") {
    ma = prompt("Mã sách:");
  }

  prompt("Tên sách:");

  let soLuong = -1;
  while (soLuong < 0) {
    soLuong = prompt("Số lượng thực tế trong kho:");
  }

  let tinhTrang = 0;
  while (tinhTrang != 1 && tinhTrang != 2) {
    tinhTrang = prompt("Tình trạng sách (1: Bình thường, 2: Mất):");
  }

  if (tinhTrang == 2) {
    alert("Sách mất");
    mat++;
  } else if (soLuong == 0) {
    alert("Sách hết (vẫn còn trong hệ thống)");
    het++;
  } else if (soLuong >= 10) {
    alert("Sách tồn kho nhiều");
    nhieu++;
  } else {
    alert("Sách tồn kho bình thường");
    binhThuong++;
  }

  tong++;
}

alert("Tổng số sách đã kiểm kê: " + tong);
alert("Số sách mất: " + mat);
alert("Số sách hết hàng: " + het);
alert("Số sách tồn kho nhiều: " + nhieu);
alert("Số sách tồn kho bình thường: " + binhThuong);
