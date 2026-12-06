// Nội dung theo đúng thứ tự câu trong từng mã đề. Mỗi dòng là một đoạn lời giải.
const G9_EXAM_SOLUTIONS = (() => {
  const circleAO = 'Hai bán kính OB, OC vuông góc với các tiếp tuyến tại B, C. Vì ∠ABO = ∠ACO = 90°, bốn điểm nằm trên đường tròn đường kính AO, tâm là trung điểm AO, bán kính AO/2.';
  const axisAO = 'Vì AB = AC và OB = OC, cả A và O thuộc đường trung trực của BC. Do đó AO ⟂ BC tại H.';
  const halfCE = `Muốn chứng minh K chia đôi CE, ta tìm một đoạn thẳng song song với CE đã biết trung điểm. Kéo dài DC cắt tiếp tuyến BA tại L. Vì BD là đường kính nên BC ⟂ CL: tam giác BCL vuông tại C.
Trung điểm cạnh huyền BL cách đều B và C. Mặt khác A thuộc BL và AB = AC (hai tiếp tuyến). Đường trung trực của BC chỉ cắt BL ở một điểm, nên A chính là trung điểm BL.
Bây giờ xét tam giác DBL: CE ∥ BL vì cả hai vuông góc BD. Đường AD cắt CE tại K. Theo Ta-lét, EK/BA = DK/DA = KC/AL. Vì BA = AL nên EK = KC. Điểm cần chứng minh là trung điểm đã xuất hiện nhờ đường phụ CL.`;
  const collinear = `Vì BD là đường kính và B, M, N thẳng hàng, ta biết ngay DN ⟂ BM. Nếu chứng minh được DH cũng vuông góc BM thì hai đường DN, DH phải trùng nhau. Đây là lý do ta chưa cần tính vị trí N.
Kẻ DJ vuông góc đường thẳng OH tại J (nét đứt trên hình). B và D đối xứng qua O nên J là ảnh của H qua O: HJ = 2OH, JD = HB. Gọi s là khoảng cách từ H đến điểm ngoài. Trong tam giác tạo bởi O, B và điểm ngoài, BH là đường cao xuống cạnh huyền, nên HB² = OH·s. Vì M là trung điểm đoạn dài s nên s = 2HM.
Suy ra HB/HM = 2OH/HB = HJ/JD. Trong hai tam giác vuông BHM và HJD, đây là hai tỉ số tang của ∠BMH và ∠HDJ; hai góc nhọn bằng nhau. Vì HM ⟂ JD, suy ra BM ⟂ DH. Vậy D, H, N thẳng hàng.`;
  const commonFraction = `Đặt t = √x để x = t². Tránh mẫu bằng 0: t ≥ 0, t ≠ 2, 3. Với x = 16 ta có t = 4, nên A = (4 − 2)/(4 − 3) = 2.
Chọn mẫu chung t² − 4 = (t − 2)(t + 2). Phân thức có mẫu t − 2 cần nhân cả tử và mẫu với t + 2; phân thức có mẫu t + 2 thì nhân với t − 2. Tử mới của B là t(t + 2) + 3(t − 2) − 9t + 10 = t² − 4t + 4 = (t − 2)².
Khử một nhân tử t − 2 (đã biết khác 0) được B = (t − 2)/(t + 2). Chia cho A là nhân với nghịch đảo: P = [(t − 2)/(t + 2)]·[(t − 3)/(t − 2)] = (t − 3)/(t + 2). Vẫn phải giữ hai giá trị bị loại dù chúng không còn làm mẫu của P bằng 0.`;
  const ngocLamEq = 'Điều kiện x ≠ 1/2, −2. Quy đồng và chuyển vế được 2x(x + 2) − (3 − x) − 3(2x − 1) = 0, tức x(2x − 1) = 0. Loại x = 1/2 do mẫu bằng 0; chỉ còn x = 0.';
  return {
    'ngo-gia-tu-01': `# Câu I
1. Chọn phép thế vì phương trình thứ hai đã cho y theo x. Thay cả cụm 6 − 5x vào chỗ y: x = 2(6 − 5x) − 1 = 11 − 10x. Cộng 10x vào hai vế được 11x = 11 nên x = 1. Thế ngược lại y = 6 − 5·1 = 1; cặp (1;1) thỏa cả hai phương trình.
2. Nhân cả hai vế với 12: 3(x + 3) − 2x < 12, suy ra x < 3.
3. Vì √5 > 1 nên √((1 − √5)²) = √5 − 1. Do đó A = 2√5 − √5 + 2(√5 − 1) = 3√5 − 2.
# Câu II
1. Tại x = 4: A = (4 + 7)/(3·2) = 11/6.
2. Đặt t = √x > 0, t ≠ 3. Mẫu chung là (t − 3)(t + 3). Chú ý 9 − x = −(x − 9): tử số là (t + 1)(t + 3) + 2t(t − 3) − (7t + 3) = 3t(t − 3). Rút gọn được B = 3√x/(√x + 3).
# Câu III
Gọi u, v lần lượt là số dụng cụ theo kế hoạch (không phải số làm được thực tế). Tổng kế hoạch cho u + v = 350. Phần làm thêm của xí nghiệp I là 20% của u, của xí nghiệp II là 10% của v; vì 50 là số làm thêm nên phương trình thứ hai là 0,2u + 0,1v = 50. Trừ 0,1(u + v) = 35 khỏi phương trình thứ hai được 0,1u = 15. Vậy xí nghiệp I làm 150, xí nghiệp II làm 200 dụng cụ theo kế hoạch.
# Câu IV
@figure flight AB là đường bay nghiêng; BH là độ cao 2 000 m, đối diện góc 20° ở A.
1. Ta biết cạnh đối BH và cần cạnh huyền AB, nên dùng sin chứ không dùng tan: sin 20° = BH/AB. Quãng đường bay AB = 2 000/sin 20° ≈ 5 847,6 m.
@figure ngt Nối OB và hạ BH xuống OA. Trên đường nằm ngang, thứ tự các điểm là O, H, I, A.
2a. ${circleAO}
b. ${axisAO} Trong tam giác ABO vuông tại B, BH là đường cao. Hai tam giác OHB và OBA đồng dạng (cùng góc O và mỗi tam giác có một góc vuông). Lập tỉ số OH/OB = OB/OA, rồi nhân chéo: OH·OA = OB² = R².
c. Đặt d = OA > R. Khi đó OH = R²/d < R = OI nên H nằm giữa O và I. Do đó OA·IH = d(R − R²/d) = R(d − R) = OB·IA.
# Câu V
Điều kiện x ≥ −10/3. Chuyển căn sang trái. Để ghép với −2√(3x + 10), ta cần (3x + 10) + 1: đó chính là hai hạng còn thiếu của bình phương (√(3x + 10) − 1)². Tách x² + 9x + 20 = (x² + 6x + 9) + (3x + 10) + 1. Phương trình trở thành (x + 3)² + (√(3x + 10) − 1)² = 0. Cả hai số hạng phải bằng 0; x = −3 thỏa mãn cả hai. Đây là nghiệm duy nhất.`,
    'ai-mo-902': `# Bài I
1. Một tích bằng 0 khi ít nhất một thừa số bằng 0: x = 5 hoặc x = 7.
2. Điều kiện x ≠ 0, −20. Nhân chéo: 60(x + 20) = 90x, suy ra x = 40 (thỏa mãn).
# Bài II
1. Khai triển, khử tích xy ở hai vế, ta được −9x + 4y = 6 và −20x + 5y = 25. Phương trình sau cho y = 4x + 5. Thế vào phương trình đầu: 7x = −14. Vậy (x; y) = (−2; −3).
2. Nhân với 2: 8 − 3x − 2x < 10, tức −5x < 2. Chia cho số âm phải đổi chiều: x > −2/5.
# Bài III
1. Quy ước sơn xong cả nhà là 1 công việc. Gọi u, v là phần nhà từng người sơn được mỗi ngày. Hai người cùng làm 6 ngày xong nghĩa là mỗi ngày làm được 1/6: u + v = 1/6. Làm riêng lần lượt 5 ngày và 4 ngày thì phần đã sơn là 5u + 4v = 7/9. Trừ 4(u + v) = 2/3 khỏi phương trình sau được u = 1/9; v = 1/18. Làm riêng, người thứ nhất cần 9 ngày, người thứ hai cần 18 ngày.
2. Gọi s là quãng đường (km). Thời gian về trừ thời gian đi: s/30 − s/40 = 45/60. Suy ra s = 90 km.
# Bài IV
@figure pasture A là cột buộc dây. Cung EF nối hai vị trí xa nhất trên hai cạnh vườn; bò chỉ đi được trong góc vuông tại A.
1. Vùng bò ăn được là một phần tư hình tròn bán kính 1,5 m. Phần cỏ còn lại: 5² − 3,14·1,5²/4 = 23,23375 m².
@figure aimo CD vuông góc AB tại H. Hai điểm C, D là ảnh gương qua AB, còn F nằm ngay trên trục đối xứng.
2a. OA ⟂ AM, OC ⟂ CM, nên A và C cùng thuộc đường tròn đường kính OM.
b. Đường kính AB vuông góc với dây CD nên C và D đối xứng qua AB. Đối xứng tiếp tuyến FC qua AB cho đường FD (F nằm trên AB); do đó FD ⟂ OD và là tiếp tuyến tại D.
c. Vì MA = MC, OA = OC, OM là trung trực của AC. I là trung điểm AC, O là trung điểm AB, nên OI là đường trung bình của tam giác ABC: BC = 2OI. Đặt h = OH, d = OF. Vì AC > BC, H ở phía B so với O và F nằm ngoài đoạn OB về phía B. Trong tam giác OCF vuông tại C, CH là đường cao nên hd = R². Bởi vậy AF/BF = (d + R)/(d − R) = (R + h)/(R − h) = AH/BH. Nhân chéo được AF·BH = BF·AH.`,
    'ngoc-thuy-t9-g1-901': `# Bài I
1a. Đưa về cùng căn √2: (4 − 6 + 10)√2 = 8√2.
b. Căn của bình phương bằng giá trị tuyệt đối. Vì √3 < 2 nên kết quả là 5 − 6√3 + (2 − √3) = 7 − 7√3.
c. Vì 1/(√2 − 1) = √2 + 1, biểu thức bằng 3 − 2(√2 + 1) + 3√2/2 = 1 − √2/2.
2a. Với x ≥ 2, √(9x − 18) = 3√(x − 2), nên 10√(x − 2) = 10. Suy ra x = 3.
b. Từ −x + 2y = 3 suy ra x = 2y − 3. Thế vào 2x − 3y = −5 được y = 1, x = −1.
c. Nhân với 15: 5(x − 1) + 3(3 − x) ≥ 30. Vậy 2x ≥ 26 hay x ≥ 13.
# Bài II
Gọi u (triệu đồng) là tiền gửi ngân hàng; tiền mua vàng là 250 − u. Chỉ cộng phần lãi, không cộng cả vốn: 0,05u + 0,07(250 − u) = 15. Khai triển: 0,05u + 17,5 − 0,07u = 15, nên 0,02u = 2,5 và u = 125. Kiểm tra: 6,25 triệu tiền lãi ngân hàng cộng 8,75 triệu lãi vàng đúng bằng 15 triệu. Mỗi khoản đầu tư là 125 triệu đồng.
# Bài III
@figure shadow Với góc ở đầu bóng B, BH = 600 m là cạnh kề, AH = 325 m là cạnh đối; AB biểu diễn tia nắng.
1. Vì biết cả hai cạnh góc vuông, dùng tan α = AH/BH = 325/600. Đặt máy tính ở chế độ độ (DEG), lấy tan nghịch đảo của 325/600 rồi làm tròn: α ≈ 28°.
@figure midpoint Đường phụ: kéo dài DC gặp AB tại L. So sánh đoạn nhỏ CE với cạnh BL trong tam giác DBL.
2a. ${circleAO}
b. ${axisAO} Hệ thức lượng trong tam giác vuông ABO cho AH·AO = AB² = AO² − R². Mặt khác AM·AN = (AO − R)(AO + R) = AO² − R², nên hai tích bằng nhau.
c. ${halfCE}
# Bài IV
Điều kiện của căn là x ≥ −1. Để nhận ra bình phương, giữ nguyên x² rồi nhóm phần còn lại: x + 2 − 2√(x + 1) = (x + 1) − 2√(x + 1) + 1. Đây là hằng đẳng thức u² − 2u + 1 với u = √(x + 1). Do đó vế trái là x² + (√(x + 1) − 1)². Tổng hai bình phương bằng 0 chỉ khi x = 0 và √(x + 1) = 1. Vậy x = 0.`,
    'phuc-dong-901': `# Bài I
1. Ta có √20 = 2√5, √45 = 3√5 và √80 = 4√5. Do đó A = (2 + 1 − 3)√5 = 0.
2. Với x ≥ 1, rút √(x − 1) làm nhân tử chung: (2 − 2/4 + 3/2)√(x − 1) = 3. Vậy √(x − 1) = 1, x = 2.
3. Nhân với 22: 11(2 − x) ≤ 2(5x + 4), nên 14 ≤ 21x hay x ≥ 2/3.
# Bài II
1–2. ${commonFraction}
3. Vì t + 2 > 0 nên P < 1/2 tương đương 2(t − 3) < t + 2, tức t < 8. Kết hợp điều kiện: 0 ≤ x < 64, x ≠ 4, 9.
# Bài III
1. Gọi s là quãng đường một chiều (km). Cùng quãng đường, vận tốc nhỏ hơn thì thời gian lớn hơn, nên lấy thời gian về trừ thời gian đi. Đổi 45 phút thành 3/4 giờ: s/12 − s/15 = 3/4. Nhân với 60 được 5s − 4s = 45. Kiểm tra: đi hết 3 giờ, về hết 3 giờ 45 phút; vậy AB = 45 km.
2. Gọi u là giá tivi và v là giá máy giặt (triệu đồng). Có u + v = 28,5; 0,8u + 0,75v = 22. Lấy phương trình sau trừ 0,75 lần phương trình đầu được 0,05u = 0,625. Giá tivi là 12,5 triệu, máy giặt 16 triệu đồng.
# Bài IV
@figure annulus O là tâm đĩa CD. Bán kính ngoài OV = 6 cm, bán kính lỗ OU = 1,5 cm (hình không theo tỉ lệ).
1. Phần cần tính nằm trong đường tròn lớn nhưng không nằm trong lỗ. Vì vậy phải trừ hai diện tích, không lấy bình phương hiệu hai bán kính: 3,14(6² − 1,5²) ≈ 106 cm².
@figure sector Khi OA = 2R, để tìm phần quạt nhỏ COD hãy tìm góc BOC trước, rồi dùng hai tia OB, OD đối nhau.
2a. ${circleAO}
b. ${axisAO} Vì BD là đường kính nên ∠BCD = 90°. Hai đường OA, CD cùng vuông góc với BC nên song song.
c. Khi OA = 2R, cos ∠BOA = OB/OA = 1/2. Do đó ∠BOA = 60°. OA là trục đối xứng của hai tiếp điểm, nên ∠BOC = 120°. Vì OD đối OB, góc nhỏ COD bằng 60°. Diện tích quạt bằng πR²/6.
# Bài V
@figure page Khung trong là phần chữ cố định diện tích, khung ngoài là trang giấy. Mỗi kích thước của trang phải cộng lề ở cả hai phía.
Gọi u, v là chiều ngang và chiều dọc phần chữ; uv = 384. Diện tích giấy là (u + 4)(v + 6) = 408 + 6u + 4v. Vì 6u + 4v ≥ 2√(24uv), diện tích nhỏ nhất khi 6u = 4v. Giải cùng uv = 384 được u = 16, v = 24. Kích thước giấy: ngang 20 cm, dọc 30 cm.`,
    'phuc-dong-902': `# Bài I
1. Đưa các căn về √3: (2 − 2 + 20 − 35)√3 = −15√3.
2. Với x ≥ −3, các căn lần lượt bằng 1, 2, 3 lần √(x + 3). Phương trình là −9√(x + 3) = −18, nên x = 1.
3. Nhân với 21: 7(5 − x) ≤ 3(4x + 9), suy ra x ≥ 8/19.
# Bài II
1. Tại x = 36, A = (3 + 6)/6 = 3/2.
2. Đặt t = √x > 0, t ≠ 3. Ta thực hiện phép cộng trong ngoặc trước, phép chia bên ngoài sau. Vì x − 9 = (t − 3)(t + 3), phân thức 1/(t + 3) phải nhân cả tử và mẫu với t − 3. Tổng trong ngoặc bằng (t² + 3 + t − 3)/(t² − 9) = t(t + 1)/(t² − 9). Chia cho t/(t − 3) được B = (t + 1)/(t + 3).
3. AB = (t + 1)/t > 3/2 khi và chỉ khi t < 2. Vì x nguyên dương, x ∈ {1, 2, 3}.
# Bài III
1. Gọi n là số xe dự định dùng. Sau khi bớt 3 xe vẫn phải còn xe chở hàng, nên n nguyên và n > 3. Tổng 60 tấn không đổi: ban đầu mỗi xe chở 60/n tấn, sau đó mỗi xe chở 60/(n − 3) tấn. Tải mới nhiều hơn tải cũ 1 tấn, nên 60/(n − 3) − 60/n = 1, suy ra n(n − 3) = 180 hay (n − 15)(n + 12) = 0. Đội có 15 xe.
2. Gọi u (triệu đồng) là khoản lãi suất 6%. Có 0,06u + 0,08(800 − u) = 54. Suy ra khoản thứ nhất 500 triệu, khoản thứ hai 300 triệu đồng.
# Bài IV
@figure fan Hai nan biên OA, OB dài 25 cm và tạo góc 130° tại O. Biên cong là cung AB, không phải dây AB.
1. Hình tròn đủ một vòng có góc 360° và diện tích π·25². Quạt chỉ chiếm 130/360 của vòng ấy, nên diện tích bằng 3,14·25²·130/360 ≈ 708,68 cm².
@figure midpoint AD chia đôi CE như thế nào? Kéo dài DC đến L để thấy CE song song với BL, còn A là trung điểm BL.
2a. ${circleAO}
b. ${axisAO} Trong tam giác ABO vuông tại B, BH là đường cao nên AH·AO = AB².
c. ${halfCE}
# Bài V
Gọi a, b là số xe 35 và 50 chỗ. Vừa đủ chỗ nghĩa là 35a + 50b = 645, tức 7a + 10b = 129. Từ chữ số tận cùng, a chia 10 dư 7; vì 0 ≤ a ≤ 18, chỉ có (a;b) = (7;8) hoặc (17;1).
Lưu ý bản in ghi giá xe 50 chỗ là “5 200 00”, thiếu hoặc lệch một chữ số. Nếu hiểu là 5 200 000 đồng/xe, chi phí hai phương án lần lượt là 66,1 và 64,7 triệu đồng: chọn 17 xe nhỏ, 1 xe lớn. Nếu đọc đúng sáu chữ số là 520 000 đồng/xe, chi phí là 28,66 và 60,02 triệu đồng: chọn 7 xe nhỏ, 8 xe lớn.`,
    'phuc-dong-903': `# Bài I
1. Rút các căn về √5: (3 − 2 + 12 − 12)√5 = √5.
2. Với x ≥ 2, phương trình trở thành (1 + 6 − 3)√(x − 2) = 12. Vậy √(x − 2) = 3, x = 11.
3. Nhân với 45: 9(7 − 2x) ≤ 5(2x + 5), suy ra x ≥ 19/14.
# Bài II
1. Tại x = 4, A = 5/[2(2 + 3)] = 1/2.
2. Đặt t = √x > 0, t ≠ 3. Quy đồng B theo t² − 9, tử là t(t + 3) − 6t − 3(t − 3) = (t − 3)², nên B = (t − 3)/(t + 3).
3. P = B/A = t(t − 3)/5. Nhân hai vế với số dương 5 nên không đổi chiều: t² − 3t ≤ 5t − 16. Chuyển tất cả sang trái được t² − 8t + 16 ≤ 0, tức (t − 4)² ≤ 0. Bình phương không thể âm, vì thế nó bắt buộc bằng 0. Chỉ có t = 4, tức x = 16 (không phải x = 4 vì t là căn của x).
# Bài III
1. Gọi n > 0 là số sản phẩm dự định mỗi ngày. Số ngày bằng tổng sản phẩm chia cho năng suất mỗi ngày: dự kiến 400/n, thực tế 400/(n + 20). Thực tế xong sớm nên lấy số ngày dự kiến trừ số ngày thực tế: 400/n − 400/(n + 20) = 1. Do đó (n − 80)(n + 100) = 0. Kế hoạch là 80 sản phẩm/ngày.
2. Gọi u (triệu đồng) là tiền vay ngân hàng A. Có 0,08u + 0,09(600 − u) = 50. Suy ra vay A 400 triệu, vay B 200 triệu đồng.
# Bài IV
@figure annulus OU là bán kính miệng giếng; UV là bề rộng thành. Bán kính ngoài OV bằng OU cộng UV.
1. Bán kính ngoài bằng 0,7 + 0,3 = 1 m. Diện tích thành giếng: 3,14(1² − 0,7²) ≈ 1,6 m².
@figure orthocenter Trong tam giác MQN, lần theo hai đường cao: đường qua N đi qua O, đường qua Q cũng đi qua O.
2a. OA ⟂ MA, OB ⟂ MB nên A, B thuộc đường tròn đường kính OM, tâm là trung điểm OM, bán kính OM/2.
b. MA = MB và OA = OB nên OM là trung trực AB. Trong tam giác vuông OAM, AH là đường cao nên OH·OM = OA² = R².
c. Vì AC là đường kính, BC ⟂ AB, do đó CK ∥ OM. Lại có OK ∥ AM (cùng vuông góc AC). Hai tam giác COK và OAM có các cạnh tương ứng song song và CO = OA, nên OK = AM. Tứ giác OAMK có hai cạnh đối OK và AM song song, bằng nhau nên là hình bình hành. Do đó MK ∥ OA.
Vì sao phải xét tam giác MQN? Mục tiêu MO ⟂ QN chính là nói MO là đường cao thứ ba của tam giác ấy. Hãy xác định giao điểm của hai đường cao còn lại. Trong tam giác MQN, ON ⟂ MQ (vì MQ ∥ OA), còn OQ ⟂ MN (vì OB ⟂ MB). O là trực tâm, nên MO ⟂ QN. Lập luận áp dụng khi hình không suy biến: nếu AM = R thì B = K = N = Q và đường QN không xác định.
# Bài V
Gọi k là số lần giảm 100 nghìn đồng. Doanh thu (triệu đồng) là (2 − 0,1k)(200 + 20k) = 450 − 2(k − 5)². Lớn nhất khi k = 5. Giá tour cần đặt là 1,5 triệu đồng/người; doanh thu khi đó là 450 triệu đồng.`,
    'ngoc-lam-901': `# Bài I
1. √12 − 10√(3/25) + √75 = (2 − 2 + 5)√3 = 5√3.
2. Nhân hai vế với 12: 4(x − 2) − 12x + 60 ≤ 3(x + 4) + 4(2x − 5), tức 60 ≤ 19x. Vậy x ≥ 60/19.
3. ${ngocLamEq}
# Bài II
1. A(25) = (5 + 3)/(5 + 1) = 4/3.
2. Đặt t = √x ≥ 0, t ≠ 3. Mẫu chung là t² − 9, tử là t² + 15 + (t − 3) − 4(t + 3) = t(t − 3), nên B = t/(t + 3).
3. P = AB = t/(t + 1). Muốn P = 1/3 thì 3t = t + 1, tức t = 1/2, x = 1/4.
# Bài III
@figure expanded ABCD là mảnh đất cũ, AEFG là mảnh đất mới. Phần tăng thêm gồm hai dải dọc theo hai cạnh và một góc nhỏ.
Nếu rộng w mét thì dài w + 5. Sau khi tăng, chiều rộng mới là w + 2, chiều dài mới là (w + 5) + 3 = w + 8. Số 91 là phần diện tích tăng chứ không phải diện tích mới, nên lấy mới trừ cũ: (w + 8)(w + 2) − w(w + 5) = 91. Suy ra 5w + 16 = 91, nên rộng 15 m, dài 20 m.
# Bài IV
@figure annulus Nhìn khăn trải phẳng từ trên xuống: OU = 75 cm đến mép bàn; UV = 20 cm là phần khăn dư ra ngoài.
1a. Bán kính mặt bàn là 75 cm. Diện tích 3,14·75² ≈ 17 663 cm².
b. Bán kính khăn là 95 cm. Diện tích phần rủ là 3,14(95² − 75²) = 10 676 cm².
@figure lam901 S là điểm ngoài. Nối BM và DN; kẻ thêm DJ song song BH để so sánh hai tam giác vuông.
2a. Hai góc SAO và SBO đều vuông nên S, A, B, O thuộc đường tròn đường kính SO.
b. Vì SA = SB và OA = OB nên SO là trung trực AB. Vì BD là đường kính, AD ⟂ AB. Do đó AD ∥ SO.
c. ${collinear}
# Bài V
@figure tank Một đáy ABCD và bốn mặt bên cần xây; EFGH là miệng bể nên không cộng thêm một đáy nữa.
Gọi w > 0 là chiều rộng, chiều dài 4w. Chiều cao bể là 400/(4w²) = 100/w². Diện tích cần xây (không có nắp) là 4w² + 2(w + 4w)·100/w² = 4w² + 500/w + 500/w. Tích ba số hạng này không đổi. Theo bất đẳng thức trung bình cộng – trung bình nhân, tổng nhỏ nhất khi 4w² = 500/w. Vậy w³ = 125, chiều rộng tối ưu là 5 m.`,
    'ngoc-lam-902': `# Bài I
1. √18 − 36√(2/9) + √32 = (3 − 12 + 4)√2 = −5√2.
2. Nhân với 20: 4(2x − 1) − 20x + 60 ≤ 10(x + 4) + 5(x − 3), tức 31 ≤ 27x. Vậy x ≥ 31/27.
3. ${ngocLamEq}
# Bài II
1. A(36) = (6 + 2)/6 = 4/3.
2. Đặt t = √x > 0, t ≠ 3. Chú ý 3 − t = −(t − 3). Quy đồng theo t(t − 3), tử là (t + 3)(t − 3) + 7t − (5t − 9) = t(t + 2). Do đó B = (t + 2)/(t − 3).
3. P = A : B = (t − 3)/t. Từ 4(t − 3) = t suy ra t = 4, x = 16.
# Bài III
@figure expanded So sánh hình chữ nhật cũ ABCD với hình mới AEFG: chiều dài tăng 2 m, chiều rộng tăng 3 m.
Gọi chiều rộng là w mét, chiều dài là w + 3. Tăng chiều dài thêm 2 m được w + 5; tăng chiều rộng thêm 3 m được w + 3. Nhân hai kích thước mới rồi trừ diện tích cũ: (w + 5)(w + 3) − w(w + 3) = 100, nên w + 3 = 20. Chiều dài 20 m, chiều rộng 17 m.
# Bài IV
@figure annulus Bàn có đường kính 160 cm nên OU = 80 cm. Cộng thêm đoạn UV = 15 cm để được bán kính khăn OV.
1a. Bán kính bàn là 80 cm; diện tích là 3,14·80² = 20 096 cm².
b. Bán kính khăn là 80 + 15 = 95 cm; phần rủ có diện tích 3,14(95² − 80²) ≈ 8 243 cm².
@figure lam902 A là điểm ngoài, C là tiếp điểm bên dưới. Đường phụ DJ giúp chứng minh DH vuông góc BM mà không cần đo góc.
2a. ${circleAO}
b. ${axisAO} Vì BD là đường kính nên CD ⟂ BC, do đó CD ∥ AO.
c. ${collinear}
# Bài V
@figure diagonal Đường chéo AC chia vườn thành hai tam giác vuông. Độ dài 40 m cố định, nhưng hai cạnh góc vuông có thể thay đổi.
Gọi a, b là hai cạnh; theo Pythagore, a² + b² = 40². Từ (a − b)² ≥ 0 ta có ab ≤ (a² + b²)/2 = 800 m², dấu bằng khi a = b. Chọn hình vuông cạnh 20√2 m, làm tròn khoảng 28 m mỗi chiều.`,
    'ha-dong': `# Bài 1
1a. A = (2 + 1 − 3)√5 = 0.
b. Phân thức đầu bằng √2 vì √6 + √2 = √2(√3 + 1). Nhân liên hợp được 3/(√5 − √2) = √5 + √2. Vậy B = (√5 + 2√2)(√5 − 2√2) = 5 − 8 = −3.
2. Đặt u = √(x − 1) ≥ 0. Phương trình trở thành 2u − 2u/4 + 3u/2 = 3, tức u = 1. Vậy x = 2.
# Bài 2
1–2. ${commonFraction}
3. Vì t + 2 > 0 nên P ≤ −1/4 tương đương 4(t − 3) ≤ −(t + 2), tức t ≤ 2. Các số nguyên tố x ≤ 4 thỏa điều kiện là 2 và 3.
# Bài 3
Gọi n là số vé loại I, còn 575 − n vé loại II. Tính theo nghìn đồng: 100n + 70(575 − n) = 47 750. Suy ra n = 250. Đã bán 250 vé loại I và 325 vé loại II. Có thể kiểm tra nhanh mà không giải lại hệ: nếu cả 575 vé đều là loại II thì chỉ thu 40 250 nghìn đồng; số tiền chênh 7 500 nghìn đồng đúng bằng 250 lần phần chênh 30 nghìn đồng mỗi vé.
# Bài 4
@figure tree A là chỗ ngọn chạm đất, H là gốc cây, B là chỗ gãy. Chiều cao ban đầu là HB + BA, không phải chỉ là HB.
1. Khoảng cách nằm ngang AH = 7,5 m là cạnh kề góc 20°. Từ tan 20° = BH/AH suy ra đoạn thân còn đứng cao 7,5 tan 20°; đoạn gãy là cạnh huyền dài 7,5/cos 20°. Cộng hai đoạn được chiều cao ban đầu khoảng 10,71 m.
@figure hadong H và M đối xứng qua AC, H và D đối xứng qua AB. Đường nét đứt PQ là dây chung của hai đường tròn.
2a. ∠AMC = ∠AHC = 90°, nên A, M, C, H cùng thuộc đường tròn đường kính AC.
b. CM và CH là hai tiếp tuyến từ C nên M và H đối xứng qua AC. Vì AB ⟂ AC và D đối xứng M qua A, D chính là ảnh của H qua trục AB. B nằm trên trục này nên tiếp tuyến BH biến thành tiếp tuyến BD. Mặt khác AC vuông góc MH tại I. Trong tam giác AHC vuông ở H, HI là đường cao nên AI·AC = AH². Trong tam giác ABC vuông ở A, AH² = BH·HC. Vậy hai tích bằng nhau.
c. Vì O và A đều cách đều P, Q nên PQ ⟂ AO. Còn phải chỉ ra DM cũng vuông góc AO. Gọi B′ là ảnh của B qua AC. Khi đó A là trung điểm BB′, O là trung điểm BC. Trong tam giác BB′C, đường trung bình AO song song B′C. Phản chiếu cặp đường vuông góc AH và BC qua AC, ta được AM ⟂ B′C. Vậy DM (cùng đường với AM) cũng vuông góc AO; suy ra PQ ∥ DM.
# Bài 5
@figure garden Phần cần giữ là tam giác BAC. Lấy diện tích cả hình thang MBCN trừ hai tam giác vuông ở hai góc M và N.
Đặt x = MB, y = NC. Hai tam giác vuông AMB và CNA đồng dạng (AB ⟂ AC) nên xy = AM·AN = 4. Diện tích ABC bằng diện tích hình thang MBCN trừ hai tam giác ở hai góc: S = [5(x + y) − 4x − y]/2 = (x + 4y)/2. Vì x + 4y ≥ 2√(4xy) = 8, diện tích nhỏ nhất là 4 m² khi x = 4y. Bố trí MB = 4 m, NC = 1 m.`,
    'cau-dien': `# Bài 1
 a. Rút cùng căn: (8 − 15 + 3)√3 = −4√3.
 b. Vì √(1/3) = √3/3 và 2√3 + √21 = √3(2 + √7), kết quả là 8√3 − 2√3 − √3 = 5√3.
# Bài 2
 a. Với u = √(x + 1) ≥ 0, phương trình là 2u − 6u = u − 15, nên u = 3. Vậy x = 8.
 b. Nhân với 15: 15 + 3(x + 4) < 15x − 5(x + 3), suy ra 42 < 7x, tức x > 6.
# Bài 3 · Biểu thức chứa căn
 a. A(25) = (5 + 2)/(5 − 1) = 7/4.
 b. Đặt t = √x ≥ 0, t ≠ 1. Quy đồng B theo t² − 1, tử số là t² − 3t − 4 + 4(t + 1) = t(t + 1). Vậy B = t/(t − 1).
 c. Q = 2B/A = 2t/(t + 2) = 2 − 4/(t + 2). Với mọi t ≥ 0 thì 0 ≤ Q < 2. Vì 2 là số nguyên tố nhỏ nhất, không có x thỏa mãn.
# Bài 3 · Hai đội công nhân
Gọi t > 0 là số giờ đội thứ nhất làm riêng, đội thứ hai cần t + 6 giờ. Trong một giờ, hai đội lần lượt làm được 1/t và 1/(t + 6) công việc. Cùng làm xong trong 4 giờ nên tổng hai phần ấy bằng 1/4. Không cộng hai thời gian làm riêng: đại lượng cộng được ở đây là năng suất. Nhân 1/t + 1/(t + 6) = 1/4 với 4t(t + 6) được 4(t + 6) + 4t = t(t + 6), tức (t − 6)(t + 4) = 0. Loại t = −4 vì thời gian phải dương. Đội thứ nhất cần 6 giờ, đội thứ hai 12 giờ.
# Bài 4
@figure annulus Đề cho cả hai đường kính. Đổi sang bán kính OU của bàn và OV của khăn trước khi lấy hiệu diện tích.
1a. Bán kính khăn bằng 160/2 = 80 cm, bán kính bàn bằng 108/2 = 54 cm.
b. Diện tích phần rủ là 3,14(80² − 54²) ≈ 10 939,8 cm².
@figure caudien M nằm giữa C và D. Đường BH nằm trên đường kính AB; nối H với C và D để thấy hai góc mà HM cần chia đôi.
2a. Từ C, D kẻ các tiếp tuyến bằng nhau: CA = CM, DB = DM. M nằm giữa C và D nên CD = CM + MD = AC + BD.
b. CO là trung trực của AM vì CA = CM và OA = OM. Do AB là đường kính, MB ⟂ AM, nên OC ∥ MB. Trong tam giác EAB vuông ở A, AM ⟂ EB: hệ thức đường cao cho ME·MB = AM². Trong tam giác AMB vuông ở M, AM² = AH·AB. Vậy hai tích bằng nhau.
c. Vì O là trung điểm AB và OC ∥ BE nên C là trung điểm AE. Tam giác EAB và AMB đồng dạng, cho AE = AB·AM/BM. Suy ra AC = AB·AM/(2BM). Đổi vai A, B trong lập luận này được BD = AB·BM/(2AM). Vậy AC/BD = AM²/BM² = AH/HB (theo hệ thức lượng trong tam giác AMB). Hai tam giác vuông HAC và HBD có AC/AH = BD/HB, nên ∠CHA = ∠DHB. HM ⟂ AB, vì thế hai góc phụ ∠CHM và ∠MHD bằng nhau. HM là tia phân giác cần tìm.
# Bài 5
Gọi x, y lần lượt là kg thịt bò và thịt lợn. Cần 800x + 600y ≥ 900, 200x + 400y ≥ 400, với 0 ≤ x ≤ 1,6 và 0 ≤ y ≤ 1,1. Từ điều kiện protein: x ≥ (900 − 600y)/800. Chi phí (nghìn đồng) thỏa 250x + 160y ≥ 281,25 − 27,5y ≥ 251. Chọn y = 1,1 và x = 0,3: đủ 900 đơn vị protein và 500 đơn vị lipit. Vậy mua 0,3 kg bò và 1,1 kg lợn, hết ít nhất 251 000 đồng.`,
    'trung-vuong': `# Bài I
1. A(16) = (4 − 1)/(4 − 2) = 3/2.
2. Đặt t = √x ≥ 0, t ≠ 1, 2. Quy đồng B theo t² − 1: tử là 3t² + 1 − 2t(t − 1) − (t + 1) = t(t + 1). Suy ra B = t/(t − 1).
3. P = AB = t/(t − 2). Điều kiện |P| − P = 0 tương đương P ≥ 0. Tử bằng 0 khi t = 0; nếu t > 0 thì mẫu phải dương, tức t > 2. Vậy x = 0 hoặc x > 4.
# Bài II
1. Gọi k là số câu đúng. Mỗi câu còn lại (sai hoặc bỏ trống) đều bị trừ điểm nên có 20 − k câu bị trừ. Tổng điểm bằng điểm cộng trừ điểm phạt: 5k − 2(20 − k) = 5k − 40 + 2k = 7k − 40. Để đạt ít nhất 74 điểm cần k ≥ 114/7. Vì số câu là số nguyên nên phải làm tròn lên: 16 câu chỉ được 72 điểm, còn 17 câu được 79 điểm. Đáp số: ít nhất 17 câu.
2. Gọi u, v là thời gian đi 1 km xuôi dòng, ngược dòng (giờ). Có 25u + 15v = 11/4 và 30u + 20v = 7/2. Để khử v, nhân phương trình đầu với 4, phương trình sau với 3: 100u + 60v = 11 và 90u + 60v = 10,5. Trừ hai vế cho 10u = 0,5 nên u = 1/20; thế lại được v = 1/10. Đây là số giờ cho mỗi ki-lô-mét, nên phải lấy nghịch đảo mới được vận tốc. Vận tốc xuôi, ngược là 20 và 10 km/h, nên vận tốc riêng là (20 + 10)/2 = 15 km/h; dòng nước chảy 5 km/h.
# Bài III
@figure pendulum Đầu con lắc đi dọc cung AB. OC thẳng đứng chia góc 30° thành hai phần 15°; D là vị trí dừng, nằm giữa C và B.
1. Cung AB dài 2·3,14·60·30/360 = 31,4 cm.
2. Sau 5 lượt đi và về, con lắc trở lại A, đã đi 314 cm. Còn 339,12 − 314 = 25,12 cm trên đường từ A đến B, tương ứng góc 30°·25,12/31,4 = 24° tính từ OA. Phương thẳng đứng chia đôi góc 30°, nên con lắc lệch 24° − 15° = 9°.
# Bài IV
@figure truong OM là đường trung trực của AC; BC cũng vuông góc AC. D nằm trên tiếp tuyến tại B và I là trung điểm OB.
1. OA ⟂ AM và OC ⟂ CM, nên A và C cùng thuộc đường tròn đường kính OM.
2. Vì MA = MC và OA = OC nên OM ⟂ AC. Vì AB là đường kính nên BC cũng vuông góc AC. Do đó OM ∥ BC. Suy ra ∠BMO = ∠CBE; hai góc nội tiếp CBE và CAE cùng chắn cung CE nên bằng nhau.
3. Chọn A(0;0), O(R;0), B(2R;0), M(0;m). Vì OD ∥ AC ⟂ OM, hệ số góc OD là R/m, nên D(2R; R²/m). Trung điểm I của OB có hoành độ 3R/2. Hệ số góc ID bằng 2R/m, còn MB có hệ số góc −m/(2R). Tích bằng −1 nên MB ⟂ ID.
# Bài V
@figure squares Hai khu ở hai góc đối diện là hình vuông. Diện tích dùng bình phương cạnh, còn tiền hoa tính theo cả bốn cạnh.
Gọi x, y là cạnh hai khu I, II. Có x² + y² = 5 và 1 ≤ x,y ≤ 2. Chi phí (đồng) là 40 000(3x + 7y). Với 1 ≤ t ≤ 2, (t − 1)(t − 2) ≤ 0 nên t² + 2 ≤ 3t. Áp dụng cho x, y và cộng lại: x + y ≥ 3. Do đó 3x + 7y = 3(x + y) + 4y ≥ 13; đạt khi (x;y) = (2;1).
Mặt khác, (x − 1)² + (y − 2)² ≥ 0 cho x + 2y ≤ 5. Suy ra 3x + 7y = 3(x + 2y) + y ≤ 17; đạt khi (x;y) = (1;2). Chi phí từ 520 000 đến 680 000 đồng.`,
    'newton-pascal': `# Câu I
 a. Q(25) = (5 − 3)/2 = 1.
 b. Đặt t = √x ≥ 0, t ≠ 3. Quy đồng được P = [(t + 3) + (t + 15)]/(t² − 9) = 2(t + 9)/(t² − 9). Nhân với Q = (t − 3)/2 được M = (t + 9)/(t + 3).
 c. Viết M = 1 + 6/(t + 3). Vì t ≥ 0 nên M ≤ 3, dấu bằng khi x = 0. Giá trị lớn nhất là 3.
# Câu II
 a. Khi m = 5: x² + 4x − 5 = (x − 1)(x + 5) = 0, cho x = 1 hoặc −5.
 b. Biệt thức thu gọn Δ′ = (m − 3)² − (5 − 2m) = (m − 2)². Có nghiệm kép khi Δ′ = 0, tức m = 2 (nghiệm kép x = 1).
# Câu III
1. Gọi a, b là số đơn trên hai ứng dụng. Có a + b = 70 và 6a + 9b = 480 (phút). Trừ 6 lần phương trình đầu khỏi phương trình sau được 3b = 60. Vậy ứng dụng A có 50 đơn, B có 20 đơn.
2. Sau giảm giá, mỗi hộp tốn 35 000·0,8 = 28 000 đồng. Số hộp nguyên n phải thỏa 28 000n ≤ 500 000, nên nhiều nhất 17 hộp (476 000 đồng).
# Câu IV
@figure annulus Từ tâm O tới mép bàn U là nửa đường kính 1,4 m. Phần khăn rủ UV dài 15 cm, phải đổi sang mét trước khi cộng.
1a. Bán kính khăn bằng 1,4/2 + 0,15 = 0,85 m. Diện tích khăn π·0,85² ≈ 2,27 m².
b. Dùng diện tích chưa làm tròn: 45 000·π·0,85² ≈ 102 141 đồng.
@figure newton Hai đường thẳng đứng qua A, B là các tiếp tuyến song song. Lần theo hai tia từ P: một tia đi qua A, O; tia kia đi qua C, M.
2a. ∠OAC = ∠OMC = 90°, nên A, C, M, O nằm trên đường tròn đường kính OC.
b. Hai cát tuyến PAO và PCM của đường tròn vừa chứng minh cho PA·PO = PC·PM (hai tam giác tạo bởi hai cát tuyến đồng dạng). Vì CA ∥ DB, hai tam giác PCA và PDB đồng dạng, nên PC/PD = CA/DB = CM/DM theo tính chất hai tiếp tuyến. Nhân chéo được CM·DP = CP·DM.
c. Trong tam giác AMF vuông tại M, tâm đường tròn ngoại tiếp nằm trên AF; vì CA = CM và C nằm trên AF, C là trung điểm AF (đường trung trực AM cắt AF đúng tại trung điểm). Tương tự D là trung điểm BE trong tam giác BME vuông ở M. Vậy AF = 2AC và BE = 2BD, nên AF/BE = AC/BD. Từ hai tam giác đồng dạng ở ý b, AC/BD = PA/PB. Suy ra PA/PB = AF/BE. Hai tam giác vuông PAF và PBE có hai cặp cạnh góc vuông tỉ lệ nên đồng dạng. Do đó PF và PE tạo cùng một góc với tia từ P đi qua A và B; F và E ở cùng phía với AB nên hai tia trùng nhau. Vậy E, F, P thẳng hàng. Các ý có P giả thiết CD cắt AB; nếu M là trung điểm cung AB thì hai đường song song và P không tồn tại.
# Câu V
Gọi a, b là số xe A, B, với a, b nguyên, 0 ≤ a ≤ 10, 0 ≤ b ≤ 9. Điều kiện chở người: 4a + 2b ≥ 28; điều kiện chở hàng: 0,6a + 1,5b ≥ 9. Thu gọn thành 2a + b ≥ 14 và 2a + 5b ≥ 30. Ta cần một cận dưới cho chi phí 4a + 3b. Vì cả hai vế trái đều có 2a, trước hết cộng hai điều kiện sẽ được 4a nhưng dư hệ số của b. Thay vì cộng với trọng số 1 và 1, chọn hai trọng số u, v sao cho 2u + 2v = 4 và u + 5v = 3. Giải ra u = 7/4, v = 1/4. Cả hai dương nên khi nhân rồi cộng, chiều bất đẳng thức được giữ nguyên: chi phí 4a + 3b ≥ 32 (triệu đồng). Hai điều kiện đạt bằng khi a = 5, b = 4; đúng giới hạn số xe. Thuê 5 xe A và 4 xe B, hết 32 triệu đồng.`,
  };
})();
