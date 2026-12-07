// Mỗi mã đề là một bài chữa. # là bài lớn, ## là ý nhỏ, > là gợi ý
// chọn cách làm, = là dòng tính, ! là điểm cần nhớ, ? và : là câu tự luyện và đáp án.
const G9_EXAM_SOLUTIONS = (() => {
  const circleAO = `Ở B và C, bán kính vuông góc tiếp tuyến, nên ∠ABO = ∠ACO = 90°. Hai góc vuông này nhìn cùng đoạn AO: B và C cùng nằm trên đường tròn đường kính AO. Tâm của đường tròn mới là trung điểm AO, bán kính AO/2; đừng nhầm với đường tròn tâm O ban đầu.`;
  const axisAO = `Hai tiếp tuyến từ A cho AB = AC. Hai bán kính cho OB = OC. Vậy A và O đều cách đều B, C nên cùng thuộc đường trung trực của BC. Đường AO chính là đường trung trực ấy, do đó AO ⟂ BC tại H.`;
  const halfCE = `> Muốn chứng minh K chia đôi CE, hãy tìm một đoạn song song với CE đã biết trung điểm.
Kéo dài DC cắt tiếp tuyến BA tại L. Vì BD là đường kính nên ∠BCD = 90°, tức tam giác BCL vuông tại C. Trung điểm cạnh huyền BL cách đều B và C. Mặt khác A thuộc BL và AB = AC (hai tiếp tuyến), nên chính A là trung điểm BL: đường trung trực BC chỉ cắt BL ở một điểm.
Xét tam giác DBL: CE ∥ BL vì cả hai vuông góc với BD. Trong tam giác DBA, hai tam giác DEK và DBA đồng dạng, cho EK/BA = DK/DA. Trong tam giác DLA, hai tam giác DCK và DLA đồng dạng, cho KC/AL = DK/DA. Vì BA = AL, hai đoạn EK và KC bằng nhau. Vậy K là trung điểm CE.`;
  const collinear = `> Góc nội tiếp chắn đường kính BD cho DN ⟂ BN. Vì B, M, N thẳng hàng, ta chỉ cần chỉ ra DH ⟂ BM: qua D chỉ có một đường vuông góc với BM.
Kẻ DJ ⟂ OH tại J (nét đứt trên hình). B và D đối xứng qua O nên J là ảnh của H qua O: HJ = 2OH, JD = HB. Trong tam giác vuông tạo bởi O, B và điểm ngoài, BH là đường cao xuống cạnh huyền. Suy ra HB² bằng OH nhân khoảng cách từ H đến điểm ngoài. Vì M là trung điểm của đoạn từ H đến điểm ngoài, khoảng cách ấy bằng 2HM.
Chia hệ thức HB² = 2OH·HM cho HB·HM: HB/HM = 2OH/HB = HJ/JD. Đây là hai tỉ số tang của ∠BMH và ∠HDJ trong hai tam giác vuông BHM và HJD. Hai góc nhọn bằng nhau. Vì HM ⟂ JD, suy ra BM ⟂ DH. Vậy DH trùng DN, tức D, H, N thẳng hàng.`;
  const commonFraction = `## 1) Thay số vào A
Với x = 16, căn bậc hai số học là 4. Thay 4 vào chỗ √x ở cả tử và mẫu: A = (4 − 2)/(4 − 3) = 2.
## 2) Quy đồng để rút gọn B
> Nhìn hai mẫu √x − 2, √x + 2. Tích của chúng là x − 4, đúng bằng mẫu còn lại. Đặt t = √x để thấy rõ các nhân tử; t ≥ 0, t ≠ 2, 3.
Phân thức với mẫu t − 2 cần nhân cả tử lẫn mẫu với t + 2; phân thức với mẫu t + 2 thì nhân với t − 2. Tử chung của B là:
= t(t + 2) + 3(t − 2) − (9t − 10) = t² − 4t + 4 = (t − 2)².
Chia cả tử và mẫu cho nhân tử t − 2 (khác 0), được B = (t − 2)/(t + 2). Vì A cũng khác 0, phép chia B : A là nhân với nghịch đảo của A. Hai nhân tử t − 2 khử được và P = (t − 3)/(t + 2).
! Không khử một số hạng trong tổng. Dù phép rút gọn làm mất mẫu t − 2, vẫn phải loại t = 2 theo đề gốc.`;
  const ngocLamEq = `> Ba mẫu đã có chung các nhân tử 2x − 1 và x + 2. Ghi điều kiện x ≠ 1/2, −2 trước khi nhân để bỏ mẫu.
Nhân với (2x − 1)(x + 2), rồi chuyển mọi hạng tử sang trái:
= 2x(x + 2) − (3 − x) − 3(2x − 1) = 0.
Khai triển: 2x² + 4x − 3 + x − 6x + 3 = 0, tức 2x² − x = 0. Tách x: x(2x − 1) = 0, cho x = 0 hoặc x = 1/2.
! Chỉ nhận x = 0. Giá trị x = 1/2 làm mẫu trong đề gốc bằng 0, dù thỏa phương trình sau khi bỏ mẫu.`;
  return {
    'ai-mo-902': `# Bài I · Giải phương trình
## 1) Dùng tính chất tích bằng 0
> Vế trái đã là tích, vế phải bằng 0. Giữ nguyên dạng tích, đừng khai triển rồi phải phân tích lại.
Từ (−x + 5)(x − 7) = 0 suy ra −x + 5 = 0 hoặc x − 7 = 0. Phương trình thứ nhất cho x = 5, phương trình thứ hai cho x = 7. Với mỗi giá trị, một thừa số bằng 0 nên tích đúng bằng 0.
## 2) Bỏ mẫu sau khi ghi điều kiện
Mẫu x và x + 20 không được bằng 0: loại x = 0, −20. Bây giờ mới nhân hai vế với x(x + 20), được 60(x + 20) = 90x. Khai triển: 60x + 1200 = 90x. Chuyển 60x sang phải rồi chia 30: x = 40.
! Thử lại: 60/40 = 90/60 = 1,5. Không nhận một giá trị chỉ vì nó thỏa phương trình đã nhân bỏ mẫu.
# Bài II · Hệ và bất phương trình
## 1) Nhận ra hai tích xy triệt tiêu
> Nhìn vế phải có 6xy và 4xy. Hãy xem khi nhân ngoặc, vế trái có đúng những tích ấy không.
= (3x + 2)(2y − 3) = 6xy − 9x + 4y − 6.
= (4x + 5)(y − 5) = 4xy − 20x + 5y − 25.
Trừ tích xy tương ứng ở hai vế. Ta còn hệ −9x + 4y = 6 và −20x + 5y = 25. Chia phương trình sau cho 5 để có y = 4x + 5. Thế vào phương trình đầu: −9x + 4(4x + 5) = 6. Do đó 7x + 20 = 6, x = −2. Thế lại được y = −3.
## 2) Đổi chiều ở đúng bước
Nhân với 2 (số dương): 8 − 3x − 2x < 10. Trừ 8 ở cả hai vế, ta được −5x < 2. Bây giờ chia cho −5, số âm, nên phải đổi chiều: x > −2/5.
! Thử x = 0: vế trái đề gốc bằng 4, đúng là nhỏ hơn 5. Mốc x = −2/5 cho dấu bằng nên không lấy.
# Bài III · Lập phương trình từ đại lượng có thể cộng
## 1) Hai người sơn nhà
> Không cộng số ngày làm riêng. Ta cộng phần công việc mỗi người làm được trong cùng một khoảng thời gian.
Quy ước cả ngôi nhà là 1 công việc. Gọi u, v là phần nhà từng người sơn trong một ngày. Cùng làm 6 ngày xong nghĩa là u + v = 1/6. Làm riêng lần lượt 5 ngày và 4 ngày được 5u + 4v = 7/9.
Nhân phương trình thứ nhất với 4 và trừ khỏi phương trình thứ hai. Số hạng 4v mất đi; còn u = 7/9 − 2/3 = 1/9. Sau đó v = 1/6 − 1/9 = 1/18. Người thứ nhất làm 1/9 nhà mỗi ngày nên cần 9 ngày; người thứ hai cần 18 ngày. Kiểm tra: 5/9 + 4/18 đúng bằng 7/9.
## 2) Hai lượt đi và về
Đặt s > 0 là quãng đường (km). Cả hai lượt dài s km, nhưng tốc độ về 30 km/h thấp hơn tốc độ đi 40 km/h. Thời gian về trừ thời gian đi là 45 phút, tức 3/4 giờ:
= s/30 − s/40 = 3/4.
Nhân với 120: 4s − 3s = 90. Vậy AB = 90 km. Kiểm tra: về hết 3 giờ, đi hết 2,25 giờ, chênh đúng 45 phút.
# Bài IV · Quan sát hình trước khi tính hoặc chứng minh
## 1) Diện tích cỏ
@figure pasture A là cột buộc dây. Cung EF nối hai vị trí xa nhất trên hai cạnh vườn.
Dây dài 1,5 m và vườn có cạnh 5 m, nên biên xa của vùng bò tới được là cung tròn bán kính 1,5 m; hai cạnh vườn giới hạn góc 90°. Vùng bò ăn là 90/360 = 1/4 hình tròn. Phần cỏ còn lại: 5² − 3,14·1,5²/4 = 23,23375 m².
@figure aimo CD vuông góc AB tại H, C và D đối xứng qua AB. F nằm ngay trên trục đối xứng.
## 2a) Tìm đường kính của đường tròn mới
MA ⟂ OA và MC ⟂ OC vì bán kính vuông góc tiếp tuyến. Hai góc vuông tại A, C cùng nhìn đoạn OM. Vì vậy A, C nằm trên đường tròn đường kính OM, và bốn điểm A, C, M, O đồng viên.
## 2b) Dùng đối xứng để nhận ra tiếp tuyến
AB qua tâm O và vuông góc CD nên đi qua trung điểm CD. Phản chiếu qua AB đổi C thành D, giữ nguyên O và F. Đường FC vuông góc OC, nên ảnh của nó, FD, vuông góc OD. Vì D thuộc đường tròn, FD là tiếp tuyến tại D.
## 2c) Một hệ thức đường trung bình, một hệ thức tích
MA = MC và OA = OC nên OM là đường trung trực AC. Vậy I là trung điểm AC, còn O là trung điểm AB. Đường OI nối hai trung điểm trong tam giác ABC, nên BC = 2OI.
Muốn chứng minh AF·BH = BF·AH, viết thành AF/BF = AH/BH. Vì AB là đường kính, tam giác ABC vuông tại C. Hệ thức hình chiếu cho AC² = AB·AH và BC² = AB·BH. Do AC > BC, ta có AH > BH, nên H nằm giữa O và B. Tam giác OCF cũng vuông tại C; chân đường cao H nằm giữa O và F. Vậy F thuộc tia OB, và OF·OH = OC². Vì OH < R nên OF > R: F nằm ngoài đường tròn về phía B.
Đặt h = OH và d = OF. Theo thứ tự A, O, H, B, F, ta có AF = d + R, BF = d − R, AH = R + h, BH = R − h. Thay d = R²/h vào (d + R)/(d − R) và chia tử, mẫu cho R/h, được (R + h)/(R − h), đúng bằng AH/BH. Nhân chéo là điều phải chứng minh.
# Tự luyện · Ái Mộ
? Giải (2x − 4)(x + 1) = 0 mà không khai triển.
? Cùng làm 8 ngày xong; người thứ nhất làm 1/12 công việc mỗi ngày. Người thứ hai làm riêng mất bao lâu?
? Muốn chứng minh hai tiếp điểm X, Y của các tiếp tuyến từ P cùng nằm trên một đường tròn với tâm O của đường tròn gốc và điểm P, chọn đường kính nào?
: x = 2 hoặc x = −1; cho từng thừa số bằng 0.
: Năng suất người thứ hai là 1/8 − 1/12 = 1/24 công việc/ngày; cần 24 ngày.
: Chọn OP. Hai góc ∠OXP và ∠OYP đều vuông.`,
    'ngoc-thuy-t9-g1-901': `# Bài I · Tính với căn rồi giải phương trình
## 1a) Gom các căn cùng loại
Tìm số chính phương trong mỗi số dưới căn: 32 = 16·2, 8 = 4·2, 50 = 25·2. Vì vậy biểu thức thành 4√2 − 3·2√2 + 2·5√2 = (4 − 6 + 10)√2 = 8√2. Chỉ cộng các hệ số, không cộng số dưới dấu căn.
## 1b) Chú ý dấu bên trong bình phương
Viết √27 = 3√3. Căn của (√3 − 2)² là |√3 − 2|, không phải luôn bằng √3 − 2. Vì 3 < 4 nên √3 < 2; giá trị tuyệt đối bằng 2 − √3. Kết quả: 5 − 6√3 + (2 − √3) = 7 − 7√3.
## 1c) Dùng biểu thức liên hợp để bỏ căn ở mẫu
Mẫu √2 − 1 gợi thừa số √2 + 1 vì tích của chúng là 2 − 1 = 1. Nhân cả tử và mẫu: 2/(√2 − 1) = 2(√2 + 1). Tương tự, 3/√2 = 3√2/2. Biểu thức trở thành 3 − 2√2 − 2 + 3√2/2 = 1 − √2/2.
## 2a) Đưa cả hai căn về √(x − 2)
Điều kiện là x ≥ 2 vì cả x − 2 và 9(x − 2) phải không âm. Do √(9x − 18) = 3√(x − 2), vế trái là √(x − 2) + 3·3√(x − 2) = 10√(x − 2). Chia cho 10, được √(x − 2) = 1, hay x − 2 = 1. Nhận x = 3; thử lại vế trái là 1 + 3·3 = 10.
## 2b) Thế từ phương trình đơn giản hơn
Từ −x + 2y = 3, chuyển vế được x = 2y − 3. Thay vào phương trình đầu:
= 2(2y − 3) − 3y = −5 ⇒ y − 6 = −5 ⇒ y = 1.
Thế ngược lại x = 2·1 − 3 = −1. Kiểm tra: 2(−1) − 3·1 = −5 và −(−1) + 2·1 = 3.
## 2c) Nhân cả hai vế với 15
15 chia hết cho 3 và 5 và dương, nên bỏ được mẫu mà không đổi chiều. Ta có 5(x − 1) + 3(3 − x) ≥ 30. Khai triển được 5x − 5 + 9 − 3x ≥ 30; thu gọn 2x + 4 ≥ 30. Chia sau khi chuyển 4 sang phải, được x ≥ 13; lấy cả 13 vì dấu là ≥.
# Bài II · Phân biệt vốn và tiền lãi
> Vốn tổng cộng 250 triệu; 15 triệu là lãi. Đừng cộng cả vốn vào phương trình tiền lãi.
Gọi u (triệu đồng) là tiền gửi ngân hàng, với 0 < u < 250. Tiền mua vàng là 250 − u. Lãi ngân hàng bằng 0,05u; lãi từ vàng bằng 0,07(250 − u). Có 0,05u + 0,07(250 − u) = 15.
Khai triển: 0,05u + 17,5 − 0,07u = 15. Đưa hằng số sang phải: −0,02u = −2,5, nên u = 125. Phần còn lại là 125 triệu. Kiểm tra: 6,25 triệu tiền lãi ngân hàng cộng 8,75 triệu lãi vàng đúng 15 triệu.
# Bài III · Đọc hình để chọn định lý
## 1) Góc của tia nắng
@figure shadow Với góc ở đầu bóng B, BH = 600 m là cạnh kề, AH = 325 m là cạnh đối.
Biết cạnh đối và cạnh kề, chọn tan: tan α = AH/BH = 325/600. Muốn tìm góc, dùng tan nghịch đảo ở chế độ độ (DEG), được khoảng 28,44°. Làm tròn đến độ: 28°. Kiểm tra α < 45° vì cạnh đối ngắn hơn cạnh kề.
@figure midpoint Kéo dài DC gặp AB tại L. H là chân đường vuông góc trên AO; M, N là hai giao điểm của tia AO với đường tròn.
## 2a) Bốn điểm cùng thuộc một đường tròn
${circleAO}
## 2b) Chứng minh vuông góc và so sánh hai tích
${axisAO} Vậy BH là đường cao của tam giác vuông ABO. Hai tam giác AHB và ABO đồng dạng (góc A chung, góc vuông tương ứng), cho AH/AB = AB/AO. Suy ra AH·AO = AB². Theo Pythagore, AB² = AO² − R².
Trên tia đi từ A qua O, M nằm trước O và N nằm sau O. Vì OM = ON = R, ta có AM = AO − R, AN = AO + R. Nhân và dùng hiệu hai bình phương: AM·AN = AO² − R². Hai tích bằng nhau vì cùng bằng một biểu thức, không cần tính từng độ dài.
## 2c) Tìm đường phụ để dùng Ta-lét
${halfCE}
# Bài IV · Ghép hai bình phương
> Đừng vội bình phương hai vế. Hãy hỏi: lấy u = √(x + 1) thì đã có đủ ba hạng tử để ghép (u − 1)² chưa?
Với x ≥ −1, viết x + 2 = (x + 1) + 1. Khi đó x + 2 − 2√(x + 1) = u² − 2u + 1 = (u − 1)². Vế trái phương trình là x² + (u − 1)².
Mỗi bình phương không âm. Tổng bằng 0 buộc x = 0 và u = 1. Thử x = 0 cho u = √1 = 1, nên x = 0 là nghiệm duy nhất.
# Tự luyện · Ngọc Thụy
? Rút gọn √18 + |1 − √2|.
? Tháp cao 30 m, bóng dài 30 m. Góc giữa tia nắng và mặt đất bằng bao nhiêu?
? Trong hình câu III.2, nếu AO = 13 cm và R = 5 cm, tìm AM·AN và AB.
: √18 = 3√2, |1 − √2| = √2 − 1; tổng là 4√2 − 1.
: tan α = 30/30 = 1, nên α = 45°.
: AM·AN = (13 − 5)(13 + 5) = 144 cm²; AB = √144 = 12 cm.`,
    'phuc-dong-901': `# Bài I · Rút gọn rồi mới giải
## 1) Đưa mọi căn về √5
20 = 4·5, 45 = 9·5, 80 = 16·5. Lấy căn từng thừa số chính phương: √20 = 2√5, √45 = 3√5, √80 = 4√5. Thay vào: A = (2 + 3/3 − 0,75·4)√5 = 0. Dấu trừ áp dụng cả cho hệ số 0,75·4.
## 2) Đặt u = √(x − 1)
> Ba biểu thức dưới căn đều chứa x − 1. Điều kiện chung là x ≥ 1; chọn u ≥ 0 để giữ dấu của căn.
Vì 4x − 4 = 4(x − 1) và 9x − 9 = 9(x − 1), hai căn sau là 2u và 3u. Phương trình thành 2u − 2u/4 + 3u/2 = 3, tức 3u = 3, nên u = 1. Trả lại x: x − 1 = 1, x = 2. Thử lại các căn lần lượt là 1, 2, 3.
## 3) Bỏ mẫu và cô lập x
Nhân với 22, là bội chung dương của 2 và 11: 11(2 − x) ≤ 2(5x + 4). Khai triển: 22 − 11x ≤ 10x + 8. Cộng 11x rồi trừ 8 ở hai vế được 14 ≤ 21x. Chia 21 dương được x ≥ 2/3; lấy cả mốc vì đề có dấu ≤.
# Bài II · Từ phân thức phức tạp đến bất phương trình đơn giản
${commonFraction}
## 3) Giải theo t rồi trả về x
Vì t + 2 > 0, từ (t − 3)/(t + 2) < 1/2 được 2(t − 3) < t + 2. Chuyển vế: t < 8. Kết hợp t ≥ 0 thì 0 ≤ x = t² < 64. Nhớ loại x = 4 và x = 9 theo điều kiện ban đầu.
# Bài III · Lập phương trình từ chênh lệch
## 1) Cùng quãng đường, khác thời gian
Đặt s > 0 là quãng đường một chiều, tính bằng km. Lượt về chậm hơn nên s/12 − s/15 = 45/60 = 3/4 giờ. Nhân với 60, được 5s − 4s = 45. Vậy AB = 45 km. Kiểm tra: lượt đi 3 giờ, lượt về 3 giờ 45 phút.
## 2) Giá trước và sau giảm
> Giảm 20% nghĩa là trả 80% giá gốc; giảm 25% nghĩa là trả 75%, không phải trả 25%.
Gọi u, v là giá tivi và máy giặt tính bằng triệu đồng. Tổng giá gốc: u + v = 28,5. Tổng sau giảm: 0,8u + 0,75v = 22. Nhân phương trình đầu với 0,75 rồi trừ khỏi phương trình sau để khử v: 0,05u = 22 − 0,75·28,5 = 0,625.
Suy ra u = 12,5 và v = 16. Kiểm tra: thực trả 0,8·12,5 = 10 và 0,75·16 = 12, tổng 22 triệu đồng.
# Bài IV · Vành khuyên và hình quạt
## 1) Trừ hai diện tích, không trừ hai bán kính
@figure annulus OV = 6 cm là bán kính ngoài; OU = 1,5 cm là bán kính lỗ (không theo tỉ lệ).
Vành khuyên là hình tròn lớn bỏ đi hình tròn nhỏ. Diện tích là π·6² − π·1,5² = 3,14·33,75 = 105,975 cm², làm tròn thành 106 cm². Công thức π(6 − 1,5)² sẽ tính diện tích một hình tròn khác, không phải phần vành.
@figure sector Khi OA = 2R, hãy tìm góc BOA trước. Tia OD đối với tia OB.
## 2a) Nhìn hai góc vuông để tìm đường kính
${circleAO}
## 2b) Cùng vuông góc với BC
${axisAO} Mặt khác ∠BCD = 90° vì góc này chắn đường kính BD, nên CD ⟂ BC. Vậy OA ∥ CD.
## 2c) Từ góc ở tâm đến diện tích
Trong tam giác OBA vuông tại B, cos ∠BOA = OB/OA = R/(2R) = 1/2 nên ∠BOA = 60°. Hai tam giác OBA, OCA bằng nhau (cạnh huyền OA chung và OB = OC), nên ∠AOC cũng là 60°. Suy ra góc BOC là 120°.
Vì OB và OD là hai tia đối nhau nên góc nhỏ COD = 180° − 120° = 60°. Hình quạt chiếm 60/360 diện tích cả hình tròn, tức πR²/6.
# Bài V · Tối ưu kích thước trang giấy
@figure page Khung trong có diện tích chữ cố định, khung ngoài là trang giấy có lề ở cả hai phía.
Gọi u, v là chiều ngang và chiều dọc phần chữ; u, v > 0 và uv = 384. Trang giấy rộng u + 4 cm (hai lề 2 cm), dài v + 6 cm (hai lề 3 cm). Khai triển S = (u + 4)(v + 6) = 408 + 6u + 4v.
> Phần 408 là cố định. Hai số 6u và 4v có tích 24uv cố định. Tổng của chúng nhỏ nhất khi bằng nhau: từ (√(6u) − √(4v))² ≥ 0 suy ra 6u + 4v ≥ 2√(24uv).
Dấu bằng khi 6u = 4v, tức v = 3u/2. Thế vào uv = 384 được u² = 256, chọn u = 16 vì độ dài dương. Khi ấy v = 24. Cộng lề trở lại: trang giấy ngang 20 cm, dọc 30 cm.
# Tự luyện · Phúc Đồng 901
? Rút gọn √45 − √20 và nêu vì sao hai căn cộng trừ được.
? Một đĩa bán kính 5 cm có lỗ bán kính 2 cm. Diện tích phần đĩa còn lại là bao nhiêu theo π?
? Khung chữ có diện tích 200 cm²; mỗi lề ngang 1 cm, mỗi lề dọc 2 cm. Nếu khung rộng u, dài v, điều kiện đạt diện tích trang nhỏ nhất là gì?
: 3√5 − 2√5 = √5 vì sau khi tách số chính phương, cả hai đều chứa √5.
: π(5² − 2²) = 21π cm².
: Diện tích trang (u + 2)(v + 4) = 208 + 4u + 2v. Tích (4u)(2v) cố định, nên đạt nhỏ nhất khi 4u = 2v.`,
    'phuc-dong-902': `# Bài I · Cùng một căn và cùng một mẫu
## 1) Tách số chính phương
Các căn √12, √48, √75 lần lượt bằng 2√3, 4√3, 5√3. Giữ nguyên dấu và hệ số ngoài căn: (2 − 2 + 5·4 − 7·5)√3 = −15√3.
## 2) Cô lập căn trước khi bình phương
Với x ≥ −3, đặt u = √(x + 3) ≥ 0. Hai căn √(4x + 12), √(9x + 27) là 2u, 3u. Vế trái thành u + 2u − 4·3u = −9u. Từ −9u = −18 được u = 2, hợp lệ. Do đó x + 3 = 4 và x = 1. Thử lại: 2 + 4 − 4·6 = −18.
## 3) Giải bất phương trình
Nhân với 21 dương, được 7(5 − x) ≤ 3(4x + 9), tức 35 − 7x ≤ 12x + 27. Cộng 7x và trừ 27, ta có 8 ≤ 19x. Vậy x ≥ 8/19.
# Bài II · Làm trong ngoặc trước, rồi mới chia
## 1) Tính A tại x = 36
Vì √36 = 6 và giá trị 36 hợp lệ, thay vào A được (3 + 6)/6 = 3/2.
## 2) Rút gọn B
Đặt t = √x > 0, t ≠ 3. Mẫu x − 9 đổi thành (t − 3)(t + 3). Để cộng trong ngoặc, nhân cả tử và mẫu của 1/(t + 3) với t − 3, nên tử chung là (t² + 3) + (t − 3) = t(t + 1).
Sau đó chia cho t/(t − 3), tức nhân với (t − 3)/t. Chỉ lúc này mới khử t và t − 3; cả hai khác 0 theo điều kiện. Còn lại B = (t + 1)/(t + 3).
## 3) Dùng kết quả rút gọn, không giải theo x ngay
Nhân A và B, khử t + 3 được AB = (t + 1)/t. Điều kiện AB > 3/2 tương đương 2(t + 1) > 3t vì 2t dương. Suy ra 0 < t < 2, tức 0 < x < 4. Các số nguyên cần tìm là 1, 2, 3; cả ba đều khác 9.
# Bài III · Chia đều 60 tấn và chia vốn 800 triệu
## 1) So sánh tải trên mỗi xe
Gọi n là số xe dự kiến, nguyên và n > 3. Mỗi xe ban đầu chở 60/n tấn; khi bớt 3 xe phải chở 60/(n − 3) tấn. Tải mới nhiều hơn tải cũ 1 tấn, nên 60/(n − 3) − 60/n = 1.
Quy đồng vế trái: tử là 60n − 60(n − 3) = 180. Nhân với n(n − 3), được n² − 3n − 180 = 0. Hai số −15 và 12 có tổng −3, tích −180, nên (n − 15)(n + 12) = 0. Nhận n = 15 theo điều kiện. Kiểm tra: 60/12 = 5 tấn, nhiều hơn 60/15 = 4 tấn đúng 1 tấn.
## 2) Tiền lãi, không phải số tiền sau một năm
Gọi u triệu là khoản lãi 6%, thì 800 − u triệu là khoản lãi suất 8%. Tổng lãi: 0,06u + 0,08(800 − u) = 54. Khai triển: 64 − 0,02u = 54. Suy ra u = 500, phần còn lại 300. Kiểm tra lãi: 30 + 24 = 54 triệu.
# Bài IV · Hình quạt và chứng minh trung điểm
## 1) Diện tích quạt
@figure fan Hai nan biên OA, OB dài 25 cm và tạo với nhau góc 130°.
Quạt chiếm 130/360 hình tròn bán kính 25 cm. Vì đề cho π ≈ 3,14, diện tích là 3,14·25²·130/360 ≈ 708,68 cm². Không lấy 130 làm phần trăm và không làm tròn giữa chừng.
@figure midpoint Kéo dài DC đến L để thấy CE song song với BL, còn A là trung điểm BL.
## 2a) Tìm đường kính
${circleAO}
## 2b) Nhìn cặp tam giác đồng dạng
${axisAO} Vậy BH là đường cao của tam giác vuông ABO. Hai tam giác AHB và ABO có chung góc A và mỗi tam giác có một góc vuông nên đồng dạng. Từ AH/AB = AB/AO, nhân chéo được AH·AO = AB².
## 2c) Dùng trung điểm của cạnh lớn
${halfCE}
# Bài V · Xét số xe nguyên và chi phí
Gọi a, b là số xe 35 và 50 chỗ (nguyên không âm). “Vừa đủ” nghĩa là 35a + 50b = 645, không phải ≥. Chia 5: 7a + 10b = 129. Tích 7a có tận cùng 9 nên a có tận cùng 7. Vì a ≤ 18, chỉ có a = 7 hoặc 17. Thế lại được (a;b) = (7;8) hoặc (17;1).
! Bản in ghi giá xe 50 chỗ là “5 200 00”, thiếu hoặc lệch một chữ số. Cần nêu cách đọc giá trước khi chốt phương án.
Nếu hiểu là 5 200 000 đồng/xe: hai chi phí là 7·3,5 + 8·5,2 = 66,1 và 17·3,5 + 5,2 = 64,7 triệu. Chọn 17 xe nhỏ, 1 xe lớn. Nếu đọc theo sáu chữ số là 520 000 đồng/xe: hai giá là 28,66 và 60,02 triệu; lúc đó chọn 7 xe nhỏ, 8 xe lớn.
# Tự luyện · Phúc Đồng 902
? Vì sao phép chia cho t/(t − 3) cần cả t ≠ 0 và t ≠ 3?
? Có 40 tấn hàng, 10 xe chia đều. Nếu bớt 2 xe, mỗi xe chở thêm bao nhiêu?
? Hình quạt 90° bán kính 8 cm chiếm bao nhiêu diện tích theo π?
: t ≠ 3 để số chia xác định; t ≠ 0 để số chia không bằng 0.
: 40/8 − 40/10 = 1 tấn mỗi xe.
: 90/360 · π·8² = 16π cm².`,
    'phuc-dong-903': `# Bài I · Rút gọn trước khi biến đổi
## 1) Nhận ra cùng căn √5
√20 = 2√5, √45 = 3√5, √80 = 4√5. Thay vào rồi cộng các hệ số: (3 − 2 + 4·3 − 3·4)√5 = √5.
## 2) Tìm căn chung
Điều kiện x ≥ 2. Viết 4x − 8 = 4(x − 2) và 9x − 18 = 9(x − 2). Nếu u = √(x − 2), phương trình là u + 3·2u − 3u = 12 nên 4u = 12. Vì u = 3 ≥ 0 nên bình phương được x − 2 = 9, tức x = 11.
## 3) Nhân với bội chung dương
Nhân hai vế với 45: 9(7 − 2x) ≤ 5(2x + 5). Khai triển: 63 − 18x ≤ 10x + 25. Chuyển vế được 38 ≤ 28x, vậy x ≥ 19/14. Dấu không đổi vì nhân 45 và chia 28 đều dương.
# Bài II · Tìm bình phương ẩn trong phân thức
## 1) Thay x = 4
√4 = 2 nên A = 5/[2(2 + 3)] = 1/2. Phải nhân t với cả t + 3 ở mẫu.
## 2) Quy đồng
Đặt t = √x > 0, t ≠ 3. Mẫu chung là t² − 9 = (t − 3)(t + 3). Lần lượt nhân cả tử và mẫu của phân thức đầu với t + 3 và của phân thức cuối với t − 3.
= Tử chung: t(t + 3) − 6t − 3(t − 3) = t² − 6t + 9 = (t − 3)².
Khử t − 3, được B = (t − 3)/(t + 3). Không nhận lại t = 3 sau khi khử.
## 3) Bình phương không âm
P = B/A = t(t − 3)/5. Nhân bất phương trình với 5 dương, được t² − 3t ≤ 5t − 16. Chuyển sang trái: t² − 8t + 16 = (t − 4)² ≤ 0. Vì bình phương luôn không âm, chỉ có thể bằng 0. Vậy t = 4 và x = 16 (không phải x = 4).
# Bài III · Dùng thời gian và tiền lãi
## 1) Dùng thời gian = sản lượng / năng suất
Gọi n là số sản phẩm dự định mỗi ngày, n > 0. Số ngày theo kế hoạch là 400/n; số ngày thực tế là 400/(n + 20). Thực tế xong sớm 1 ngày nên 400/n − 400/(n + 20) = 1.
Quy đồng, tử số chênh 400·20 = 8000, nên n(n + 20) = 8000. Đưa về tích: (n − 80)(n + 100) = 0. Chỉ nhận n = 80. Kiểm tra: kế hoạch 400/80 = 5 ngày; thực tế 400/100 = 4 ngày.
## 2) Phân biệt nợ gốc với tiền lãi
Gọi u triệu là tiền vay ngân hàng A, 600 − u triệu vay ngân hàng B. Lãi năm đầu là 0,08u + 0,09(600 − u) = 50. Khai triển cho 54 − 0,01u = 50, tức u = 400. Vay B 200 triệu. Lãi tương ứng 32 và 18 triệu, đúng tổng 50.
# Bài IV · Nhìn đường phụ để thấy trực tâm
## 1) Thành giếng là vành khuyên
@figure annulus OU là bán kính miệng; OV là bán kính ngoài. Độ dày thành UV chỉ là hiệu hai bán kính.
Bán kính ngoài = 0,7 + 0,3 = 1 m. Lấy hình tròn ngoài trừ miệng: 3,14(1² − 0,7²) = 1,6014 m². Làm tròn đến hàng phần mười: 1,6 m².
@figure orthocenter Trong tam giác MQN, lần theo hai đường cao: đường qua N và đường qua Q cùng đi qua O.
## 2a) Đường tròn đường kính OM
OA ⟂ MA, OB ⟂ MB vì bán kính vuông góc tiếp tuyến. Các góc OAM và OBM cùng vuông nên A, B đều nằm trên đường tròn đường kính OM. Tâm là trung điểm OM, bán kính OM/2.
## 2b) Trung trực và đường cao
MA = MB, OA = OB nên M và O cùng thuộc trung trực của AB. Vậy OM ⟂ AB tại H, và AH là đường cao trong tam giác OAM vuông tại A. Hai tam giác OHA và OAM đồng dạng (góc O chung), cho OH/OA = OA/OM. Nhân chéo: OH·OM = OA² = R².
## 2c) Tìm hai đường cao có sẵn
> Muốn MO ⟂ QN, hãy coi MO là đường cao từ M của tam giác MQN. Nếu chứng minh O nằm trên hai đường cao còn lại, không cần tính góc QN.
Trước hết cần chứng minh MQ ∥ OA. Vì AC là đường kính, BC ⟂ AB; vì OM ⟂ AB, suy ra CK ∥ OM. Lại có OK ∥ AM (cùng vuông góc AC). Hai tam giác COK và OAM đồng dạng do các cạnh tương ứng song song. Vì CO = OA, tỉ số đồng dạng bằng 1, cho OK = AM. Tứ giác OAMK là hình bình hành vì có cặp cạnh đối OK và AM song song, bằng nhau. Vậy MQ cùng phương với MK, song song OA.
Bây giờ ON ⟂ MQ vì ON ⟂ OA, còn OQ ⟂ MN vì OQ nằm trên OB và MN nằm trên tiếp tuyến MB. Vậy O là trực tâm của tam giác MQN; đường MO vuông góc QN. Nếu AM = R thì các điểm B, K, N, Q trùng nhau và đường QN không xác định; chứng minh xét cấu hình không suy biến.
# Bài V · Tìm giá làm doanh thu lớn nhất
Gọi k là số lần giảm 100 nghìn đồng. Giá (triệu đồng) là 2 − 0,1k, số khách là 200 + 20k. Doanh thu bằng giá mỗi người nhân số người, không phải chỉ là giá hay số khách.
= (2 − 0,1k)(200 + 20k) = 400 + 20k − 2k² = 450 − 2(k − 5)².
Vì bị trừ một bình phương không âm, doanh thu không quá 450 triệu. k = 5 là số nguyên hợp lệ và làm phần bị trừ bằng 0. Giá mới là 2 − 0,1·5 = 1,5 triệu/người; 300 người cho đúng 450 triệu.
# Tự luyện · Phúc Đồng 903
? Từ (t − 6)² ≤ 0 và t = √x, tìm x.
? Miệng giếng bán kính 1 m, thành rộng 0,2 m. Viết diện tích thành theo π.
? Doanh thu viết được thành 320 − 5(k − 4)², với k là số nguyên từ 0 đến 10. Chọn k nào và vì sao?
: Bình phương phải bằng 0, t = 6; x = 36.
: π(1,2² − 1²) = 0,44π m².
: k = 4 làm phần bị trừ bằng 0; doanh thu đạt 320.`,
    'ngoc-lam-901': `# Bài I · Giải từng dạng, giữ điều kiện
## 1) Căn của tích và căn của thương
√12 = 2√3, √(3/25) = √3/5 vì √25 = 5, và √75 = 5√3. Thay vào: (2 − 10/5 + 5)√3 = 5√3. Đừng lấy 25 ra nguyên vẹn khỏi căn.
## 2) Nhân cả hai vế với 12
Nhân từng phân thức và cả hai số hạng −x, 5: 4(x − 2) − 12x + 60 ≤ 3(x + 4) + 4(2x − 5). Thu gọn hai vế: −8x + 52 ≤ 11x − 8. Cộng 8x và 8 ở hai vế, được 60 ≤ 19x. Vậy x ≥ 60/19.
## 3) Giải phương trình có mẫu
${ngocLamEq}
# Bài II · Để kết quả ý trước làm ngắn ý sau
## 1) Thay số
√25 = 5, nên A(25) = (5 + 3)/(5 + 1) = 8/6 = 4/3.
## 2) Rút gọn B
Đặt t = √x ≥ 0, t ≠ 3. Mẫu chung là t² − 9 = (t − 3)(t + 3). Hạng tử có mẫu t + 3 phải nhân với t − 3; hạng tử có mẫu t − 3 phải nhân với t + 3. Giữ dấu trừ trước hạng cuối:
= Tử chung: t² + 15 + (t − 3) − 4(t + 3) = t² − 3t = t(t − 3).
Khử t − 3 (khác 0), được B = t/(t + 3). Điều kiện x ≠ 9 không mất đi sau phép rút gọn.
## 3) Dùng cấu trúc tích P
A = (t + 3)/(t + 1) còn B = t/(t + 3), nên P = AB = t/(t + 1). Từ P = 1/3 được 3t = t + 1, rồi t = 1/2. Đây là giá trị của √x, nên x = (1/2)² = 1/4. Thử lại P = (1/2)/(3/2) = 1/3.
# Bài III · Diện tích tăng là diện tích mới trừ cũ
@figure expanded ABCD là mảnh đất cũ, AEFG là mảnh đất mới. Phần tăng gồm hai dải và một góc nhỏ.
Gọi chiều rộng là w mét, w > 0. Chiều dài là w + 5. Kích thước mới là w + 2 và w + 8. Do đó (w + 8)(w + 2) − w(w + 5) = 91.
Khai triển: w² + 10w + 16 − w² − 5w = 91. Hạng w² mất đi, còn 5w = 75. Vậy ban đầu rộng 15 m, dài 20 m. Kiểm tra: 23·17 − 20·15 = 391 − 300 = 91 m².
# Bài IV · Vành khuyên và hình hai tiếp tuyến
## 1a) Diện tích mặt bàn
@figure annulus Khi trải phẳng khăn, OU = 75 cm đến mép bàn; UV = 20 cm là phần khăn dư ra ngoài.
Đường kính bàn 150 cm, nên bán kính 75 cm. Diện tích bàn là 3,14·75² = 17 662,5 cm², làm tròn thành 17 663 cm².
## 1b) Diện tích phần rủ
Bán kính khăn là 75 + 20 = 95 cm. Phần mặt bàn chính là hình tròn bên trong, nên phần rủ là hiệu 3,14(95² − 75²) = 10 676 cm². Dùng số chưa làm tròn của phần a hoặc tính hiệu hai bình phương trực tiếp.
@figure lam901 S là điểm ngoài. Đường phụ DJ giúp so sánh hai tam giác vuông để chứng minh DN và DH trùng nhau.
## 2a) Nhìn đoạn SO dưới góc vuông
SA ⟂ OA, SB ⟂ OB vì là hai tiếp tuyến. Do đó A, B đều nhìn SO dưới góc vuông và thuộc đường tròn đường kính SO. Hai đầu S, O cũng nằm trên đường tròn ấy.
## 2b) Cùng vuông góc AB
SA = SB và OA = OB, nên cả S và O nằm trên trung trực AB. Vậy SO ⟂ AB tại H. Mặt khác ∠BAD = 90° vì BD là đường kính, nên AD ⟂ AB. Suy ra AD ∥ SO.
## 2c) Dùng đường vuông góc duy nhất qua D
${collinear}
# Bài V · Bể không nắp
@figure tank Một đáy ABCD và bốn mặt bên cần xây; EFGH là miệng bể nên không cộng thêm mặt trên.
Gọi w > 0 là chiều rộng, chiều dài 4w, chiều cao h. Thể tích cho 4w²h = 400, suy ra h = 100/w². Diện tích cần xây bằng diện tích đáy cộng hai mặt rộng và hai mặt dài:
= S = 4w² + 2wh + 2·4wh = 4w² + 1000/w.
> Muốn dùng trung bình cộng – trung bình nhân, hãy tách 1000/w thành hai số bằng nhau để tích ba số hạng không còn w.
Tích của 4w², 500/w, 500/w bằng 1 000 000, không đổi. Tổng nhỏ nhất khi cả ba bằng nhau, tức 4w² = 500/w. Suy ra w³ = 125, w = 5 m. Kiểm tra được dài 20 m và cao 4 m, thể tích đúng 400 m³.
# Tự luyện · Ngọc Lâm 901
? Rút gọn (2x − 1)/[(2x − 1)(x + 2)]. Sau rút gọn có được dùng x = 1/2 không?
? Hình chữ nhật 12 m × 8 m, tăng mỗi cạnh 1 m. Diện tích tăng bao nhiêu?
? Trong hình câu IV.2, vì sao không cần tìm tọa độ N để chứng minh D, H, N thẳng hàng?
: Còn 1/(x + 2); vẫn loại x = 1/2 và x = −2 theo đề gốc.
: 13·9 − 12·8 = 21 m².
: Đã biết DN ⟂ BM. Nếu DH ⟂ BM thì hai đường cùng qua D và cùng vuông góc BM nên trùng nhau.`,
    'ngoc-lam-902': `# Bài I · Cẩn thận với hệ số và điều kiện
## 1) Rút về cùng căn √2
18 = 9·2 và 32 = 16·2, nên √18 = 3√2, √32 = 4√2. Vì √(2/9) = √2/3, hạng giữa là −36√2/3 = −12√2. Tổng là (3 − 12 + 4)√2 = −5√2.
## 2) Bỏ mẫu bằng bội chung dương
Nhân với 20, được 4(2x − 1) − 20x + 60 ≤ 10(x + 4) + 5(x − 3). Thu gọn vế trái là −12x + 56; vế phải là 15x + 25. Thêm 12x rồi trừ 25 hai vế được 31 ≤ 27x. Vậy x ≥ 31/27, lấy cả mốc bằng.
## 3) Giải phương trình có mẫu
${ngocLamEq}
# Bài II · Hai mẫu tưởng khác nhưng chỉ lệch dấu
## 1) Thay số đúng vị trí
Tại x = 36, √x = 6. Vậy A = (6 + 2)/6 = 4/3.
## 2) Rút gọn B
> Nhìn 3 − √x và x − 3√x. Đặt t = √x > 0, t ≠ 3, để thấy 3 − t = −(t − 3) và x − 3√x = t(t − 3).
Dấu trừ trước 7/(3 − t) đổi thành dấu cộng trước 7/(t − 3). Quy đồng theo t(t − 3):
= Tử chung: (t + 3)(t − 3) + 7t − (5t − 9) = t² + 2t = t(t + 2).
Khử t vì t > 0. Vậy B = (t + 2)/(t − 3), vẫn giữ điều kiện ban đầu.
## 3) Chia hai phân thức, rồi giải
Tử t + 2 của B dương nên B khác 0. Nhân A với nghịch đảo của B:
= P = [(t + 2)/t] · [(t − 3)/(t + 2)] = (t − 3)/t.
Từ P = 1/4, nhân chéo được 4(t − 3) = t. Do đó 3t = 12, t = 4 hợp lệ, nên x = 16. Kiểm tra (4 − 3)/4 = 1/4.
# Bài III · Hai tích có thừa số chung
@figure expanded ABCD là hình cũ, AEFG là hình mới. Dài tăng 2 m, rộng tăng 3 m.
Chiều rộng cũ là w > 0 mét, chiều dài cũ là w + 3. Sau khi tăng, chiều dài w + 5 và chiều rộng w + 3. Hai diện tích đều chứa thừa số w + 3, nên có thể đặt chung thay vì khai triển:
= (w + 5)(w + 3) − w(w + 3) = 5(w + 3) = 100.
Vậy dài 20 m, rộng 17 m. Thử lại: 22·20 − 20·17 = 100 m².
# Bài IV · Đọc hình và tìm hai đường cùng phương
## 1a) Từ đường kính ra bán kính
@figure annulus OU = 80 cm; UV = 15 cm là phần khăn thêm ngoài mép bàn.
Đường kính bàn 160 cm, bán kính bằng một nửa là 80 cm. Diện tích bàn: 3,14·80² = 20 096 cm².
## 1b) Trừ hai diện tích
Bán kính khăn là 80 + 15 = 95 cm. Vành khuyên có diện tích 3,14(95² − 80²) = 8 242,5 cm², làm tròn thành 8 243 cm². Độ dài 15 chỉ là bề rộng vành, không phải bán kính hình tròn cần tính.
@figure lam902 A là điểm ngoài, C là tiếp điểm bên dưới. DJ là đoạn kẻ thêm, song song BH.
## 2a) Nhận ra đường tròn đường kính AO
${circleAO}
## 2b) Cùng vuông góc với BC
${axisAO} Vì ∠BCD chắn đường kính BD nên ∠BCD = 90°, hay CD ⟂ BC. Vậy CD ∥ AO.
## 2c) Đổi mục tiêu thẳng hàng thành vuông góc
${collinear}
# Bài V · Chọn hình có diện tích lớn nhất
@figure diagonal Đường chéo AC dài 40 m cố định. Hai cạnh góc vuông có thể thay đổi nhưng tổng bình phương không đổi.
Gọi a, b > 0 là hai cạnh. Theo Pythagore, a² + b² = 40². Mục tiêu là làm ab lớn nhất, nên hãy dùng (a − b)² ≥ 0 để đưa ab về biểu thức có a² + b²:
= 2ab ≤ a² + b² = 1600 ⇒ ab ≤ 800 m².
Dấu bằng chỉ khi a = b. Khi đó 2a² = 1600, cạnh chính xác là 20√2 m. Mỗi cạnh khoảng 28 m khi làm tròn theo yêu cầu; không dùng 28 m để suy ngược đường chéo chính xác.
# Tự luyện · Ngọc Lâm 902
? Viết −4/(3 − t) thành phân thức có mẫu t − 3.
? Một khăn bán kính 65 cm phủ bàn bán kính 50 cm. Tính phần rủ theo π.
? Hình chữ nhật đường chéo 10 m có diện tích tối đa bao nhiêu?
: 4/(t − 3), vì mẫu đổi dấu thì dấu trừ bên ngoài đổi thành cộng.
: π(65² − 50²) = 1725π cm².
: Theo 2ab ≤ a² + b² = 100, tối đa 50 m² khi a = b = 5√2 m.`,
    'ha-dong': `# Bài 1 · Liên hợp, hiệu hai bình phương và căn chung
## 1a) Gom về √5
√20 = 2√5, √45 = 3√5 và √80 = 4√5. Thay vào biểu thức: (2 + 3/3 − 0,75·4)√5 = 0.
## 1b) Làm gọn từng phân thức trước
Phân thức đầu có tử √2(√3 + 1), nên bằng √2. Phân thức sau có mẫu √5 − √2: nhân cả tử và mẫu với liên hợp √5 + √2 được 3(√5 + √2)/(5 − 2) = √5 + √2. Cả ngoặc vì vậy là √5 + 2√2.
Nhìn thừa số ngoài: √5 − √8 = √5 − 2√2. Hai thừa số là một tổng và một hiệu của đúng hai số ấy. Dùng hiệu hai bình phương: B = 5 − (2√2)² = −3.
## 2) Đặt căn chung u
Điều kiện x ≥ 1. Với u = √(x − 1), ta có √(4x − 4) = 2u, √(9x − 9) = 3u. Phương trình thành 2u − 2u/4 + 3u/2 = 3, tức 3u = 3. Vì u = 1 không âm, bình phương để tìm x − 1 = 1, cho x = 2. Thử lại: 2 − 2/4 + 3/2 = 3.
# Bài 2 · Giữ điều kiện sau khi rút gọn
${commonFraction}
## 3) Tìm số nguyên tố, không chỉ giải bất phương trình
Vì t + 2 > 0, nhân hai vế P ≤ −1/4 với 4(t + 2), không đổi chiều: 4(t − 3) ≤ −(t + 2). Thu gọn 5t ≤ 10 nên t ≤ 2. Kết hợp t ≥ 0, suy ra 0 ≤ x ≤ 4; x ≠ 4, 9. Trong các số còn lại, 0 và 1 không là số nguyên tố, chỉ nhận x = 2 hoặc x = 3.
# Bài 3 · Phân tích tổng tiền theo hai loại vé
Gọi n là số vé loại I, nguyên và 0 ≤ n ≤ 575. Số vé loại II là 575 − n. Đổi mọi giá về nghìn đồng để tránh nhiều chữ số 0:
= 100n + 70(575 − n) = 47 750.
Khai triển: 30n + 40 250 = 47 750. Có thể hiểu: nếu tất cả là vé loại II thì thu 40 250; mỗi lần thay một vé bằng loại I, tiền tăng 30 nghìn. Chênh 7 500 nghìn nên n = 7 500/30 = 250. Vậy có 250 vé loại I và 325 vé loại II. Nhân lại hai mức giá để kiểm tra tổng 47 750 nghìn.
# Bài 4 · Tỉ số lượng giác và phép đối xứng
## 1) Chiều cao cây là hai đoạn cộng lại
@figure tree A là chỗ ngọn chạm đất; H là gốc; B là chỗ gãy. AH = 7,5 m, góc A là 20°.
Ban đầu thân dài HB + BA. Trong tam giác vuông ABH, AH là cạnh kề góc 20°, BH là đối và AB là huyền. Cho BH dùng tan; cho AB dùng cos:
= BH = 7,5 tan 20°; AB = 7,5/cos 20°.
Tính tổng với máy ở chế độ DEG, được khoảng 10,7111 m; làm tròn cuối cùng thành 10,71 m. Không dùng 7,5 m làm độ dài phần thân gãy vì đó là khoảng cách trên đất.
@figure hadong H và M đối xứng qua AC, H và D đối xứng qua AB. Đường nét đứt PQ là dây chung.
## 2a) Hai góc vuông nhìn AC
CM là tiếp tuyến nên AM ⟂ CM. AH là đường cao nên AH ⟂ HC. Do đó ∠AMC = ∠AHC = 90°. M và H cùng nằm trên đường tròn đường kính AC, cùng với A, C.
## 2b) Phản chiếu tiếp tuyến; tìm đại lượng trung gian AH²
CM và CH là hai tiếp tuyến kẻ từ C vì AH ⟂ CH. Hai cặp độ dài AM = AH và CM = CH cho AC là trung trực MH, nên M là ảnh của H qua AC. Lại có D đối xứng M qua tâm A và AB ⟂ AC, nên D là ảnh của H qua AB. Vì B nằm trên AB, phép đối xứng này biến BH thành BD. Từ BH ⟂ AH suy ra BD ⟂ AD. D nằm trên đường tròn, vậy BD là tiếp tuyến.
Về hệ thức, I là hình chiếu H lên AC. Trong tam giác AHC vuông tại H, hệ thức hình chiếu cho AI·AC = AH². Trong tam giác ABC vuông tại A, hệ thức đường cao cho BH·HC = AH². Hai tích cần chứng minh bằng nhau vì cùng bằng AH².
## 2c) Hai đường cùng vuông góc AO
A và O đều cách đều P, Q vì là tâm hai đường tròn đi qua P, Q. Vậy AO là đường trung trực PQ. Để chứng minh DM ∥ PQ, chỉ cần chỉ ra DM ⟂ AO.
Gọi B′ đối xứng B qua AC. A là trung điểm BB′ và O là trung điểm BC; do đó AO ∥ B′C (đường trung bình tam giác BB′C). Qua đối xứng trục AC, đường AH biến thành AM và BC biến thành B′C. Vì AH ⟂ BC, có AM ⟂ B′C, suy ra DM ⟂ AO. Vậy DM ∥ PQ.
# Bài 5 · Tìm diện tích nhỏ nhất
@figure garden Phần cần giữ là tam giác BAC. Lấy hình thang MBCN trừ hai tam giác vuông ở M và N.
Đặt x = MB > 0, y = NC > 0. Vì AB ⟂ AC và AM thẳng hàng AN, góc BAM và ACN đều phụ với góc CAN nên bằng nhau. Hai tam giác vuông AMB và CNA đồng dạng, cho MB/AN = AM/NC, tức xy = 4.
Hình thang có hai cạnh song song dài x và y, cách nhau 5. Trừ hai tam giác ở hai góc: S = [5(x + y) − 4x − y]/2 = (x + 4y)/2. Tích x·4y = 16 cố định, nên x + 4y ≥ 2√16 = 8, bằng khi x = 4y. Kết hợp xy = 4, được MB = 4 m và NC = 1 m; diện tích nhỏ nhất 4 m². Hình cần có hai cạnh đứng đủ dài để đặt được hai điểm này.
# Tự luyện · Hà Đông
? Rút gọn 3/(√5 + √2) bằng biểu thức liên hợp.
? 100 vé gồm vé 20 nghìn và vé 30 nghìn, thu 2 400 nghìn. Có bao nhiêu vé 30 nghìn?
? Trong tam giác vuông, đường cao chia cạnh huyền thành hai đoạn 4 cm và 9 cm. Tính đường cao.
: 3(√5 − √2)/(5 − 2) = √5 − √2.
: Nếu đều là vé 20 nghìn thì thu 2 000 nghìn. Cần tăng 400 nghìn, mỗi vé loại đắt tăng 10 nghìn, nên có 40 vé loại đắt.
: h² = 4·9 = 36, vậy h = 6 cm.`,
    'cau-dien': `# Bài 1 · Tìm phần chung trước khi cộng trừ
## a) Đưa mọi căn về √3
√48 = 4√3, √75 = 5√3, √27 = 3√3. Giữ nguyên các hệ số và dấu ngoài căn: 2·4√3 − 3·5√3 + 3√3 = (8 − 15 + 3)√3 = −4√3.
## b) Nhận ra tử là tích
Vì √21 = √3·√7, tử của phân thức cuối là √3(2 + √7). Chia cho 2 + √7 được √3. Mặt khác 6√(1/3) = 6√3/3 = 2√3. Vì thế biểu thức bằng 8√3 − 2√3 − √3 = 5√3.
# Bài 2 · Giải phương trình và bất phương trình
## a) Đặt căn chung
Điều kiện x ≥ −1. Đặt u = √(x + 1). Hai căn bên trái tương ứng là 2u và 3u. Phương trình thành 2u − 2·3u = u − 15. Chuyển vế: −5u = −15, cho u = 3. Vì u ≥ 0, bình phương được x + 1 = 9, tức x = 8. Thử lại: 6 − 18 = 3 − 15.
## b) Nhân cả hai vế với 15
15 là bội chung dương của các mẫu. Ta có 15 + 3(x + 4) < 15x − 5(x + 3). Khai triển: 27 + 3x < 10x − 15, tức 42 < 7x. Vậy x > 6, không lấy 6.
# Bài 3 · Phân thức và số nguyên tố
## a) Thay số
Tại x = 25, √x = 5, nên A = (5 + 2)/(5 − 1) = 7/4.
## b) Quy đồng rồi đưa tử thành tích
Đặt t = √x ≥ 0, t ≠ 1. Mẫu x − 1 = (t − 1)(t + 1). Phân thức 4/(t − 1) cần nhân cả tử và mẫu với t + 1. Tử số mới của B là:
= t² − 3t − 4 + 4(t + 1) = t² + t = t(t + 1).
Vì t + 1 > 0, rút được B = t/(t − 1).
## c) So sánh với số nguyên tố nhỏ nhất
A khác 0 vì t + 2 > 0 và t ≠ 1. Khi lấy 2B/A, hai mẫu t − 1 khử nhau, còn Q = 2t/(t + 2). Viết tử 2t = 2(t + 2) − 4: Q = 2 − 4/(t + 2). Vì t + 2 dương, Q luôn nhỏ hơn 2; vì t ≥ 0 nên Q ≥ 0. Số nguyên tố nhỏ nhất là 2, nên không có x thỏa mãn. Không cần thử từng số nguyên x.
# Bài 3 · Hai đội cùng làm
> Tổng thời gian của hai đội không bằng 4 giờ. Điều cộng được là phần công việc mỗi đội làm trong một giờ.
Gọi t > 0 là số giờ đội thứ nhất làm riêng. Đội thứ hai cần t + 6 giờ. Một giờ hai đội làm được 1/t + 1/(t + 6) công việc, và cùng làm 4 giờ xong nên tổng này bằng 1/4.
Nhân với 4t(t + 6): 4(t + 6) + 4t = t(t + 6). Chuyển vế được t² − 2t − 24 = (t − 6)(t + 4) = 0. Loại t = −4; đội thứ nhất cần 6 giờ, đội thứ hai 12 giờ. Kiểm tra: 1/6 + 1/12 = 1/4.
# Bài 4 · Từ diện tích tròn đến chứng minh phân giác
## 1a) Đổi đường kính ra bán kính
@figure annulus OU là bán kính bàn, OV là bán kính khăn.
Khăn có bán kính 160/2 = 80 cm; bàn có bán kính 108/2 = 54 cm. Bán kính đo từ tâm đến mép chứ không đo ngang cả hình.
## 1b) Lấy hình tròn lớn trừ nhỏ
Diện tích phần rủ là 3,14(80² − 54²) = 10 939,76 cm². Làm tròn đến hàng phần mười: 10 939,8 cm².
@figure caudien M nằm giữa C và D. Nối H với C và D để thấy hai góc mà HM cần chia đôi.
## 2a) Đổi các đoạn tiếp tuyến về đoạn cần dùng
Từ C, hai tiếp tuyến CA, CM bằng nhau. Từ D, DB = DM. Vì M nằm giữa C và D, CD = CM + MD = AC + BD.
## 2b) Cùng vuông góc AM; hai tích cùng bằng AM²
Từ CA = CM và OA = OM, cả C và O thuộc trung trực AM, nên CO ⟂ AM. Vì AB là đường kính, ∠AMB vuông nên MB ⟂ AM. Do đó OC ∥ MB.
Trong tam giác EAB vuông ở A, AM là đường cao xuống EB, cho ME·MB = AM². Trong tam giác AMB vuông ở M, MH là đường cao xuống AB, cho AH·AB = AM² (định lý hình chiếu đối với cạnh AM). Vậy ME·MB = AH·AB.
## 2c) Dùng hai góc phụ để chứng minh phân giác
> HM vuông góc với AB. Nếu ∠CHA = ∠DHB, trừ từng góc ấy khỏi 90° sẽ được ∠CHM = ∠MHD. Vậy hãy so sánh hai tỉ số tang AC/AH và BD/HB.
Vì O là trung điểm AB, OC ∥ BE nên C là trung điểm AE theo định lý đường trung bình đảo. Hai tam giác vuông EAB và AMB có chung góc B (BE cùng tia BM), nên AE/AM = AB/BM. Suy ra AC = AE/2 = AB·AM/(2BM).
Đổi vai A và B: đường AM cắt tiếp tuyến tại B ở một điểm mới; OD ∥ AM vì OD là trung trực BM. Lập luận trung điểm và đồng dạng tương tự cho BD = AB·BM/(2AM). Vậy AC/BD = AM²/BM². Do AM² = AH·AB và BM² = BH·AB, tỉ số bằng AH/BH.
Nhân chéo rồi đổi mẫu cho AC/AH = BD/BH. Hai góc nhọn ∠CHA và ∠DHB có tang bằng nhau nên bằng nhau. Lấy hai góc phụ cho ∠CHM = ∠MHD, tức HM là tia phân giác.
# Bài 5 · Tìm cận dưới của chi phí rồi kiểm tra có đạt được không
Gọi x, y lần lượt là kg thịt bò và thịt lợn; 0 ≤ x ≤ 1,6 và 0 ≤ y ≤ 1,1. Điều kiện protein là 800x + 600y ≥ 900; điều kiện lipit là 200x + 400y ≥ 400. Chi phí (nghìn đồng) là C = 250x + 160y.
> Trước hết dùng một điều kiện để chặn chi phí. Sau khi tìm được phương án đạt cận, phải thử cả điều kiện còn lại.
Từ điều kiện protein, x ≥ (900 − 600y)/800. Nhân với 250 dương rồi cộng 160y, được C ≥ 281,25 − 27,5y. Vì hệ số trước y âm, y càng lớn thì cận càng nhỏ. Với y ≤ 1,1, ta có C ≥ 281,25 − 27,5·1,1 = 251.
Chọn y = 1,1 và x = 0,3. Lượng protein là 240 + 660 = 900; lipit là 60 + 440 = 500 ≥ 400. Các giới hạn khối lượng đều đúng. Chi phí đạt 251 nghìn đồng nên thực sự là nhỏ nhất, không chỉ là một cận dưới.
# Tự luyện · Cầu Diễn
? Tại sao 3t/(t + 1) < 3 với mọi t ≥ 0?
? Hai đội có năng suất 1/8 và 1/24 công việc mỗi giờ. Cùng làm thì xong trong bao lâu?
? Từ một điểm C ngoài đường tròn, biết một tiếp tuyến CA = 5 cm. Độ dài tiếp tuyến còn lại CM là bao nhiêu?
: 3t/(t + 1) = 3 − 3/(t + 1), số bị trừ dương.
: Năng suất chung 1/8 + 1/24 = 1/6, nên cần 6 giờ.
: CM = CA = 5 cm vì hai tiếp tuyến kẻ từ cùng một điểm có độ dài bằng nhau.`,
    'trung-vuong': `# Bài I · Rút gọn rồi xét dấu
## 1) Tính A tại x = 16
√16 = 4, mẫu 4 − 2 khác 0. Thay vào A được (4 − 1)/(4 − 2) = 3/2.
## 2) Quy đồng B theo hiệu hai bình phương
Đặt t = √x ≥ 0, t ≠ 1, 2. Vì x − 1 = (t − 1)(t + 1), nhân cả tử và mẫu của phân thức thứ hai với t − 1; của phân thức cuối với t + 1. Giữ dấu trừ trước cả hai tử:
= 3t² + 1 − 2t(t − 1) − (t + 1) = t² + t = t(t + 1).
Khử t + 1, được B = t/(t − 1). Giữ điều kiện t ≠ 1, 2.
## 3) Dùng định nghĩa giá trị tuyệt đối
P = AB = t/(t − 2). Khi P ≥ 0, |P| − P = P − P = 0. Khi P < 0, |P| − P = −2P > 0. Vậy chỉ cần tìm P ≥ 0.
Nếu t = 0 thì P = 0. Nếu t > 0 thì tử dương, nên mẫu phải dương, tức t > 2. Kết luận x = 0 hoặc x > 4. Đừng bỏ trường hợp tử bằng 0.
# Bài II · Biểu diễn dữ kiện bằng ẩn phù hợp
## 1) Điểm cộng trừ sau 20 câu
Gọi k là số câu đúng, nguyên từ 0 đến 20. Có 20 − k câu sai hoặc bỏ trống, mỗi câu bị trừ 2. Tổng điểm là 5k − 2(20 − k) = 7k − 40. Để đạt ít nhất 74 điểm, cần 7k ≥ 114.
114/7 nằm giữa 16 và 17. Phải làm tròn lên vì số câu nguyên và đề hỏi ít nhất. Thử: 16 câu được 72 điểm; 17 câu được 79 điểm. Đáp số 17 câu.
## 2) Từ thời gian mỗi ki-lô-mét đến vận tốc dòng nước
> Nếu gọi tốc độ là ẩn ngay, chúng sẽ nằm ở mẫu của nhiều phân thức. Gọi u, v là số giờ đi 1 km xuôi dòng và ngược dòng sẽ cho một hệ bậc nhất.
Tuyến đầu: 25u + 15v = 11/4 vì 2 giờ 45 phút là 11/4 giờ. Tuyến hai: 30u + 20v = 7/2. Nhân phương trình đầu với 4, phương trình sau với 3: 100u + 60v = 11 và 90u + 60v = 10,5. Trừ hai phương trình cho 10u = 0,5 nên u = 1/20. Thế vào phương trình đầu được 15v = 11/4 − 25/20 = 1,5, nên v = 1/10.
Lấy nghịch đảo để đổi giờ/km thành km/giờ: xuôi dòng 20 km/h, ngược dòng 10 km/h. Một tốc độ bằng vận tốc riêng cộng vận tốc nước, tốc độ kia bằng hiệu. Trung bình hai số là 15 km/h; nửa hiệu là 5 km/h, tốc độ nước.
# Bài III · Tách quãng đường thành lượt đi-về và đoạn dư
@figure pendulum Đầu con lắc đi dọc cung AB. OC thẳng đứng chia góc 30° thành hai phần 15°. D là nơi con lắc dừng.
## 1) Tìm độ dài một cung
Góc AOB là 30°, chiếm 30/360 đường tròn. Với bán kính 60 cm, cung AB dài 2·3,14·60·30/360 = 31,4 cm.
## 2) Xác định điểm đầu khi còn đoạn dư
Một lượt A → B → A dài 2·31,4 = 62,8 cm. Năm lượt dài 314 cm; sáu lượt dài 376,8 cm, vượt quãng đường đã đi 339,12 cm. Vậy sau năm lượt, con lắc xuất phát tiếp từ A, đi thêm 339,12 − 314 = 25,12 cm về phía B.
Cùng bán kính, độ dài cung tỉ lệ góc ở tâm. Góc AOD bằng 30°·25,12/31,4 = 24°. Đề hỏi so với phương thẳng đứng OC chứ không phải OA, nên góc cần tìm là 24° − 15° = 9°.
# Bài IV · Dùng vuông góc để tìm song song và góc bằng nhau
@figure truong OM là đường trung trực của AC; BC cũng vuông góc AC. D nằm trên tiếp tuyến tại B, I là trung điểm OB.
## 1) Tìm đường kính của đường tròn qua A, C
OA ⟂ AM và OC ⟂ CM. Vậy A và C cùng nhìn đoạn OM dưới góc vuông, nên A, C, O, M nằm trên đường tròn đường kính OM.
## 2) Tìm cặp góc qua đường song song và cung CE
MA = MC, OA = OC, nên OM là trung trực AC. Mặt khác ∠ACB = 90° vì AB là đường kính. OM và BC cùng vuông góc AC nên song song. Vì B, E, M thẳng hàng và OM ∥ BC, suy ra ∠BMO = ∠CBE (hai cặp tia tương ứng ngược chiều nhau). Hai góc CBE và CAE là góc nội tiếp của đường tròn (O) cùng chắn cung CE, nên bằng nhau.
## 3) Tọa độ giúp kiểm tra hai phương vuông góc
Chọn AB làm trục ngang và AM làm phương đứng: A(0;0), O(R;0), B(2R;0), M(0;m). Vì OD ∥ AC và AC ⟂ OM, hệ số góc OD là R/m, nghịch đảo đối dấu của hệ số góc OM là −m/R.
D nằm trên tiếp tuyến đứng tại B, hoành độ 2R. Từ O đến D tăng hoành độ R, nên độ cao D là R·R/m = R²/m. I là trung điểm OB nên hoành độ 3R/2. Từ I đến D, bước ngang là R/2, bước đứng là R²/m, nên hệ số góc ID = 2R/m. Hệ số góc MB = −m/(2R). Tích bằng −1, do đó MB ⟂ ID.
# Bài V · Chứng minh cả giá thấp nhất và cao nhất
@figure squares Hai khu ở hai góc đối diện là hình vuông. Diện tích dùng bình phương cạnh, còn tiền hoa tính theo bốn cạnh.
Gọi x, y là hai cạnh. Điều kiện diện tích cho x² + y² = 5, x ≥ 1, y ≥ 1. Vì mỗi bình phương ít nhất 1, bình phương kia không quá 4, nên x, y ∈ [1;2]. Tiền hoa là 120 000x + 280 000y = 40 000(3x + 7y) đồng. Ta cần chặn 3x + 7y theo hai chiều và kiểm tra dấu bằng.
## Cận dưới
Với 1 ≤ t ≤ 2, tích (t − 1)(t − 2) không dương. Khai triển cho t² + 2 ≤ 3t. Áp dụng cho x, y rồi cộng: 5 + 4 ≤ 3(x + y), nên x + y ≥ 3. Do đó 3x + 7y = 3(x + y) + 4y ≥ 9 + 4 = 13. Cặp (2;1) thỏa điều kiện và đạt đúng 13.
## Cận trên
Vì (x − 1)² + (y − 2)² ≥ 0, khai triển và thay x² + y² = 5 được 10 − 2x − 4y ≥ 0, tức x + 2y ≤ 5. Vậy 3x + 7y = 3(x + 2y) + y ≤ 15 + 2 = 17. Cặp (1;2) đạt đúng 17. Nhân lại với 40 000: từ 520 000 đến 680 000 đồng.
# Tự luyện · Trưng Vương
? Giải |u| − u = 0 theo u. Vì sao không phải chỉ có u = 0?
? Vận tốc xuôi 18 và ngược 12 km/h. Tìm tốc độ riêng và tốc độ dòng nước.
? Một cung 40° dài 12 cm. Một cung 10° trên cùng đường tròn dài bao nhiêu?
: Mọi u ≥ 0 đều thỏa vì khi đó |u| = u.
: Lấy nửa tổng và nửa hiệu: 15 km/h và 3 km/h.
: Góc còn một phần tư, nên cung dài 3 cm.`,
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
