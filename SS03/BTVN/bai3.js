let thanhCong = 0;
let thatBai = 0;

while (true) {
  let tiep = prompt("Có yêu cầu gia hạn mới không? (có/không)");

  if (tiep === "không") {
    break;
  }

  prompt("Tên bạn đọc:");
  prompt("Tên sách:");

  let daMuon = 0;
  let giaHan = 0;

  while (daMuon < 1) {
    daMuon = prompt("Số ngày đã mượn hiện tại:");
  }

  while (giaHan < 1) {
    giaHan = prompt("Số ngày muốn gia hạn thêm:");
  }

  if (daMuon + giaHan > 60) {
    alert("Không được gia hạn: Tổng thời gian vượt quá 60 ngày tối đa");
    thatBai++;
  } else if (daMuon > 45) {
    alert("Không được gia hạn: Đã mượn quá lâu (>45 ngày)");
    thatBai++;
  } else {
    alert("Gia hạn thành công");
    thanhCong++;
  }
}

alert("Số lần gia hạn thành công: " + thanhCong);
alert("Số lần gia hạn không thành công: " + thatBai);
