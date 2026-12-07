// Mỗi mã đề là một bài chữa. # là bài lớn, ## là ý nhỏ, > là gợi ý
// chọn cách làm, = là dòng tính, ! là điểm cần nhớ, ? và : là câu tự luyện và đáp án.
const G9_EXAM_SOLUTIONS = (() => {
  return {
    'newton-pascal': `# Câu I · Rút gọn để thấy giá trị lớn nhất
## a) Thay số
√25 = 5, nên Q = (5 − 3)/2 = 1.
## b) Nhìn mẫu để rút gọn tích
Đặt t = √x ≥ 0, t ≠ 3. Mẫu x − 9 là (t − 3)(t + 3). Nhân đồng thời tử và mẫu phân thức 1/(t − 3) với t + 3. Khi cộng hai phân thức, tử là (t + 3) + (t + 15) = 2(t + 9). Vậy P = 2(t + 9)/[(t − 3)(t + 3)].
Nhân với Q = (t − 3)/2. Khử 2 và t − 3 vì đều khác 0, còn M = (t + 9)/(t + 3). Điều kiện t ≠ 3 vẫn giữ nguyên.
## c) Đưa về một phần cố định cộng một phân thức
Tử t + 9 = (t + 3) + 6 nên M = 1 + 6/(t + 3). Khi mẫu dương tăng, phân thức 6/(t + 3) giảm. Mẫu nhỏ nhất là 3 khi t = 0, được phép. Do đó M lớn nhất bằng 1 + 6/3 = 3, đạt tại x = 0.
# Câu II · Phương trình bậc hai có tham số
## a) Thay m rồi phân tích thành tích
Với m = 5, phương trình là x² + 4x − 5 = 0. Tìm hai số có tổng 4 và tích −5: −1 và 5. Vì vậy (x − 1)(x + 5) = 0. Hai nghiệm x = 1, x = −5.
## b) Nghiệm kép và biệt thức
Hệ số x là 2(m − 3) nên có thể dùng biệt thức thu gọn, với b′ = m − 3. Vì hệ số x² luôn bằng 1, phương trình có nghiệm kép đúng khi Δ′ = 0:
= Δ′ = (m − 3)² − (5 − 2m) = m² − 4m + 4 = (m − 2)².
Do đó m = 2. Khi ấy phương trình thành x² − 2x + 1 = (x − 1)² = 0, xác nhận nghiệm kép x = 1.
# Câu III · Tổ chức dữ kiện trước khi tính
## 1) Số đơn và tổng thời gian
Gọi a, b là số đơn của hai ứng dụng, nguyên không âm. Có a + b = 70. Dùng phút vì thời gian mỗi đơn là 6 phút hoặc 9 phút: 8 giờ = 480 phút, nên 6a + 9b = 480.
Nhân phương trình số đơn với 6, được 6a + 6b = 420. Trừ để khử a: 3b = 60, b = 20. Suy ra a = 50. Kiểm tra: 50 + 20 = 70 và 6·50 + 9·20 = 480 phút.
## 2) Số hộp tối đa là số nguyên
Giảm 20% nghĩa là trả 80%: mỗi hộp giá 35 000·0,8 = 28 000 đồng. Với n hộp, 28 000n ≤ 500 000, nên n ≤ 500 000/28 000 ≈ 17,86. Phải làm tròn xuống để không vượt ngân sách: 17 hộp giá 476 000 đồng, 18 hộp giá 504 000 đồng, không đủ tiền.
# Câu IV · Diện tích và chứng minh thẳng hàng
## 1a) Cùng đơn vị mét rồi mới cộng
@figure annulus OU là bán kính bàn. UV = 15 cm là phần khăn rủ. Bán kính khăn là OV.
Bán kính bàn là 1,4/2 = 0,7 m. Đổi 15 cm = 0,15 m rồi cộng, được bán kính khăn 0,85 m. Diện tích cả khăn là π·0,85² ≈ 2,27 m². Đây không phải câu hỏi chỉ về phần rủ, nên không trừ diện tích bàn.
## 1b) Không dùng số đã làm tròn ở ý a
Nhân giá 45 000 đồng/m² với diện tích chưa làm tròn: 45 000·π·0,85² ≈ 102 141,03 đồng. Làm tròn một lần ở cuối, được 102 141 đồng.
@figure newton Hai tiếp tuyến đứng qua A, B song song. Từ P có hai cát tuyến đi qua A, O và C, M.
## 2a) Hai góc vuông nhìn OC
CA tiếp xúc tại A nên ∠OAC = 90°. CM tiếp xúc tại M nên ∠OMC = 90°. Vậy A, M nằm trên đường tròn đường kính OC, cùng với O, C.
## 2b) Hai tích đến từ hai cặp tam giác
Trên đường tròn đường kính OC, P nằm trên hai cát tuyến qua A, O và C, M. Theo hệ thức hai cát tuyến, PA·PO = PC·PM. Có thể thấy bằng đồng dạng: dùng các góc nội tiếp tạo bởi dây AC và MO, hai tam giác PAC và PMO có các cạnh từ P tương ứng PA ↔ PM, PC ↔ PO, cho PA/PM = PC/PO.
Với tích còn lại, chuyển về PC/PD = CM/DM. Hai tam giác PCA và PDB đồng dạng vì CA ∥ DB và các cạnh còn lại trên cùng hai đường qua P. Do đó PC/PD = CA/DB. Từ C và D, các cặp tiếp tuyến bằng nhau: CA = CM và DB = DM. Thay vào rồi nhân chéo, được CM·DP = CP·DM.
## 2c) Chứng minh PF và PE trùng nhau
> Hãy nối kết quả ý b với AF và BE. Nếu AF/BE = PA/PB, hai tam giác vuông có đỉnh P sẽ cho cùng hướng.
Vì AB là đường kính, AM ⟂ BM. Trong tam giác vuông AMF, trung điểm cạnh huyền AF cách đều A và M. Điểm C cũng cách đều A và M (CA = CM) và thuộc đường AF, nên C chính là trung điểm AF. Tương tự, trong tam giác vuông BME, D thuộc BE và DB = DM nên D là trung điểm BE.
Vậy AF = 2AC và BE = 2BD, nên AF/BE = AC/BD = PA/PB (theo đồng dạng ở ý b). Hai tam giác vuông PAF, PBE có hai cặp cạnh góc vuông tỉ lệ nên đồng dạng. Do F, E cùng phía của AB và PA, PB là cùng một tia, hai tia PF, PE tạo cùng góc với tia đó nên trùng nhau. Vậy P, E, F thẳng hàng. Nếu M ở giữa cung AB, CD ∥ AB và P không tồn tại; các ý dùng P giả thiết hai đường cắt nhau.
# Câu V · Ghép hai điều kiện để chặn chi phí
Gọi a, b là số xe A, B, nguyên không âm, a ≤ 10 và b ≤ 9. Điều kiện chở người: 4a + 2b ≥ 28, rút thành 2a + b ≥ 14. Điều kiện chở hàng: 0,6a + 1,5b ≥ 9, rút thành 2a + 5b ≥ 30. Chi phí cần giảm là 4a + 3b triệu đồng.
> Tìm cách cộng hai vế trái để được đúng 4a + 3b. Muốn vậy, nhân điều kiện thứ nhất với u, điều kiện thứ hai với v, sao cho 2u + 2v = 4 và u + 5v = 3.
Giải hệ được u = 7/4, v = 1/4. Hai hệ số đều dương nên khi nhân bất phương trình không đổi chiều. Cộng theo vế được 4a + 3b ≥ (7/4)·14 + (1/4)·30 = 32.
Để đạt 32, cần đạt dấu bằng ở cả hai điều kiện. Trừ 2a + b = 14 khỏi 2a + 5b = 30 cho 4b = 16 (b = 4), rồi a = 5. Cả hai số nguyên hợp lệ; chở đúng 28 người, 9 tấn hàng, hết đúng 32 triệu đồng. Vậy thuê 5 xe A và 4 xe B.
# Tự luyện · Newton – Pascal
? Tìm giá trị lớn nhất của 2 + 8/(t + 4) khi t ≥ 0.
? Mỗi hộp giá 28 000 đồng, em có 200 000 đồng. Mua tối đa mấy hộp và vì sao không làm tròn lên?
? Nếu 2a + b ≥ 10 và 2a + 5b ≥ 18, dùng cùng hai trọng số để tìm cận dưới của 4a + 3b.
: Mẫu nhỏ nhất bằng 4 tại t = 0, nên lớn nhất là 2 + 8/4 = 4.
: Mua 7 hộp; 8 hộp hết 224 000 đồng, vượt ngân sách.
: Nhân lần lượt với 7/4 và 1/4 rồi cộng, được 4a + 3b ≥ (7·10 + 18)/4 = 22.`,
  };
})();
