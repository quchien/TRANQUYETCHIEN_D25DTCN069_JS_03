let tongXuLy = 0
let nghiemTrong = 0
let trungBinh = 0
let nhe = 0
let deXuat = 0
let tichCuc = 0

while (true) {
  let tiepTuc = prompt("Có khiếu nại/phản hồi mới từ bạn đọc không? (có/không)")
  if (tiepTuc !== "có") break

  let ten = prompt("Tên bạn đọc")
  let maThe = prompt("Mã thẻ bạn đọc")
  let loai = parseInt(prompt("Loại phản hồi (1: Khiếu nại, 2: Đề xuất, 3: Tích cực)"))

  let mucDo = 0
  if (loai === 1) {
    mucDo = parseInt(prompt("Mức độ (1: Nhẹ, 2: Trung bình, 3: Nghiêm trọng)"))
  }

  let noiDung = prompt("Nội dung ngắn gọn")

  tongXuLy++

  if (loai === 1 && mucDo === 3) {
    console.log("→ Chuyển ngay lãnh đạo xử lý - Khiếu nại nghiêm trọng")
    nghiemTrong++
  } else if (loai === 1 && mucDo === 2) {
    console.log("→ Ghi nhận, sẽ xử lý trong ngày - Khiếu nại trung bình")
    trungBinh++
  } else if (loai === 1 && mucDo === 1) {
    console.log("→ Xử lý ngay tại quầy - Khiếu nại nhẹ")
    nhe++
  } else if (loai === 2) {
    console.log("→ Cảm ơn! Đề xuất đã được ghi nhận")
    deXuat++
  } else if (loai === 3) {
    console.log("→ Cảm ơn bạn đã phản hồi tích cực")
    tichCuc++
  }
}

console.log("===== BÁO CÁO CUỐI CA =====")
console.log("Tổng số phản hồi/khiếu nại đã xử lý:", tongXuLy)
console.log("Số khiếu nại nghiêm trọng (mức 3):", nghiemTrong)
console.log("Số khiếu nại trung bình (mức 2):", trungBinh)
console.log("Số khiếu nại nhẹ (mức 1):", nhe)
console.log("Số đề xuất cải thiện:", deXuat)
console.log("Số phản hồi tích cực:", tichCuc)
