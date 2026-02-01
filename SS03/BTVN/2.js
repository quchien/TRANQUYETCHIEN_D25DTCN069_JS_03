let soLuotTra = parseInt(prompt("Hôm nay có bao nhiêu lượt trả sách?"));
let tongLuotTra = 0;       
let soLuotTraMuon = 0;  

for (let i = 1; i <= soLuotTra; i++) {
    let tenNguoiTra = prompt("Nhập tên người trả (lượt " + i + "):");
    let tenSach = prompt("Nhập tên sách (lượt " + i + "):");

    let soNgayMuon;
    do {
        soNgayMuon = parseInt(prompt("Nhập số ngày đã mượn (>=1):"));
        if (isNaN(soNgayMuon) || soNgayMuon < 1) {
            console.log("❌ Dữ liệu không hợp lệ, vui lòng nhập lại!");
        }
    } while (isNaN(soNgayMuon) || soNgayMuon < 1);

    if (soNgayMuon <= 14) {
        console.log("✅ Trả đúng hạn");
    } else if (soNgayMuon >= 15 && soNgayMuon <= 21) {
        console.log("⚠️ Trả muộn nhẹ - Phạt nhắc nhở");
        soLuotTraMuon++;
    } else {
        console.log("❗ Quá hạn nghiêm trọng - Cần ghi biên bản phạt");
        soLuotTraMuon++;
    }

    tongLuotTra++;
}
console.log("📊 Thống kê trong ngày:");
console.log("Tổng số lượt trả sách: " + tongLuotTra);
console.log("Số lượt trả muộn (>= 15 ngày): " + soLuotTraMuon);
