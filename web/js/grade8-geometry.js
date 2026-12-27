// Existing numbers are site IDs, not textbook page numbers. New topics follow
// the prerequisites inside the chapter without moving any previously saved quiz.
const G8_GEOMETRY = (() => {
  const mc=(prompt,choices,correct,hint,explain)=>({type:'mc',prompt,choices,correct,hint,explain});
  const num=(prompt,answer,hint,explain)=>({type:'num',prompt,answer,hint,explain});
  const r=String.raw;
  const chapter=ch=>(n,title,summary,concept,question,hint,steps,check,practice,exercises) => {
    const lesson=studyLesson(8,exercises,g8Figure,n,ch,title,summary,concept,question,hint,steps,check);
    lesson.extra=practice;
    return lesson;
  };
  const unit=chapter(3), thales=chapter(4);
  return [
    unit(9,'Tứ giác và tổng các góc',
      'Vì sao chỉ cần biết ba góc của một tứ giác lồi là tìm được góc còn lại?',
      `<p>Nối bốn điểm theo thứ tự A, B, C, D rồi trở về A, không để hai cạnh không kề nhau cắt nhau và không để ba đỉnh thẳng hàng. Ta được tứ giác ABCD. Cạnh AB đối diện CD; AC và BD là hai đường chéo.</p>
       <p>Với <strong>tứ giác lồi</strong>, hai đỉnh còn lại nằm cùng một phía đối với đường thẳng chứa mỗi cạnh. Đường chéo AC nằm trong hình. Hai tam giác ABC và ACD có tổng các góc là 180° mỗi tam giác. Ghép lại, tổng bốn góc của tứ giác bằng <strong>360°</strong>.</p>`,
      'Tứ giác lồi ABCD có góc A bằng 85°, góc D bằng 110°. Góc B gấp đôi góc C. Tìm hai góc còn thiếu.',
      'Tính tổng hai góc B và C trước, rồi chia theo số phần bằng nhau.',
      ['A và D đã chiếm 85° + 110° = 195°. Hai góc còn lại có tổng 165°.','Góc C là một phần, góc B là hai phần, tổng cộng ba phần.','Góc C bằng 165° : 3 = 55°. Góc B bằng 2 × 55° = 110°.'],
      'Bốn góc đều nhỏ hơn 180°, tổng là 85° + 110° + 55° + 110° = 360°.',
      [['Có thể vẽ tứ giác lồi có ba góc 40°, 65°, 70° không?', 'Không. Góc còn lại phải bằng 185°, lớn hơn 180°.'],['Một đường chéo có phải là cạnh của tứ giác không?', 'Không. Nó nối hai đỉnh không kề nhau, ví dụ A và C.']],[
        num('Ba góc của tứ giác lồi bằng 75°, 105°, 90°. Góc thứ tư bằng bao nhiêu độ?',90,'Lấy tổng bốn góc trừ đi tổng ba góc đã biết.','360° − 270° = 90°.'),
        mc('Đoạn nào là đường chéo của tứ giác ABCD?', ['AB','BC','BD','DA'],2,'Chọn hai đỉnh không kề nhau.','B kề A và C, không kề D, nên BD là đường chéo.'),
        num('Các góc lần lượt là 2x, 3x, x, 4x (độ). Tìm x.',36,'Cộng bốn hệ số của x.','10x = 360 nên x = 36. Góc lớn nhất là 144°.'),
        num('Hai góc bằng nhau, hai góc còn lại bằng 50° và 130°. Mỗi góc chưa biết bằng bao nhiêu độ?',90,'Tìm tổng của hai góc bằng nhau trước.', 'Tổng còn lại là 180°. Chia đôi được 90°.'),
        num('Góc D bằng bao nhiêu độ nếu ba góc A, B, C lần lượt là 85°, 95°, 100°?',80,'Gom 85° với 95°.','A và B có tổng 180°, vậy D = 180° − 100° = 80°.'),
        mc('Bộ nào KHÔNG thể là bốn góc của tứ giác lồi?', ['80°, 100°, 95°, 85°','40°, 50°, 70°, 200°','90°, 90°, 90°, 90°','60°, 80°, 100°, 120°'],1,'Ngoài tổng số đo, kiểm tra riêng từng góc.','Góc 200° lớn hơn 180°, trái với tính lồi dù tổng vẫn là 360°.'),
      ]),
    unit(10,'Hình thang và hình thang cân',
      'Hai đáy song song cho cặp góc bù nhau. Hình thang cân còn có hai góc kề cùng một đáy bằng nhau.',
      r`<p>Hình thang là tứ giác có hai cạnh đối song song. Chọn \(AB\parallel CD\) làm hai đáy, AD và BC là hai cạnh bên. Vì A, D là hai góc trong cùng phía theo AD nên chúng bù nhau; B, C cũng vậy.</p>
        <p>Hình thang <strong>cân</strong> khi hai góc kề một đáy bằng nhau. Hai cạnh bên bằng nhau, hai đường chéo bằng nhau. Ngược lại, một <em>hình thang</em> có hai đường chéo bằng nhau là hình thang cân.</p>
        <p>Với hai đáy khác nhau, hạ hai đường vuông góc từ hai đầu đáy nhỏ xuống đáy lớn. Hai tam giác vuông ở hai bên có góc ở đáy bằng nhau và chiều cao bằng nhau nên bằng nhau. Nhờ vậy hai cạnh bên bằng nhau. Hai tam giác ABC và BAD bằng nhau theo cạnh – góc – cạnh (AB chung, hai góc kề AB bằng nhau, BC = AD), suy ra AC = BD.</p>`,
      'Cho hình thang cân ABCD, AB ∥ CD, góc A bằng 116°. Tính B, C, D và giải thích vì sao không thể chỉ dùng AD = BC để nhận biết hình thang cân.',
      'Đánh dấu cặp góc kề đáy AB. Sau đó lần theo cạnh BC đến đáy kia.',
      ['Góc B cùng kề đáy AB với A nên cũng bằng 116°.','Góc C bằng 180° − 116° = 64°. Góc D bằng C vì chúng cùng kề CD.','Theo định nghĩa có ít nhất một cặp cạnh đối song song, hình bình hành xiên cũng là hình thang. Nó có AD = BC nhưng hai góc kề AB không bằng nhau.'],
      '116° + 116° + 64° + 64° = 360°. Hai góc cùng kề đáy thì bằng nhau; hai góc theo một cạnh bên thì bù nhau.',
      [['Mở rộng: đoạn nối trung điểm hai cạnh bên bằng nửa tổng hai đáy. Nếu hai đáy dài 15 và 9 cm, đoạn này dài bao nhiêu?', '(15 + 9) : 2 = 12 cm. Có thể chứng minh bằng cách kẻ đường chéo, dùng đường trung bình của từng tam giác.']],[
        num('AB ∥ CD. Biết góc A bằng 78°. Góc D bằng bao nhiêu độ?',102,'Xét đường cắt AD.','Hai góc trong cùng phía có tổng 180° nên D bằng 102°.'),
        num('Hình thang cân ABCD, AB ∥ CD. Góc C bằng 64°. Góc D bằng bao nhiêu độ?',64,'Xem C và D cùng kề đáy nào.','C và D kề đáy CD nên bằng nhau.'),
        mc('Dữ kiện nào đủ để hình thang ABCD có AB ∥ CD là hình thang cân?', ['AD ∥ BC','AB = CD','AB = AD','AC = BD'],3,'Phân biệt cạnh bên và đường chéo.','Hai đường chéo bằng nhau là dấu hiệu nhận biết hình thang cân.'),
        num('Hình thang cân ABCD có AC = 13 cm. BD dài mấy cm?',13,'So sánh hai đường chéo.','Hai đường chéo bằng nhau, nên BD = 13 cm.'),
        num('AB ∥ CD, hình thang cân có góc A gấp đôi góc C. Góc C bằng bao nhiêu độ?',60,'Dùng A = B và B + C = 180°.','B gấp đôi C, do đó ba lần góc C bằng 180°.'),
        mc('Trong hình thang có đáy AB và CD, cặp góc nào luôn bù nhau?', ['A và B','B và C','A và C','C và D'],1,'Tìm một cặp góc theo cùng cạnh bên.','BC cắt hai đáy song song nên B và C bù nhau.'),
      ]),
    unit(11,'Hình bình hành',
      'Muốn nhận ra hình bình hành, hãy tìm hai cặp cạnh đối song song hoặc một trung điểm chung của hai đường chéo.',
      r`<p>Hình bình hành có \(AB\parallel CD\) và \(AD\parallel BC\). Hai góc kề bù nhau nên hai góc đối bằng nhau. Kẻ AC, dùng hai cặp góc so le trong và cạnh chung AC, ta được hai tam giác ABC và CDA bằng nhau. Do đó AB = CD và BC = DA.</p>
        <p>Hai đường chéo cắt nhau tại O. Tam giác AOB và COD bằng nhau theo góc – cạnh – góc (AB = CD, hai cặp góc so le trong). Vậy OA = OC, OB = OD. <strong>Không suy ra OA = OB.</strong></p>
        <p>Chiều ngược lại cũng đúng: nếu hai đường chéo chia đôi nhau, hai cặp tam giác đối đỉnh bằng nhau theo cạnh – góc – cạnh, cho hai cặp cạnh đối song song. Các dấu hiệu khác: hai cặp cạnh đối bằng nhau; một cặp cạnh đối vừa song song vừa bằng nhau; hoặc hai cặp góc đối bằng nhau.</p>`,
      'Hai đoạn AC và BD cắt nhau tại O với OA = OC = 5 cm, OB = OD = 4 cm. Vì sao ABCD là hình bình hành? Có thể nói hai đường chéo bằng nhau không?',
      'Xét riêng từng cặp nửa đường chéo. Hãy thử nối các đỉnh theo thứ tự A, B, C, D.',
      ['O là trung điểm của AC và cũng là trung điểm của BD.','Hai đường chéo cắt nhau tại trung điểm mỗi đường nên ABCD là hình bình hành.','AC = 2 × 5 = 10 cm còn BD = 2 × 4 = 8 cm. Hai đường chéo không bằng nhau.'],
      'Điều ta dùng là “chia đôi nhau”, không phải “bằng nhau”.',
      [['Trong hình bình hành MNPQ, góc M bằng 60°. Tính N, P, Q.', 'P đối diện M nên P = 60°. N, Q kề M nên đều bằng 120°. Tổng bằng 360°.']],[
        num('ABCD là hình bình hành, AB = 8 cm, BC = 5 cm. Tính chu vi theo cm.',26,'Có hai cặp cạnh đối bằng nhau.', '2 × (8 + 5) = 26 cm.'),
        num('Trong hình bình hành MNPQ, góc M bằng 60°. Góc P bằng bao nhiêu độ?',60,'P kề hay đối diện M?', 'Góc P đối diện góc M, nên P = M = 60°.'),
        mc('Điều kiện nào chưa đủ để tứ giác lồi là hình bình hành?', ['Hai cặp cạnh đối song song','Hai cặp cạnh đối bằng nhau','Hai đường chéo bằng nhau','Hai đường chéo chia đôi nhau'],2,'Thử một hình thang cân có hai đáy khác nhau.','Hình thang cân có hai đường chéo bằng nhau nhưng hai đáy có thể khác độ dài.'),
        num('AC và BD cắt tại O trong hình bình hành ABCD. Nếu OA = 6 cm, OB = 4 cm, tổng AC + BD bằng mấy cm?',20,'O là trung điểm của mỗi đường.','AC = 12 cm và BD = 8 cm, tổng là 20 cm.'),
        mc('Tứ giác lồi ABCD có AB ∥ CD. Điều kiện nào sau đây đủ để kết luận là hình bình hành?', ['AB = CD','AC = BD','Góc A bằng góc B','AD = BC'],0,'Tìm thêm thông tin về chính cặp cạnh đã song song.','Hai cạnh đối AB và CD vừa song song vừa bằng nhau.'),
        num('Hai góc kề A và B của hình bình hành lần lượt là 2x và 3x (độ). Tính x.',36,'Hai góc kề bù nhau.','5x = 180 nên x = 36. Hai góc là 72° và 108°.'),
      ]),
    unit(40,'Hình chữ nhật',
      'Một khung cửa hình bình hành có hai đường chéo dài bằng nhau. Làm sao biết bốn góc đều vuông?',
      `<p>Hình chữ nhật có bốn góc vuông. Chỉ cần chứng minh ba góc vuông, vì tổng bốn góc là 360°. Nếu đã có hình bình hành, chỉ cần một góc vuông vì góc đối bằng nó, hai góc kề bù với nó.</p>
       <p>Trong hình bình hành ABCD, AB chung và AD = BC. Nếu AC = BD, hai tam giác BAD và ABC bằng nhau theo cạnh – cạnh – cạnh. Hai góc kề A và B bằng nhau mà lại bù nhau, nên đều vuông. Ngược lại, nếu A và B vuông, hai tam giác đó bằng nhau theo cạnh – góc – cạnh nên BD = AC.</p>`,
      'Tam giác ABC vuông tại A, M là trung điểm BC. Chứng minh MA = BC/2 mà không đo trên hình.',
      'Lấy D đối xứng với A qua M. Thử nhận dạng tứ giác ABDC; nhớ đúng thứ tự các đỉnh.',
      ['M là trung điểm của cả AD và BC, hai đường chéo của ABDC. Vậy ABDC là hình bình hành.','Góc BAC vuông nên hình bình hành ABDC là hình chữ nhật.','Hai đường chéo bằng nhau: AD = BC. Vì MA = AD/2 nên MA = BC/2.'],
      'Nếu BC = 10 cm thì MA = MB = MC = 5 cm. Trung điểm cạnh huyền cách đều ba đỉnh tam giác vuông.',
      [['Một hình thang cân có hai đáy dài 4 và 9 cm. Hai đường chéo bằng nhau có đủ kết luận là hình chữ nhật?', 'Không. Hai đáy khác độ dài nên nó không phải hình bình hành.']],[
        num('Tứ giác có ba góc vuông. Góc thứ tư bằng bao nhiêu độ?',90,'Tổng bốn góc là 360°.','360° − 3 × 90° = 90°.'),
        mc('Một hình bình hành có thêm tính chất nào thì chắc chắn là hình chữ nhật?', ['Hai cạnh kề bằng nhau','Hai đường chéo bằng nhau','Hai đường chéo chia đôi nhau','Hai đường chéo vuông góc'],1,'Cần một dấu hiệu bảo đảm có góc vuông ở đỉnh.','Hai đường chéo bằng nhau cho hai góc kề bằng nhau, mà chúng lại bù nhau.'),
        num('Hình chữ nhật ABCD, AC = 18 cm. Hai đường chéo cắt nhau tại O. OB dài mấy cm?',9,'Tìm BD trước rồi chia đôi.','BD = AC = 18 cm, OB = 9 cm.'),
        num('Tam giác vuông có cạnh huyền dài 15 cm. Trung tuyến ứng với cạnh huyền dài mấy cm?',7.5,'Dựng thêm hình chữ nhật như trong ví dụ.','Một nửa cạnh huyền là 15 : 2 = 7,5 cm.'),
        mc('Tứ giác lồi có hai đường chéo bằng nhau. Kết luận nào đúng?', ['Luôn là hình vuông','Luôn là hình chữ nhật','Chưa đủ kết luận là hình chữ nhật','Luôn là hình thoi'],2,'Thử vẽ một hình thang cân có hai đáy khác nhau.','Chỉ bằng nhau thì có thể là hình thang cân không phải hình bình hành.'),
      ]),
    unit(41,'Hình thoi',
      'Một khung bốn thanh bằng nhau có thể nghiêng đi. Hai đường chéo thay đổi độ dài nhưng vẫn vuông góc.',
      `<p>Hình thoi có bốn cạnh bằng nhau nên là hình bình hành. Nếu đã là hình bình hành, chỉ cần thêm hai cạnh kề bằng nhau. Gọi O là giao điểm hai đường chéo. Trong tam giác cân BAD, AO là trung tuyến nên cũng là đường cao và phân giác. Vậy AC vuông góc BD và chia đôi góc A. Lập luận tương tự ở các đỉnh khác.</p>
       <p>Ngược lại, nếu hình bình hành có AC vuông góc BD, thì AC là đường trung trực của BD, nên AB = AD. Vậy đó là hình thoi. Nếu chỉ biết hai đường chéo vuông góc mà chưa có giả thiết hình bình hành thì chưa đủ.</p>`,
      'Hình thoi ABCD có góc A bằng 76°. Tìm góc ABD và góc BCA.',
      'Gạch chân chữ ở giữa tên góc. Tính góc ở từng đỉnh rồi mới chia đôi.',
      ['Góc B kề A nên bằng 180° − 76° = 104°.','BD là phân giác góc ABC, vì thế góc ABD bằng 104° : 2 = 52°.','Góc C đối diện A nên bằng 76°. AC chia đôi góc C, nên góc BCA bằng 38°.'],
      'Tại O, hai đường chéo vuông góc. Trong tam giác BOC, hai góc nhọn bằng 52° và 38°, tổng đúng 90°.',
      [['Vẽ AC dài 10 cm. Qua trung điểm O kẻ đường vuông góc, lấy B và D ở hai phía với OB = OD = 3 cm. Vì sao ABCD là hình thoi?', 'Hai đường chéo chia đôi nhau nên được hình bình hành. Chúng còn vuông góc nên ABCD là hình thoi.']],[
        mc('Điều kiện nào đủ để hình bình hành là hình thoi?', ['Hai đường chéo bằng nhau','Hai cạnh đối bằng nhau','Hai đường chéo vuông góc','Hai góc đối bằng nhau'],2,'Tìm cách chứng minh hai cạnh kề bằng nhau.','Mỗi đường chéo là đường trung trực của đường kia nên hai cạnh kề bằng nhau.'),
        num('Hình thoi có chu vi 42 cm. Một cạnh dài mấy cm?',10.5,'Chia đều chu vi cho bốn cạnh.', '42 : 4 = 10,5 cm.'),
        num('Hình thoi ABCD có góc A bằng 84°. Góc BAC bằng mấy độ?',42,'AC là đường gì đối với góc A?', 'AC phân giác góc A nên 84° : 2 = 42°.'),
        num('Vẫn với góc A bằng 84°, góc ABD bằng mấy độ?',48,'Tìm góc B trước khi dùng phân giác BD.','Góc B bằng 96°, một nửa là 48°.'),
        mc('Đường chéo của mọi hình thoi có tính chất nào?', ['Vuông góc và chia đôi nhau','Luôn bằng nhau','Luôn bằng một cạnh','Không bao giờ bằng nhau'],0,'Hình vuông cũng là một hình thoi.', 'Hai đường chéo luôn vuông góc và chia đôi nhau. Chúng bằng nhau khi hình thoi là hình vuông.'),
      ]),
    unit(42,'Hình vuông và cách chọn dấu hiệu nhận biết',
      'Chứng minh hình vuông bằng hai việc: chứng minh các cạnh bằng nhau và chứng minh các góc vuông.',
      `<p>Hình vuông vừa là hình chữ nhật vừa là hình thoi. Từ hình chữ nhật, thêm hai cạnh kề bằng nhau hoặc hai đường chéo vuông góc. Từ hình thoi, thêm một góc vuông hoặc hai đường chéo bằng nhau.</p>
       <p>Nếu xuất phát từ tứ giác bất kì, phải kiểm tra trước: hai đường chéo có chia đôi nhau không? Có thì tứ giác là hình bình hành. Tiếp tục kiểm tra độ dài bằng nhau để có hình chữ nhật và vuông góc để có hình thoi.</p>`,
      'Tam giác ABC vuông tại A. Điểm M nằm giữa B và C. Kẻ MD vuông góc AB tại D, ME vuông góc AC tại E. M phải nằm ở đâu để ADME là hình vuông?',
      'Đếm các góc vuông của ADME. Nếu là hình vuông, đường chéo AM chia góc A thế nào?',
      ['ADME có ba góc vuông tại A, D, E nên là hình chữ nhật.','Điều kiện cần: nếu là hình vuông thì đường chéo AM phân giác góc DAE, tức góc BAC.','Điều kiện đủ: nếu M nằm trên phân giác góc BAC thì MD = ME vì M cách đều hai cạnh của góc. Hình chữ nhật có hai cạnh kề bằng nhau là hình vuông.'],
      'Vậy M là giao điểm của phân giác trong góc A với BC. Không nhất thiết M là trung điểm BC.',
      [['Tứ giác có AC và BD vuông góc, bằng nhau nhưng chỉ AC bị chia đôi. Đó có phải là hình vuông không?', 'Không. Hình vuông phải có hai đường chéo chia đôi lẫn nhau.']],[
        mc('Điều kiện nào đủ để một hình chữ nhật là hình vuông?', ['Có hai đường chéo bằng nhau','Có hai cạnh đối bằng nhau','Có một góc vuông','Có hai cạnh kề bằng nhau'],3,'Loại những tính chất có sẵn ở mọi hình chữ nhật.', 'Hai cạnh kề bằng nhau kéo theo bốn cạnh bằng nhau.'),
        mc('Một hình thoi trở thành hình vuông khi có thêm điều gì?', ['Hai đường chéo vuông góc','Hai đường chéo bằng nhau','Hai đường chéo chia đôi nhau','Bốn cạnh bằng nhau'],1,'Cần thêm dấu hiệu của hình chữ nhật.', 'Hình thoi đã là hình bình hành. Hai đường chéo bằng nhau bảo đảm có bốn góc vuông.'),
        num('Đường chéo AC của hình vuông ABCD cắt BD tại O. Nếu AO = 4,5 cm, BD dài mấy cm?',9,'Tìm AC trước.', 'AC = 2 × 4,5 = 9 cm, BD = AC.'),
        num('Hình vuông ABCD có góc ABD bằng bao nhiêu độ?',45,'BD chia đôi góc ABC.', 'Một nửa góc vuông bằng 45°.'),
        mc('Trong mô hình ở trên, điều chỉnh thế nào để ABCD là hình vuông?', ['BD = 12 cm, góc BOC = 90°','BD = 6 cm, góc BOC = 90°','BD = 12 cm, góc BOC = 70°','BD = 8 cm, góc BOC = 65°'],0,'AC cố định dài 12 cm, O luôn là trung điểm hai đường chéo.', 'Hai đường chéo vừa bằng nhau vừa vuông góc, lại chia đôi nhau nên tạo hình vuông.'),
      ]),
    thales(12,'Định lí Thalès: từ song song đến tỉ số',
      'Muốn đo đoạn nằm ngoài tầm với, ta có thể đo một đoạn ngắn hơn song song với nó. Tỉ lệ thu nhỏ được xác định từ một cạnh khác.',
      r`<p>Trong tam giác ABC, D nằm giữa A và B, E nằm giữa A và C. Nếu \(DE\parallel BC\) thì:</p>
        \[\frac{AD}{AB}=\frac{AE}{AC}=\frac{DE}{BC}.\]
        <p>Đó là ba tỉ số <strong>phần nhỏ trên cả cạnh</strong>. Nếu so phần đầu với phần còn lại, ta được \(\frac{AD}{DB}=\frac{AE}{EC}\). Không ghép AD/AB với AE/EC.</p>
        <p><strong>Vì sao?</strong> Hai tam giác BDE, CDE có chung đáy DE, cùng chiều cao vì BC song song DE, nên có diện tích bằng nhau. Chia diện tích ADE lần lượt cho hai diện tích đó. Khi chọn đáy trên AB, chiều cao từ E triệt tiêu; khi chọn đáy trên AC, chiều cao từ D triệt tiêu. Kết quả là AD/DB = AE/EC. Cộng phần còn lại vào phần đầu để chuyển sang tỉ số với cả cạnh.</p>
        <p>Để thấy tỉ số DE/BC, qua E kẻ đường song song AB cắt BC tại F. Tứ giác DEFB là hình bình hành, nên DE = BF. Trong tam giác CAB, áp dụng tỉ lệ vừa chứng minh cho EF ta có CF/CB = CE/CA. Lấy 1 trừ hai vế được BF/BC = AE/AC.</p>`,
      'Một đoạn bờ thẳng BC bị chắn. Từ A nhìn thấy cả B và C, chọn D trên AB và E trên AC sao cho DE ∥ BC. Đo được AD = 6 m, DB = 4 m, DE = 9 m. BC dài bao nhiêu?',
      'BC phải dài hơn DE. Hãy xem AD chiếm bao nhiêu phần của AB, không phải của DB.',
      ['AB = 6 + 4 = 10 m.','Vì DE ∥ BC nên DE/BC = AD/AB = 6/10.','9 m ứng với 6 phần. Một phần dài 1,5 m, vậy BC = 1,5 × 10 = 15 m.'],
      '9/15 = 6/10. Nếu dùng 6/4, tỉ số thu nhỏ lại lớn hơn 1, trái với hình.',
      [['D thuộc AB, E thuộc AC, DE ∥ BC. Nếu AD = 3, DB = 5, AE = 4 thì EC bằng bao nhiêu?', '3/5 = 4/EC, do đó EC = 20/3. Chỉ làm tròn thành 6,67 khi đề yêu cầu.']],[
        num('D, E nằm trên AB, AC của tam giác ABC, DE ∥ BC. AD = 3, DB = 5, AC = 16. Tính AE.',6,'Tính AB rồi dùng tỉ số phần đầu trên cả cạnh.','AE = 16 × 3/(3 + 5) = 6.'),
        num('Q thuộc MN, R thuộc MP của tam giác MNP, QR ∥ NP. MQ = 4, QN = 6, RP = 9. Tính MR.',6,'MQ và QN thuộc cùng một cạnh. Trên cạnh kia, đoạn nào tương ứng với QN?', 'MQ/QN = MR/RP nên MR = 9 × 4/6 = 6.'),
        mc('Trong tam giác ABC, D và E lần lượt nằm giữa hai đầu mút AB và AC, DE ∥ BC. Tỉ số nào bằng AD/DB?', ['AE/AC','DE/BC','AE/EC','EC/AE'],2,'Cả tử và mẫu đều là một phần cạnh, không phải cả cạnh.', 'D chia AB thành AD và DB. E chia AC theo cùng thứ tự thành AE và EC.'),
        num('Trong tam giác ABC, D thuộc AB, E thuộc AC, DE ∥ BC, AD = 4, AB = 12, BC = 9. Tính DE.',3,'DE nhỏ hơn BC theo cùng tỉ lệ như AD so với AB.', 'DE = 9 × 4/12 = 3.'),
        num('Một thanh ngang song song với đáy khung tam giác dài 30 cm, bằng 3/5 độ dài đáy. Đáy dài bao nhiêu cm?',50,'Chia độ dài thanh ngang cho tỉ số thu nhỏ.', '30 : (3/5) = 50 cm.'),
        mc('Đường song song đáy cắt hai cạnh bên của tam giác tại một phần tư độ dài tính từ đỉnh chung. Đáy dài 28 cm. Đoạn song song dài bao nhiêu?', ['7 cm','21 cm','4 cm','112 cm'],0,'So sánh đoạn nhỏ với đáy.', 'Độ dài bằng 28 × 1/4 = 7 cm.'),
      ]),
    thales(13,'Mở rộng: đường song song hai đáy hình thang',
      'Cắt hình thang ở một độ cao bất kì. Vì sao không phải lúc nào cũng lấy trung bình cộng hai đáy?',
      r`<p>Hình thang ABCD có \(AB\parallel CD\). Lấy E nằm giữa A và D, F nằm giữa B và C, \(EF\parallel AB\). Đặt \(k=AE/AD\). Kẻ đường chéo AC cắt EF tại K.</p>
        <p>Trong tam giác ADC, EK song song DC nên \(EK=k\cdot DC\) và AK/AC = k. Trong tam giác CAB, KF song song AB, nên \(KF=(1-k)\cdot AB\) vì CK/CA = 1 − k. Cộng hai đoạn:</p>
        \[EF=AB+k(CD-AB).\]
        <p>Nói cách khác, đi từ AB về CD được bao nhiêu phần thì độ dài đoạn cắt cũng thay đổi bấy nhiêu phần của hiệu hai đáy.</p>`,
      'Hai đáy AB = 8 cm, CD = 16 cm. E chia AD với AE = 3 cm, ED = 5 cm. Tính EF song song với hai đáy.',
      'Tìm k từ AE và toàn bộ AD, không lấy AE chia cho ED.',
      ['AD = 3 + 5 = 8 cm, nên k = 3/8.','Độ dài tăng thêm bằng 3/8 của hiệu hai đáy: (3/8) × (16 − 8) = 3 cm.','EF = 8 + 3 = 11 cm.'],
      'K nằm giữa E và F. Ta cũng có EK = (3/8) × 16 = 6 cm, KF = (5/8) × 8 = 5 cm, tổng 11 cm.',
      [['Nếu đáy trên dài hơn, chẳng hạn AB = 18, CD = 10, k = 1/4, công thức có còn dùng được?', 'Có. EF = 18 + (10 − 18)/4 = 16. Hiệu mang dấu âm cho biết độ dài giảm dần.']],[
        num('Hình thang có đáy trên 8 cm, đáy dưới 16 cm. Đoạn cắt song song ở 1/4 quãng đường từ trên xuống dài bao nhiêu cm?',10,'Lấy một phần tư hiệu hai đáy cộng vào đáy trên.', '8 + (16 − 8)/4 = 10 cm.'),
        num('Đoạn nối trung điểm hai cạnh bên của hình thang có hai đáy 6 cm và 14 cm dài mấy cm?',10,'Ở trung điểm, k bằng một nửa.', '(6 + 14) : 2 = 10 cm.'),
        mc('AB ∥ EF ∥ CD, E và F lần lượt nằm trong các cạnh AD và BC của hình thang ABCD. AE : ED = 1 : 2. BF : FC bằng bao nhiêu?', ['2 : 1','1 : 3','3 : 1','1 : 2'],3,'Ba đường song song chia hai cạnh bên theo cùng tỉ lệ.', 'BF/BC = AE/AD = 1/3 nên BF/FC = 1/2.'),
        num('Hình thang có AB ∥ EF ∥ CD, E thuộc AD, F thuộc BC. AB = 12, CD = 20, AE : ED = 3 : 5. Tính EF.',15,'Đổi tỉ số hai phần thành tỉ số phần đầu trên cả cạnh.', 'k = 3/(3 + 5), EF = 12 + (3/8) × 8 = 15.'),
        mc('AB ∥ EF ∥ CD, E trên AD, F trên BC. Với AB = a, CD = b và k = AE/AD, công thức nào đúng với mọi hình thang?', ['ka + (1 − k)b','(1 − k)a + kb','a + kb','(a + b)/2'],1,'Nếu k gần 0 thì EF phải gần AB.', 'a + k(b − a) = (1 − k)a + kb. Trung bình cộng chỉ luôn đúng khi k = 1/2.'),
        num('AB ∥ EF ∥ CD, E thuộc AD, F thuộc BC. AB = 10, CD = 18, EF = 13. Tính AE/AD dưới dạng thập phân.',0.375,'EF đã tăng thêm bao nhiêu so với tổng mức tăng?', 'k = (13 − 10)/(18 − 10) = 3/8 = 0,375.'),
      ]),
    thales(15,'Thalès đảo: chứng minh hai đường thẳng song song',
      'Nếu đề cho độ dài mà không cho song song, hãy tính hai tỉ số rồi so sánh chúng.',
      r`<p>Trong tam giác ABC, D nằm giữa A và B, E nằm giữa A và C. Nếu \(\frac{AD}{AB}=\frac{AE}{AC}\) thì \(DE\parallel BC\). Có thể thay bằng điều kiện tương đương \(\frac{AD}{DB}=\frac{AE}{EC}\).</p>
        <p><strong>Vì sao đủ?</strong> Qua D kẻ đường song song BC cắt AC tại E′. Theo định lí thuận, AE′/AC = AD/AB. Theo giả thiết, AE/AC cũng bằng tỉ số ấy. Vậy AE = AE′. Trên cùng tia AC chỉ có một điểm cách A một khoảng như vậy nên E trùng E′.</p>
        <p>Đừng chỉ nhìn hình: hai tỉ số gần bằng nhau chưa chứng minh được hai đường thẳng song song.</p>`,
      'Tam giác ABC có AB = 12, AC = 18. D nằm trên AB với AD = 8, E nằm trên AC với EC = 6. DE có song song BC không?',
      'Dữ kiện bên trái đo từ A, bên phải đo từ C. Hãy đổi về cùng đỉnh xuất phát.',
      ['AE = AC − EC = 12.','AD/AB = 8/12 = 2/3 và AE/AC = 12/18 = 2/3.','Hai tỉ số bằng nhau, D và E ở trên hai cạnh tương ứng. Theo Thalès đảo, DE ∥ BC.'],
      'Cũng có AD/DB = 8/4 = 2 và AE/EC = 12/6 = 2.',
      [['Giữ nguyên D, đổi EC thành 5,9. Lúc này DE có còn song song BC không?', 'Không. Nếu song song, định lí thuận buộc EC phải bằng 6.']],[
        mc('Cho D, E nằm giữa hai đầu mút các cạnh AB, AC của tam giác ABC. Dữ kiện nào đủ để suy ra DE ∥ BC?', ['AD = AE','AD/AB = AE/AC','AD/DB = AE/AC','AD = DB'],1,'Các mẫu số phải cùng chỉ cả cạnh hoặc cùng chỉ phần còn lại.', 'Hai tỉ số cùng tính từ A và so với cả cạnh nên dùng được Thalès đảo.'),
        num('Trong tam giác ABC, AB = 15, AC = 20, D thuộc AB với AD = 6. Muốn DE ∥ BC, E trên AC phải cách A bao nhiêu?',8,'Tìm cùng tỉ lệ trên AC.', 'AE = 20 × 6/15 = 8. Kiểm tra 6/15 = 8/20.'),
        mc('D thuộc AB và E thuộc AC của tam giác ABC. AD = 3, DB = 6, AE = 4, EC = 7. DE có song song BC không?', ['Có vì 3 < 6 và 4 < 7','Có vì cả hai cạnh đều bị chia','Không vì 3/6 khác 4/7','Không thể biết'],2,'So sánh hai tích chéo.', '3 × 7 = 21 khác 6 × 4 = 24. Nếu song song thì theo định lí thuận các tích phải bằng nhau.'),
        num('Trong tam giác ABC, D trên AB, E trên AC, AD = 4, DB = 6, AE = 10. Cần EC bằng bao nhiêu để DE ∥ BC?',15,'Dùng phần đầu trên phần còn lại.', '4/6 = 10/EC, nên EC = 10 × 6 : 4 = 15.'),
        num('M nằm trên AB, N nằm trên AC của tam giác ABC. AM/AB = 0,4; AC = 25. Muốn MN ∥ BC, NC phải bằng bao nhiêu?',15,'Câu hỏi cần phần tính từ C, không phải từ A.', 'AN = 0,4 × 25 = 10 nên NC = 25 − 10 = 15.'),
        mc('Đã có AD/DB = AE/EC với D, E nằm giữa hai đầu các cạnh AB, AC. Để kết luận DE ∥ BC, dùng định lí nào?', ['Thalès thuận','Pythagore','Tổng ba góc','Thalès đảo'],3,'Ta biết tỉ số và muốn tìm quan hệ giữa hai đường thẳng.', 'Định lí đảo đi từ tỉ lệ đến song song; định lí thuận đi theo chiều ngược lại.'),
      ]),
    thales(16,'Đường trung bình của tam giác',
      'Một đoạn nối hai trung điểm làm được hai việc: cho một cặp đường thẳng song song và cho một độ dài bằng nửa cạnh.',
      r`<p>Trong tam giác ABC, M và N là trung điểm của AB và AC. Đoạn MN là <strong>đường trung bình</strong>. Vì \(AM/AB=AN/AC=1/2\), Thalès đảo cho \(MN\parallel BC\). Dùng định lí thuận được \(MN=BC/2\).</p>
        <p><strong>Chiều hay dùng khi chứng minh:</strong> qua trung điểm M của AB, kẻ đường song song BC cắt AC tại N. Khi đó AN/AC = AM/AB = 1/2 nên N là trung điểm của AC. Một trung điểm và một cặp đường song song đủ để tìm trung điểm thứ hai.</p>`,
      'Muốn đo bề rộng BC của một hồ, người ta chọn A trên bờ, đo được các trung điểm M, N của AB, AC và MN = 18 m. BC dài bao nhiêu? Vì sao không cần biết AB và AC?',
      'Đánh dấu AM = MB, AN = NC. Đoạn đã đo được ứng với phần nào của BC?',
      ['MN nối hai trung điểm nên song song BC.','Tỉ số MN/BC bằng 1/2 bất kể hai cạnh còn lại dài bao nhiêu.','BC = 2 × 18 = 36 m.'],
      'Nếu thay M và N bằng điểm cách A một phần ba mỗi cạnh, đoạn đo được sẽ chỉ còn 36 : 3 = 12 m.',
      [['Nối ba trung điểm của tam giác chu vi 42 cm. Tam giác ở giữa có chu vi bao nhiêu?', 'Mỗi cạnh ở giữa bằng một nửa một cạnh ban đầu. Chu vi mới là 42 : 2 = 21 cm.']],[
        num('M và N là trung điểm AB, AC của tam giác ABC. BC = 14 cm. MN dài mấy cm?',7,'Xét đoạn nối hai trung điểm.', 'MN = BC/2 = 7 cm.'),
        num('Tam giác MNP có A, B là trung điểm MN, MP. Nếu AB = 8 cm thì NP dài mấy cm?',16,'Đoạn cần tìm là cạnh lớn tương ứng.', 'NP = 2AB = 16 cm.'),
        mc('Đường đi qua trung điểm M của AB và song song BC cắt AC tại N. Kết luận nào luôn đúng trong tam giác ABC?', ['AN = NC','AM = AN','MN = BC','MN vuông góc BC'],0,'Dùng AM/AB = AN/AC.', 'AN/AC = 1/2 nên AN = NC.'),
        num('Nối ba trung điểm của tam giác đều cạnh 12 cm. Chu vi tam giác ở giữa bằng mấy cm?',18,'Mỗi cạnh ở giữa là một đường trung bình.', 'Ba cạnh cùng dài 6 cm, chu vi là 18 cm.'),
        mc('Trong tam giác ABC, M là trung điểm AB, N nằm giữa A và C. Chỉ biết vậy có thể khẳng định MN là đường trung bình không?', ['Có vì M là trung điểm','Có vì N thuộc AC','Không, chưa biết N là trung điểm','Có vì MN ngắn hơn AB'],2,'Định nghĩa đòi hỏi mấy trung điểm?', 'N có thể ở bất cứ vị trí nào giữa A và C. Cần thêm AN = NC hoặc MN ∥ BC.'),
        num('Một tam giác có các cạnh 6, 8, 10 cm. Đường trung bình dài nhất dài mấy cm?',5,'Chọn cạnh dài nhất làm cạnh tương ứng.', 'Các đường trung bình dài 3, 4 và 5 cm.'),
      ]),
    thales(17,'Đường phân giác trong của tam giác',
      'Đường phân giác chia đôi góc, không nhất thiết chia đôi cạnh. Cạnh kề dài hơn ứng với phần dài hơn trên cạnh đối diện.',
      r`<p>Trong tam giác ABC, phân giác trong góc A cắt BC tại D. Khi đó \(\frac{BD}{DC}=\frac{AB}{AC}\). Đặt B ở tử của cả hai tỉ số để không đảo nhầm.</p>
        <p><strong>Vì sao?</strong> Hạ các đường vuông góc từ D tới hai cạnh AB, AC. Hai khoảng cách bằng nhau vì D nằm trên phân giác. Lấy tỉ số diện tích hai tam giác ABD và ACD: nếu chọn đáy AB và AC thì tỉ số bằng AB/AC; nếu chọn đáy BD và DC thì hai tam giác có chung chiều cao từ A nên tỉ số bằng BD/DC.</p>`,
      'Tam giác ABC có AB = 6 cm, AC = 9 cm, BC = 10 cm. AD là phân giác trong của góc A. Tính BD và DC.',
      'Rút gọn AB : AC. BC gồm bao nhiêu phần như nhau?',
      ['Kiểm tra hình tồn tại: cạnh lớn nhất 10 nhỏ hơn 6 + 9.','BD : DC = 6 : 9 = 2 : 3. Tổng cộng có 5 phần, mỗi phần dài 10 : 5 = 2 cm.','BD = 2 × 2 = 4 cm, DC = 3 × 2 = 6 cm.'],
      '4 + 6 = 10 và 4/6 = 6/9. Nếu đặt BC = 15 cm thì ba đỉnh thẳng hàng: không còn tam giác.',
      [['Khi nào phân giác trong tại A cũng là trung tuyến?', 'Khi và chỉ khi AB = AC, vì BD/DC = 1 tương đương AB/AC = 1.']],[
        num('Tam giác ABC có AB = 6, AC = 9, BC = 12. Phân giác trong AD cắt BC tại D. Tính BD.',4.8,'BD ứng với hai trong năm phần.', 'BD = 12 × 2/5 = 4,8.'),
        num('Tam giác MNP có MN = 8, MP = 12, NP = 15. MQ là phân giác trong tại M. Tính NQ.',6,'Lập NQ : QP theo MN : MP.', 'NQ : QP = 2 : 3 nên NQ = 15 × 2/5 = 6.'),
        mc('Tam giác ABC có AB = AC = 10, BC = 16. Phân giác trong AD chia BC thế nào?', ['BD = 10','BD = 8','BD = 6','BD = 5'],1,'Tỉ số của hai cạnh bên bằng bao nhiêu?', 'Vì AB = AC nên BD = DC = 16/2 = 8.'),
        num('Tam giác ABC có AB = 5, AC = 7. Phân giác trong AD cắt BC tại D, BD = 4. Tính DC.',5.6,'Viết 4/DC = 5/7.', 'DC = 4 × 7/5 = 5,6. Kiểm tra BC = 9,6 nhỏ hơn 5 + 7.'),
        mc('Tam giác ABC có AB = 8, AC = 10, BC = 12. Phân giác trong AD cho tỉ số BD/DC bằng bao nhiêu?', ['5/4','4/9','5/9','4/5'],3,'BD cùng phía B với AB.', 'BD/DC = AB/AC = 8/10 = 4/5.'),
        num('Tam giác MNP có MN = 6, MP = 9, NP = 10. MQ là phân giác trong tại M. Tính QP.',6,'QP ứng với cạnh nào trong hai cạnh MN, MP?', 'QP ứng với MP, chiếm 9/(6 + 9) = 3/5 của NP. Kết quả là 6.'),
      ]),
  ];
})();
