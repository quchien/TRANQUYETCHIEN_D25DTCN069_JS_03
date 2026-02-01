let soLuotMuon = parseInt(prompt("Hôm nay có bao nhiêu lượt mượn sách?"));
let tongLuotMuon = 0;

for (let i = 1; i <= soLuotMuon; i++) {
    let tenNguoiMuon = prompt("Nhập tên người mượn (lượt " + i + "):");
    let tenSach = prompt("Nhập tên sách (lượt " + i + "):");
    let soNgayMuon = parseInt(prompt("Nhập số ngày mượn (1-30):"));

    if (soNgayMuon > 14) {
        console.log("Cảnh báo: Thời gian mượn vượt quy định (tối đa 14 ngày)");
    } else {
        console.log("Mượn thành công");
    }

    tongLuotMuon++;
}

console.log("Tổng số lượt mượn trong ngày: " + tongLuotMuon);
