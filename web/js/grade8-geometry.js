// Existing numbers are site IDs, not textbook page numbers. New topics follow
// the prerequisites inside the chapter without moving any previously saved quiz.
const G8_QUADS = (() => {
  const mc=(prompt,choices,correct,hint,explain)=>({type:'mc',prompt,choices,correct,hint,explain});
  const num=(prompt,answer,hint,explain)=>({type:'num',prompt,answer,hint,explain});
  const r=String.raw;
  function unit(n,title,summary,concept,question,hint,steps,check,practice,exercises) {
    const lesson=studyLesson(8,exercises,g8Figure,n,3,title,summary,concept,question,hint,steps,check);
    lesson.extra=practice;
    return lesson;
  }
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
  ];
})();
