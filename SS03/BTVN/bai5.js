let tongXuLy = 0
let tongThanhCong = 0
let tongTuChoi = 0
let tongChoDuyet = 0

while (true) {
  let tiepTuc = prompt("Có yêu cầu đặt mượn trước mới không? (có/không)")
  if (tiepTuc !== "có") break

  let ten = prompt("Tên bạn đọc")
  let maSach = prompt("Mã sách muốn đặt trước")
  let tenSach = prompt("Tên sách")
  let soNgay = parseInt(prompt("Số ngày dự kiến chờ"))
  let uuTien = parseInt(prompt("Ưu tiên (1-3)"))

  tongXuLy++

  if (soNgay > 45) {
    console.log("Từ chối: Thời gian chờ quá lâu (>45 ngày)")
    tongTuChoi++
  } else if (uuTien === 3) {
    console.log("Đặt trước thành công - Ưu tiên đặc cách cao nhất")
    tongThanhCong++
  } else if (uuTien === 2 && soNgay <= 30) {
    console.log("Đặt trước thành công - Ưu tiên giảng viên/nghiên cứu")
    tongThanhCong++
  } else if (uuTien === 1 && soNgay <= 21) {
    console.log("Đặt trước thành công")
    tongThanhCong++
  } else {
    console.log("Đặt trước tạm thời - Chờ xét duyệt thêm")
    tongChoDuyet++
  }
}

console.log("Tổng số yêu cầu đã xử lý:", tongXuLy)
console.log("Số yêu cầu đặt trước thành công:", tongThanhCong)
console.log("Số yêu cầu bị từ chối:", tongTuChoi)
console.log("Số yêu cầu chờ xét duyệt:", tongChoDuyet)
