// For paper-specific SVG drawings with measurements, shading or other custom
// marks. Coordinates are SVG units; the dots retain the exact construction.
function g9PaperFigure(height,caption,points,labels,drawing) {
  for (const [name,[u,v]] of Object.entries(labels)) {
    const [x,y]=points[name];
    drawing+=`<circle class="dot" data-point="${name}" cx="${x}" cy="${y}" r="2.5"/><text x="${u}" y="${v}" text-anchor="middle">${name}</text>`;
  }
  return `<figure class="exam-diagram"><svg viewBox="0 0 320 ${height}" role="img" aria-label="${caption}">${drawing}</svg><figcaption>${caption}</figcaption></figure>`;
}

// The same construction occurs in Lam Sơn B.6 and Vĩnh Yên 16. Use Lam Sơn
// names here, in a 320-unit SVG with OM=2R. For Vĩnh Yên this is one example,
// not an assumption in the proof. I is the midpoint of the chord CD.
function g9TwiceRadiusTangents() {
  const z=42*Math.sqrt(3);
  return {O:[114,113],M:[282,113],A:[156,113-z],B:[156,113+z],H:[156,113],
    C:[72,113+z],D:[192,113+3*z/7],I:[132,113+5*z/7],P:[156,113+5*z/3],E:[156,113+3*z/5]};
}

// Coordinates are in the mathematical plane (y upwards). Segments in `guide`
// highlight the construction used in the proof; they are also dashed for print.
const g9SolutionFigure = (() => {
  const r = Math.sqrt(3) / 2;
  const circle = [[0, 0, 1]];
  const base = { O:[0,0], A:[2,0], B:[.5,r], C:[.5,-r], H:[.5,0] };
  const semi = { A:[-1,0], O:[0,0], B:[1,0], M:[-.6,.8], C:[-1,.5], D:[1,2] };
  const annulus = { points:{O:[0,0], U:[.7,0], V:[1,0]}, circles:[[0,0,1],[0,0,.7]], lines:['O U V'], offsets:{U:[-5,18],V:[10,5]} };
  const tri = {points:{A:[0,0],H:[2.6,0],B:[2.6,1]}, lines:['A H B A'], right:['A H B']};
  const lamp = a => [Math.sin(a*Math.PI/180),-Math.cos(a*Math.PI/180)];
  const aimo = {A:[-1,0],B:[1,0],O:[0,0],C:[.6,.8],D:[.6,-.8],F:[5/3,0],H:[.6,0],I:[-.2,.4],M:[-1,2]};
  const aimoPoints = (...names) => Object.fromEntries(names.map(name => [name, aimo[name]]));
  const layouts = {
    flight:tri, shadow:{points:{B:[0,0],H:[2,0],A:[2,1.08]},lines:['B H A B'],right:['B H A']}, tree:tri,
    pasture:{points:{A:[0,1],B:[1,1],C:[1,0],D:[0,0],"B′":[.3,1],"D′":[0,.7]},lines:['A B C D A'],sectors:[['A','B′','D′',.3,1]],offsets:{"D′":[-13,6]} },
    annulus, fan:{extent:[[0,1]],points:{O:[0,0],A:[-Math.sin(65*Math.PI/180),Math.cos(65*Math.PI/180)],B:[Math.sin(65*Math.PI/180),Math.cos(65*Math.PI/180)]},lines:['A O B'],sectors:[['O','A','B',1,1]]},
    pendulum:{points:{O:[0,0],A:lamp(-15),B:lamp(15),C:lamp(0),D:lamp(9)},lines:['A O B'],guide:['O C','O D'],arcs:[['A','B',1,0]],offsets:{A:[-10,15],B:[12,10],C:[-6,17],D:[0,26]}},
    ngt:{points:{...base,I:[1,0]},circles:circle,lines:['B A C','B O C','O A'],guide:['B C'],right:['O B A','O H B']},
    phucDong901Annulus:{points:{O:[0,0],U:[.25,0],V:[1,0]},circles:[[0,0,1],[0,0,.25]],rings:[[0,0,1,.25]],lines:['O U V'],offsets:{U:[0,18],V:[10,5]}},
    phucDong901Tangents:{points:{...base,I:[1,0],D:[-.5,-r],E:[13/14,-3*r/7]},circles:circle,guideCircles:[[1,0,1]],lines:['B A C D B','C O A'],guide:['B H C','A E D'],right:['O B A','O C A','B H A'],offsets:{I:[0,-9],E:[0,18],H:[-6,16],D:[-8,16],C:[10,16]}},
    sector:{points:{...base,D:[-.5,-r]},circles:circle,lines:['B A C','D B','O A','O C'],guide:['B H C'],sectors:[['O','D','C',1,0]],offsets:{D:[-8,15],C:[9,15],H:[0,17]} },
    midpoint:{points:{...base,M:[1,0],N:[-1,0],D:[-.5,-r],E:[-.25,-r/2],K:[.125,-3*r/4],L:[3.5,-r]},circles:circle,lines:['B L D B','A C','N A','B C'],guide:['A D','C E'],offsets:{D:[-10,12],C:[0,16],K:[5,16],E:[-10,0],O:[-10,-5]}},
    aimoCyclic:{points:aimoPoints('A','O','C','M'),circles:circle,guideCircles:[[-.5,1,Math.sqrt(5)/2]],lines:['O A M C O'],guide:['O M'],right:['O A M','O C M'],offsets:{C:[16,-2],O:[10,13]}},
    aimoReflect:{points:aimoPoints('A','B','O','C','D','F','H'),circles:circle,lines:['O C F D O','A F','C D'],guide:['O H F'],right:['O C F','O D F','C H B'],offsets:{C:[10,-9],D:[10,16],H:[-4,17],B:[0,-10]}},
    aimoMidline:{points:aimoPoints('A','B','C','I','O'),lines:['A B C A'],guide:['O I'],right:['A C B'],offsets:{I:[-12,-4],C:[8,-10],O:[9,17]}},
    aimoProjection:{points:aimoPoints('A','O','H','B','F','C'),lines:['A F C O'],guide:['C H'],right:['O C F','C H O'],offsets:{H:[-4,17],B:[0,17],C:[8,-10],F:[8,17],O:[0,17]}},
    phucDong903Well:{...annulus,rings:[[0,0,1,.7]]},
    phucDong903Tangents:{points:{O:[0,0],A:[1,0],B:[-.6,.8],H:[.2,.4],M:[1,2]},circles:circle,guideCircles:[[.5,1,Math.sqrt(5)/2]],lines:['O A M B O','O M'],guide:['A H B'],right:['O A M','O B M','A H M'],offsets:{H:[10,10],B:[-12,-8],O:[-8,16],A:[10,15]}},
    orthocenter:{points:{A:[1,0],O:[0,0],C:[-1,0],M:[1,2],B:[-.6,.8],H:[.2,.4],K:[0,2],N:[0,1.25],Q:[-1.5,2]},circles:circle,lines:['C A M B','A B','C K','O M'],guide:['M Q N M','O K','O Q'],right:['N K M','Q B M'],offsets:{K:[0,-10],N:[10,5],H:[10,3]}},
    truong:{points:{A:[-1,0],O:[0,0],B:[1,0],M:[-1,2],C:[.6,.8],E:[0,1]},circles:circle,guideCircles:[[-.5,1,Math.sqrt(5)/2]],lines:['A B M A','M C B','A C','A E','C O'],guide:['M O'],right:['M A O','M C O','A C B'],offsets:{E:[-7,-10],C:[14,-5],O:[0,15]}},
    truongPerpendicular:{points:{A:[-1,0],O:[0,0],I:[.5,0],B:[1,0],M:[-1,2],D:[1,.5],T:[.75,.25]},lines:['M A O I B T M','O D B','I T D'],guide:['O M'],right:['M A O','O B D'],offsets:{O:[0,16],I:[-3,17],B:[10,14],D:[13,-2],T:[-2,-10]}},
    caudien:{points:{...semi,H:[-.6,0],E:[-1,1]},circles:circle,lines:['E A B D C','E B','A M'],guide:['O C','M H'],right:['M H B','A M B'],offsets:{A:[-12,14],H:[-3,17],E:[-10,-8],C:[-12,3]}},
    cauDienBisector:{points:{...semi,H:[-.6,0]},lines:['C A H O B D M C','A M B','C H D'],guide:['M H','C O D'],right:['M H B','C A H','H B D'],offsets:{C:[-12,-4],D:[10,-5],M:[0,-11],A:[-10,13],H:[-3,17],O:[5,17],B:[10,13]}},
    newtonTablecloth:{points:{O:[0,0],U:[70/85,0],V:[1,0]},circles:[[0,0,1],[0,0,70/85]],lines:['O U V'],offsets:{U:[0,19],V:[11,-7]}},
    newtonCyclic:{points:{A:semi.A,O:semi.O,C:semi.C,M:semi.M},circles:circle,guideCircles:[[-.5,.25,Math.sqrt(5)/4]],lines:['O A C M O'],guide:['O C'],right:['O A C','O M C'],offsets:{A:[-10,16],C:[-12,-4],M:[-8,-10],O:[10,13]}},
    newtonSecants:{points:{...semi,P:[-5/3,0]},circles:circle,lines:['P A O B D M C P','A C'],guide:['O M'],right:['P A C','P M O'],offsets:{P:[-11,13],A:[-1,17],C:[-12,5],M:[-8,-10],D:[11,-4]}},
    newton:{points:{...semi,P:[-5/3,0],F:[-1,1],E:[1,4]},circles:circle,lines:['P B E A F B','P D'],guide:['P F E'],right:['A M B'],offsets:{P:[-11,14],C:[-10,4],F:[-10,0],D:[11,0],B:[11,13],A:[-2,16]}},
    garden:{points:{M:[0,0],A:[4,0],N:[5,0],B:[0,4],C:[5,1],P:[0,4.8],Q:[5,4.8]},lines:['P B M A N C Q','B C','B A C'],right:['B A C','B M A','A N C'],offsets:{P:[-9,-5],B:[-10,5],M:[-10,14],A:[0,16],N:[10,15],C:[11,0],Q:[10,-6]}},
    page:{points:{A:[0,0],B:[20,0],C:[20,30],D:[0,30],E:[2,3],F:[18,3],G:[18,27],H:[2,27]},lines:['A B C D A'],guide:['E F G H E']},
    expanded:{points:{A:[0,0],B:[3,0],C:[3,2],D:[0,2],E:[4,0],F:[4,2.7],G:[0,2.7]},lines:['A E F G A'],guide:['B C D']},
    diagonal:{points:{A:[0,0],B:[1.7,0],C:[1.7,1],D:[0,1]},lines:['A B C D A'],guide:['A C'],right:['A B C']},
    tank:{points:{A:[0,0],B:[3,0],C:[3.7,.6],D:[.7,.6],E:[0,1.2],F:[3,1.2],G:[3.7,1.8],H:[.7,1.8]},lines:['A B C G F B','A E F','E H G'],guide:['A D C','D H']},
    squares:{points:{A:[0,0],B:[4,0],C:[4,3],D:[0,3],E:[0,2],F:[1,2],G:[1,3],H:[2.5,0],I:[2.5,1.5],J:[4,1.5]},lines:['A B C D A'],guide:['E F G','H I J']},
  };
  // Use the same positions across all three views of the Ngọc Thụy proof.
  const {A,B,C,O,H,M,N,D,E,K,L} = layouts.midpoint.points;
  layouts.ngocThuyTangents = {points:{A,B,C,O},circles:circle,guideCircles:[[1,0,1]],lines:['O B A C O'],guide:['O A'],right:['A B O','A C O'],offsets:{C:[4,17]}};
  layouts.ngocThuySecant = {points:{A,B,O,H,M,N},circles:circle,lines:['A N','A B O'],guide:['B H'],right:['A B O','B H A'],offsets:{O:[0,17],H:[0,17],M:[0,17],N:[0,17]}};
  layouts.ngocThuyTalet = {points:{B,D,L,A,C,E,K},lines:['B D L B','B C'],guide:['D A','C E'],right:['D B A','C E B'],offsets:{D:[-10,15],B:[-4,-9],E:[-8,3],C:[0,17],K:[5,16],L:[10,13]}};
  for (const [id, outer, lower] of [['lam901','S','A'],['lam902','A','C']]) {
    layouts[id] = {points:{O:[0,0],[outer]:[2,0],B:[.5,r],[lower]:[.5,-r],H:[.5,0],M:[1.25,0],D:[-.5,-r],N:[13/14,3*r/7],J:[-.5,0]}, circles:circle,
      lines:[`B ${outer} ${lower} D B`,`B ${lower}`,`D N`,`B M`,`J ${outer}`],guide:['D J','O B'],offsets:{N:[10,0],M:[0,17],H:[0,17],J:[-2,17]}};
  }
  for (const [id, tableRadius, clothRadius] of [['ngocLam901Tablecloth',75,95],['ngocLam902Tablecloth',80,95],['cauDienTablecloth',54,80]]) {
    const inner = tableRadius/clothRadius;
    layouts[id] = {points:{O:[0,0],U:[inner,0],V:[1,0]},circles:[[0,0,1],[0,0,inner]],rings:[[0,0,1,inner]],lines:['O U V'],offsets:{U:[0,19],V:[11,-7]}};
  }
  layouts.ngocLam902Expansion = {points:{A:[0,0],B:[20,0],C:[20,17],D:[0,17],E:[22,0],F:[22,20],G:[0,20]},lines:['A E F G A'],guide:['B C D'],offsets:{A:[-7,14],B:[-5,17],E:[8,17],C:[-7,15],F:[9,-9]}};
  const {B:lamB,H:lamH,M:lamM,O:lamO,J:lamJ,D:lamD} = layouts.lam901.points;
  // The proof diagram is identical for both versions; the external point is not shown.
  layouts.ngocLamProjection = layouts.ngocLam901Projection = {points:{B:lamB,H:lamH,M:lamM,O:lamO,J:lamJ,D:lamD,X:[-.25,r]},lines:['B H M B','D H J'],guide:['D J','H X'],right:['M H B','H J D'],offsets:{H:[10,16],O:[-4,-9],J:[-10,-9],D:[-11,12]}};
  const b = 2.4, h = Math.sqrt(b*b-1.152**2);
  layouts.hadong = {points:{A:[0,0],B:[3,0],C:[0,4],O:[1.5,2],H:[1.92,1.44],M:[-1.92,1.44],I:[0,1.44],D:[1.92,-1.44],P:[.6912+.8*h,.9216-.6*h],Q:[.6912-.8*h,.9216+.6*h]},circles:[[0,0,b],[1.5,2,2.5]],lines:['A B C A','C M D B','A H','H M'],guide:['P Q','A O'],offsets:{O:[3,-10],H:[10,5],P:[12,6]}};

  const {A:haA,B:haB,C:haC,O:haO,H:haH,M:haM,I:haI,D:haD} = layouts.hadong.points;
  layouts.hadongReflect = {points:{A:haA,B:haB,C:haC,H:haH,M:haM,I:haI,D:haD},circles:[[0,0,b]],lines:['A B C A','C M A D B','H I M','A H'],right:['A H C','A M C','A D B'],offsets:{H:[9,9],M:[-11,-4],I:[-8,-8],A:[-9,16],D:[6,17]}};
  layouts.hadongMidline = {points:{A:haA,B:haB,C:haC,O:haO,H:haH,M:haM,"B′":[-3,0]},lines:["B C B′ B","A H","A M"],guide:['A O'],right:['A H C','A M C'],offsets:{A:[5,16],H:[9,9],M:[-16,0],"B′":[-10,14]}};

  // Bài IV.1 uses B = 60°. The proof views use a 3–4–5 triangle so the
  // parallelogram and the orthocenter have room for separate labels.
  layouts.trinhFlagpole = {points:{B:[0,0],H:[5,0],A:[5,5*Math.tan(68*Math.PI/180)]},lines:['B H A B'],right:['B H A'],offsets:{B:[-10,15],H:[12,15],A:[10,-8]}};
  layouts.trinhHeight = {points:{A:[0,0],B:[7/Math.sqrt(3),0],C:[0,7],H:[7*Math.sqrt(3)/4,7/4]},lines:['A B H C A'],guide:['A H'],right:['B A C','B H A'],offsets:{A:[-10,16],B:[11,15],C:[-10,-9],H:[13,-1]}};
  const trinh = {A:[0,0],B:[3,0],C:[0,4],H:[48/25,36/25],M:[48/25,0],N:[0,36/25],K:[-27/25,36/25],E:[1.5,2],O:[24/25,18/25],F:[432/625,576/625],I:[768/175,-324/175]};
  const trinhPoints = (...names) => Object.fromEntries(names.map(name => [name, trinh[name]]));
  layouts.trinhProjections = {points:trinhPoints('A','B','C','H','M','N'),lines:['A M B H C N A','M H N','A H'],right:['A M H','A N H','B H A'],offsets:{A:[-11,16],B:[11,15],C:[-11,-9],H:[13,1],M:[-2,16],N:[-12,4]}};
  layouts.trinhMidline = {points:trinhPoints('A','B','C','H','M','N','K','E','O'),lines:['A M B H N K A','A N C E H','C K'],guide:['A O H','K O B','O E'],offsets:{A:[-11,16],B:[12,15],C:[-9,-9],H:[12,-1],M:[-1,16],N:[-10,17],K:[-11,-7],E:[10,-6],O:[-3,17]}};
  layouts.trinhOrthocenter = {points:trinhPoints('A','B','C','H','M','N','E','O','F','I'),lines:['A M B','A N C E H B I A','N F O M I','A F E'],guide:['A O H','E O'],right:['I H A','N F E'],offsets:{A:[-11,15],B:[10,13],C:[-10,-8],H:[12,-3],M:[-4,17],N:[-11,3],E:[10,-4],O:[9,-4],F:[-12,-12],I:[10,14]}};

  layouts.chuVanAnFan = {points:{A:[-2.2,0],U:[-.6,0],O:[0,0],V:[.6,0],B:[2.2,0]},extent:[[0,2.2]],lines:['A U','V B'],guide:['U O V'],arcs:[['A','B',2.2,1],['U','V',.6,1]],offsets:{A:[-7,17],U:[-4,17],O:[0,17],V:[4,17],B:[8,17]}};
  // Shared configuration for the three parts of Bài IV.2.
  const chu = {A:[-2,3],B:[-3,0],C:[3,0],D:[-2,0],E:[-24/17,45/17],F:[-12/5,9/5],H:[-2,5/3],I:[8/5,-6/5],M:[0,0],O:[0,2/3],T:[2,-5/3]};
  const chuPoints = (...names) => Object.fromEntries(names.map(name => [name, chu[name]]));
  layouts.chuVanAnCyclic = {points:chuPoints('A','B','C','E','F','H','M'),guideCircles:[[0,0,3]],lines:['A F B M C E A','B H E','C H F','E F'],right:['A E B','A F C'],offsets:{A:[-10,-9],B:[-13,12],C:[13,12],E:[10,-9],F:[-13,0],H:[5,16],M:[0,17]}};
  layouts.chuVanAnSimilar = {points:chuPoints('A','B','C','D','O','T'),circles:[[0,2/3,Math.hypot(3,2/3)]],lines:['A B D C A','A O T C','A D'],guide:['O C'],right:['A D B','A C T'],offsets:{A:[-11,-9],B:[-12,13],C:[13,-9],D:[0,17],O:[10,-8],T:[9,17]}};
  layouts.chuVanAnProjection = {points:chuPoints('A','B','C','F','I','M','T'),guideCircles:[[.5,1.5,Math.sqrt(34)/2]],lines:['A F B M C A','A I T B','C F','C I'],guide:['F M I'],right:['B F C','A B T','A I C'],offsets:{A:[-9,-10],B:[-12,12],C:[14,-8],F:[-12,-4],I:[-5,16],M:[1,17],T:[13,12]}};

  const dv = {A:[-1,0],B:[1,0],O:[0,0],C:[-1,2],M:[.6,.8],K:[0,1],H:[.6,0],I:[.6,.4]};
  const dvPoints = (...names) => Object.fromEntries(names.map(name => [name, dv[name]]));
  const dvArc = [['A','B',1,1]];
  layouts.dichVongPizza = {points:{O:[0,0],A:[1,0],B:[Math.SQRT1_2,Math.SQRT1_2]},circles:circle,lines:['A O B'],sectors:[['O','A','B',1,0]],offsets:{O:[-10,15],A:[12,5],B:[11,-6]}};
  layouts.dichVongCyclic = {points:dvPoints('A','O','B','C','M'),arcs:dvArc,guideCircles:[[-.5,1,Math.sqrt(5)/2]],lines:['C A O B','C M O'],guide:['O C'],right:['O A C','O M C'],offsets:{A:[-10,16],O:[3,17],B:[12,15],M:[12,-5],C:[-11,-9]}};
  layouts.dichVongSecant = {points:dvPoints('A','O','B','C','K'),arcs:dvArc,lines:['C A O B K C','A K'],right:['C A B','A K B'],offsets:{A:[-9,17],O:[0,17],B:[13,12],C:[-11,-8],K:[10,-12]}};
  layouts.dichVongMidpoint = {points:dvPoints('A','O','H','B','C','M','I'),arcs:dvArc,lines:['C A O H B M C','M I H','O M'],guide:['O C','C B'],right:['O A C','O M C','M H B'],offsets:{A:[-10,16],O:[0,17],H:[0,17],B:[13,12],C:[-11,-8],M:[13,-5],I:[-12,9]}};
  layouts.dichVongGutter = {points:{A:[0,1],B:[0,0],C:[2,0],D:[2,1]},lines:['A B C D'],guide:['A D'],right:['A B C','B C D'],offsets:{A:[-11,-7],B:[-10,16],C:[10,16],D:[11,-7]}};

  layouts.lySonDive = {points:{C:[0,0],A:[Math.sqrt(3),0],B:[Math.sqrt(3),-1]},lines:['C A B C'],right:['C A B'],offsets:{C:[-11,-9],A:[12,-9],B:[11,15]}};
  // B, H, C are horizontal so the 90° turn at B can be read from the diagram.
  const ly = {A:[2,12/5],B:[-2,0],C:[2,0],O:[0,6/5],H:[0,0],K:[0,-10/3],I:[0,-5/3],M:[68/25,6/5],N:[-50/61,-60/61]};
  const lyPoints = (...names) => Object.fromEntries(names.map(name => [name, ly[name]]));
  const lyCircle = [[0,6/5,Math.hypot(2,6/5)]];
  layouts.lySonCyclic = {points:lyPoints('A','C','O','M'),circles:lyCircle,guideCircles:[[34/25,6/5,34/25]],lines:['O A M C O'],guide:['O M'],right:['O A M','O C M'],offsets:{A:[8,-10],C:[10,16],O:[-10,-9],M:[12,-8]}};
  layouts.lySonAngles = {points:lyPoints('A','B','C','O','H','K','I','N'),circles:lyCircle,lines:['A O B H C','C K B N I','A H N','O H I K'],right:['A B K','B H O','A N B'],offsets:{A:[11,-8],B:[-12,-8],C:[12,12],O:[-10,-9],H:[11,15],K:[10,16],I:[13,1],N:[-7,18]}};
  layouts.lySonMidpoint = {points:lyPoints('A','B','C','H','I','K'),lines:['A C H B I K B A','A H','H I'],right:['A C H','B H I'],offsets:{A:[11,-7],B:[-13,-6],C:[12,8],H:[11,-7],I:[15,0],K:[12,15]}};
  layouts.lySonGate = {points:{A:[0,3*Math.sqrt(3)],B:[-3,0],C:[3,0],M:[-1.5,0],N:[1.5,0],P:[1.5,1.5*Math.sqrt(3)],Q:[-1.5,1.5*Math.sqrt(3)],D:[0,0],E:[0,1.5*Math.sqrt(3)]},lines:['A Q B M D N C P A','M Q E P N'],guide:['A E D'],right:['Q M N','P N M'],offsets:{A:[0,-10],B:[-10,15],C:[11,15],M:[-2,18],N:[2,18],P:[12,-4],Q:[-13,-4],D:[0,18],E:[11,-8]}};

  layouts.hatMonTower = {points:{B:[0,0],H:[8.6,0],A:[8.6,8.6*Math.tan(34*Math.PI/180)]},lines:['B H A B'],right:['B H A'],offsets:{B:[-10,15],H:[12,15],A:[10,-9]}};
  // The tangent construction is the same as Ái Mộ; this view isolates the bisectors.
  layouts.hatMonBisectors = {points:aimoPoints('A','O','H','B','F','C'),lines:['A O H B F C H','A C','B C'],guide:['O C'],right:['O C F','A C B','C H B'],offsets:{A:[-11,13],O:[0,17],H:[-5,17],B:[3,17],F:[12,13],C:[10,-11]}};

  layouts.nbkCable = {points:{A:[0,0],B:[Math.cos(42*Math.PI/180),Math.sin(42*Math.PI/180)],C:[Math.cos(42*Math.PI/180),0]},lines:['A C B A'],right:['A C B'],offsets:{A:[-10,14],C:[11,15],B:[11,-9]}};
  const nbk = {B:[-1,0],O:[0,0],C:[1,0],A:[-.6,.8],D:[-1,.5],E:[-1,1],K:[-.8,.4],I:[.2,.4],H:[-.6,0],M:[-.6,.4]};
  const nbkPoints = (...names) => Object.fromEntries(names.map(name => [name, nbk[name]]));
  const nbkArc = [['B','C',1,1]];
  layouts.nbkCyclic = {points:nbkPoints('B','O','C','A','D'),arcs:nbkArc,extent:[[0,1]],guideCircles:[[-.5,.25,Math.sqrt(5)/4]],lines:['O B D A O','O C'],guide:['O D'],right:['O B D','O A D'],offsets:{B:[-11,16],O:[6,17],D:[-13,-5],A:[4,-11],C:[12,13]}};
  layouts.nbkSecant = {points:nbkPoints('B','O','C','A','D','E','K'),arcs:nbkArc,extent:[[0,1]],lines:['E D B O C A E','B A D'],guide:['O K D'],right:['C B E','B A C','B K O'],offsets:{B:[-11,16],O:[0,17],C:[12,13],A:[12,-9],D:[-12,-4],E:[-10,-9],K:[-1,19]}};
  layouts.nbkMidpoints = {points:nbkPoints('B','C','A','D','E','K','I','H','M'),lines:['E D B H C I A E','B K A','A M H'],guide:['D M C','K M I'],right:['B A C','A H C'],offsets:{B:[-11,15],C:[12,13],A:[7,-14],D:[-12,-5],E:[-10,-9],K:[-10,-8],I:[10,-9],H:[0,17],M:[12,18]}};

  layouts.giangBienTower = {points:{C:[0,0],A:[8.6,0],B:[8.6,8.6*Math.tan(34*Math.PI/180)]},lines:['C A B C'],right:['C A B'],offsets:{C:[-10,15],A:[12,15],B:[10,-9]}};
  // Both Giang Biên versions use the same geometry under different labels.
  for (const [id, S, V, H, D, E] of [['giang01','A','C','H','D','E'],['giang02','M','A','I','N','P']]) {
    const points = {O:[0,0],[S]:[5/3,0],B:[.6,.8],[V]:[.6,-.8],[H]:[.6,0],[D]:[-.936,.352],[E]:[2.136,-.352]};
    const pick = (...names) => Object.fromEntries(names.map(name => [name, points[name]]));
    layouts[id+'Cyclic'] = {points:pick('O',S,'B',V),circles:circle,guideCircles:[[5/6,0,5/6]],lines:[`O B ${S} ${V} O`],guide:[`O ${S}`],right:[`O B ${S}`,`O ${V} ${S}`],offsets:{O:[-9,15],[S]:[10,-9],B:[5,-10],[V]:[8,17]}};
    layouts[id+'Projection'] = {points:pick('O',S,'B',V,H),circles:circle,lines:[`O B ${S} ${V} O`,`O ${H} ${S}`,`B ${H} ${V}`],right:[`O B ${S}`,`O ${H} B`],offsets:{O:[-11,12],[S]:[11,13],[H]:[10,8],B:[8,-9],[V]:[8,17]}};
    layouts[id+'Concurrency'] = {points,circles:circle,lines:[`B ${S} ${E} ${V} ${D} B`,`B ${H} ${V}`],guide:[`O ${H} ${S}`,`O B`,`${D} ${H} ${E}`],right:[`O B ${E}`],offsets:{O:[-4,16],[S]:[12,-9],B:[-1,-11],[V]:[12,15],[H]:[12,11],[D]:[-11,-6],[E]:[11,14]}};
  }

  layouts.ducGiangSegments = {points:{A:[-1,0],O:[0,0],B:[1,0],C:[0,1]},arcs:[['A','C',1,1],['C','B',1,1]],lines:['A O B C A'],guide:['O C'],right:['B O C'],offsets:{A:[-11,13],B:[12,13],O:[0,17],C:[0,-10]}};
  const dgTangent = Math.sqrt(7)/4;
  const dg = {H:[-2,0],E:[-2,2],O:[0,0],A:[-1,0],B:[1,0],I:[-.25,.25],K:[-.5,0],J:[-.25,0],M:[-.25+dgTangent,.25+dgTangent],N:[-.25-dgTangent,.25-dgTangent]};
  const dgPoints = (...names) => Object.fromEntries(names.map(name => [name, dg[name]]));
  layouts.ducGiangCyclic = {points:dgPoints('H','E','O','M','N'),circles:circle,guideCircles:[[-1,1,Math.SQRT2]],lines:['H E M O N E','H O'],guide:['E O'],right:['E H O','E M O','E N O'],offsets:{H:[-12,14],E:[-11,-8],O:[11,12],M:[10,-10],N:[-8,16]}};
  layouts.ducGiangProjection = {points:dgPoints('H','E','O','I','K'),lines:['H E I O K H','I K'],right:['E H O','O I K'],offsets:{H:[-11,16],E:[-8,-9],O:[12,13],K:[-7,18],I:[12,-6]}};
  layouts.ducGiangChord = {points:dgPoints('E','O','M','N','I'),circles:circle,lines:['E I O M E','N I M'],right:['O M E','M I O'],offsets:{E:[-11,-8],O:[10,13],M:[10,-9],N:[-10,14],I:[-10,14]}};
  layouts.ducGiangArea = {points:dgPoints('H','E','O','I','K','J'),lines:['H E I O J K H','I K'],guide:['I J'],right:['E H O','I J O'],offsets:{H:[-11,16],E:[-8,-9],O:[12,13],K:[-5,17],I:[10,-6],J:[1,17]}};
  layouts.ducGiangBox = {points:{A:[0,1],B:[.7,1.6],C:[2.7,1.6],D:[2,1],M:[0,0],N:[.7,.6],P:[2.7,.6],Q:[2,0]},lines:['A B C D A M Q P C','Q D'],guide:['M N P','N B'],offsets:{A:[-10,-6],B:[-9,-9],C:[10,-9],D:[9,14],M:[-10,16],N:[-10,-8],P:[12,12],Q:[8,17]}};

  const ttInner = 50/55;
  layouts.tanTrieuPath = {points:{O:[0,0],U:[ttInner,0],V:[1,0]},circles:[[0,0,1],[0,0,ttInner]],rings:[[0,0,1,ttInner]],lines:['O U V'],offsets:{U:[-3,19],V:[10,-8]}};
  const ttCos = 1/Math.sqrt(5), ttK = [ttCos,2*ttCos];
  const tt = {...semi,H:[.2,.4],K:ttK,F:semi.M.map(x=>x*ttCos),E:ttK.map((x,i)=>x+(1-ttCos)*semi.M[i])};
  const ttPoints = (...names) => Object.fromEntries(names.map(name => [name, tt[name]]));
  layouts.tanTrieuCyclic = {points:ttPoints('A','O','B','C','M'),extent:[[0,1]],arcs:[['A','B',1,1]],guideCircles:[[-.5,.25,Math.sqrt(5)/4]],lines:['C A O B','C M O'],guide:['O C'],right:['O A C','O M C'],offsets:{A:[-10,16],O:[2,17],B:[11,14],C:[-12,0],M:[-7,-11]}};
  layouts.tanTrieuMidline = {points:ttPoints('A','O','B','C','M','H','D'),arcs:[['A','B',1,1]],lines:['A O B D M C A','A M H B'],guide:['O H D','O M'],right:['A M B','O H M','O M D','O B D'],offsets:{A:[-11,16],O:[0,17],B:[10,16],C:[-11,-3],M:[-9,-11],H:[12,10],D:[11,-5]}};
  layouts.tanTrieuPerpendicular = {points:ttPoints('O','M','H','K','E','F'),lines:['O H K E M F O','F K'],guide:['M H E','M K'],right:['K H M','K E M','M F K'],offsets:{O:[-11,15],M:[-11,-8],H:[16,10],K:[13,-1],E:[0,-10],F:[-15,3]}};

  const fanEdge = [Math.cos(Math.PI/12),Math.sin(Math.PI/12)];
  layouts.nguyenDuFan = {points:{O:[0,0],A:[-fanEdge[0],fanEdge[1]],B:fanEdge,U:[-.4*fanEdge[0],.4*fanEdge[1]],V:fanEdge.map(x=>.4*x)},extent:[[0,1]],lines:['A U O V B'],arcs:[['A','B',1,1],['U','V',.4,1]],offsets:{O:[0,18],A:[-9,11],B:[11,10],U:[-9,17],V:[9,17]}};
  const nd = {A:[-1,0],O:[0,0],B:[1,0],C:[.6,.8],M:[-1,2],F:[5/3,0],D:[0,2],H:[0,1.25],I:[-.5,1],G:[1.5,2]};
  const ndPoints = (...names) => Object.fromEntries(names.map(name => [name, nd[name]]));
  const ndArc = [['A','B',1,1]];
  layouts.nguyenDuCyclic = {points:ndPoints('A','O','B','C','M'),arcs:ndArc,guideCircles:[[-.5,1,Math.sqrt(5)/2]],lines:['O A M C O','O B'],guide:['O M'],right:['O A M','O C M'],offsets:{A:[-12,15],O:[4,17],B:[13,12],C:[14,-4],M:[-9,-10]}};
  layouts.nguyenDuTangent = {points:ndPoints('A','O','B','C','M','F'),arcs:ndArc,lines:['M A O B F C M','A C','C B','O C'],guide:['O M'],right:['O C F','A C B'],offsets:{A:[-12,15],O:[-7,18],B:[-3,18],F:[12,13],C:[13,0],M:[-11,-10]}};
  layouts.nguyenDuCollinear = {points:ndPoints('A','O','B','C','M','D','H','I','G'),arcs:ndArc,lines:['M A O B C D O','M I O C G','M H C'],guide:['M D G','I H G'],right:['O I H','A O D'],offsets:{A:[-12,16],O:[-2,18],B:[12,15],C:[15,-5],M:[-12,-8],D:[-2,-10],H:[13,14],I:[-14,0],G:[12,-9]}};

  layouts.nguyenTruongToGarden = {points:{A:[0,0],B:[16,0],C:[16,9],D:[0,9],E:[18,0],F:[18,12],G:[0,12]},lines:['A B E F G D A'],guide:['B C D'],offsets:{A:[-10,15],B:[-4,17],C:[-10,15],D:[-12,2],E:[12,16],F:[10,-9],G:[-9,-10]}};

  const nsl = {O:[0,0],M:[2,0],A:[.5,-r],B:[.5,r],D:[-.5,-r],H:[.5,0],L:[-.5,0],N:[.5,-3*r/5],K:[.5,-5*r/3]};
  const nslPoints = (...names) => Object.fromEntries(names.map(name => [name,nsl[name]]));
  layouts.ngoSiLienCyclic = {points:nslPoints('O','M','A','B'),circles:circle,guideCircles:[[1,0,1]],lines:['O B M A O'],guide:['O M'],right:['O B M','O A M'],offsets:{A:[5,17],B:[4,-10],O:[-10,14],M:[11,13]}};
  layouts.ngoSiLienProduct = {points:nslPoints('O','M','A','B','D','H'),circles:circle,lines:['M A D O B M','O A','B H A'],guide:['O H M'],right:['M A O','D A B','B H O'],offsets:{A:[11,14],B:[0,-10],O:[-11,-5],M:[11,12],D:[-10,16],H:[7,17]}};
  layouts.ngoSiLienAuxiliary = {points:nslPoints('O','M','A','B','D','H','L','N','K'),lines:['L O H M N D K A N H B','D A','D L','O D','O A'],right:['O L D','O H N','O D K','D A K'],offsets:{A:[13,7],B:[0,-9],O:[-4,-9],H:[0,-9],M:[11,10],D:[-12,3],L:[-10,-8],N:[13,0],K:[8,17]}};
  layouts.ngoSiLienPerpendicular = {points:nslPoints('O','H','M','N','K'),lines:['O H M K N H','O N'],right:['O H N'],offsets:{O:[-11,-8],H:[0,-9],M:[12,10],N:[-12,0],K:[7,17]}};

  layouts.hoangLietDive = {points:{A:[0,0],C:[Math.cos(21*Math.PI/180),0],B:[Math.cos(21*Math.PI/180),-Math.sin(21*Math.PI/180)]},lines:['A C B A'],right:['A C B'],offsets:{A:[-10,-8],C:[10,-8],B:[11,15]}};
  const hl = {O:[0,0],M:[2,0],A:[1.6,.8],B:[.5,r],C:[.5,-r],H:[.5,0],K:[.5,.25]};
  const hlPoints = (...names) => Object.fromEntries(names.map(name => [name, hl[name]]));
  layouts.hoangLietCyclic = {points:hlPoints('O','M','A','B'),circles:circle,guideCircles:[[1,0,1]],lines:['O A M B O'],guide:['O M'],right:['O A M','O B M'],offsets:{O:[-10,14],M:[11,13],A:[9,-10],B:[-7,-10]}};
  layouts.hoangLietTangents = {points:hl,circles:circle,lines:['O K A M B K H C M','O B','O C','O H M'],right:['O A M','O B M','O C M','O H B'],offsets:{O:[-10,15],M:[11,13],A:[10,-5],B:[-7,-10],C:[0,17],K:[-13,-5],H:[9,14]}};
  // Same parallel-line construction as Ngọc Thụy, with the labels of this paper.
  layouts.hoangLietMidpoint = {points:{B,C,L,M:A,E:D,G:E,I:K},lines:['B E L B','B C'],guide:['E M','C I G'],right:['E B M','C G B'],offsets:{E:[-10,15],B:[-4,-9],G:[-8,3],C:[0,17],I:[5,16],L:[10,13],M:[5,-9]}};

  layouts.nhatTanPizza = {points:{O:[0,0],A:[1,0],B:[.5,r]},circles:circle,sectors:[['O','A','B',1,0]],lines:['A O B'],offsets:{O:[-10,15],A:[12,4],B:[10,-7]}};
  const {B:ntC,...ntProjection} = layouts.ngocLamProjection.points;
  layouts.nhatTanProjection = {...layouts.ngocLamProjection,points:{...ntProjection,C:ntC},lines:['C H M C','D H J'],right:['M H C','H J D'],offsets:{...layouts.ngocLamProjection.offsets,C:[9,-8]}};

  // Hà Nội, tuyển sinh lớp 10. Add construction lines only at the step that uses them.
  {
    // 2026: AB = 15, AC = 20, BH = 10. Project C onto BE and BM, H onto BM.
    const project = ([x,y], [u,v]) => {
      const k = (x*u+y*v)/(u*u+v*v);
      return [k*u,k*v];
    };
    const B=[0,0], C=[25,0], A=[9,12], H=[6,8], D=[6,0], E=[6,14.25], M=[3,12];
    const F=project(C,E), K=project(C,M), P=project(H,M);
    const common = {
      circles:[[12.5,0,12.5]],
      offsets:{A:[12,-7],B:[-12,9],C:[13,7],H:[13,-5],D:[1,18],E:[0,-10],M:[-13,-3],F:[-15,0],K:[-14,4],P:[-14,0],X:[14,8],N:[-2,18],O:[0,18]},
    };
    layouts.hn26a = {points:{A,B,C,H,D,E}, lines:['B A C B','E A','E D'], guide:['C H'],
      guideCircles:[[15.5,4,Math.hypot(19,8)/2]], right:['H A C','H D C'], offsets:common.offsets};
    layouts.hn26b = {...common, points:{A,B,C,D,E,F,H,M,O:[12.5,0]},
      lines:['B A C B','E A','E D','C F','M D','A M'], guide:['B E','M E','M H','D A'], right:['H D C','B A C']};
    layouts.hn26c = {points:{A,B,C,D,H,M,K,P,X:[3,4],N:[3,0]},
      lines:['B A C B','B M A','C K','M H'], guide:['M N','H P','H K','H D'],
      right:['M N B','B K C','H P M'], offsets:common.offsets};
  }
  {
    // 2025: AD = 7, BD = 3, DC = 7. H and E reflect across BC.
    const A=[3,7], B=[0,0], C=[10,0], D=[3,0], E=[3,-3], O=[5,2], K=[-18/29,-42/29], S=[5.8,0];
    const common = {circles:[[5,2,Math.sqrt(29)]],
      offsets:{A:[-6,-12],B:[-12,2],C:[11,6],D:[10,16],E:[0,18],K:[-12,9],O:[14,-2],S:[7,16],H:[12,5],I:[-12,-2]}};
    layouts.hn25a = {...common, points:{A,B,C,D,E,K,O}, lines:['K A C B','A E K','B E C'],
      guideCircles:[[1.5,-1.5,Math.sqrt(4.5)]], right:['B D E','E K B']};
    layouts.hn25b = {...common, points:{A,B,C,D,E,K,O,S,H:[3,3],I:[1.5,3.5]},
      lines:['K A C B','A E K','B E C','A S'], guide:['C H K D','S I'], right:['B D E','E K B']};
  }
  {
    // 2024: unit circle; N is the foot of M on the tangent AB.
    const y = Math.sqrt(.84), A=[-2.5,0], B=[-.4,y], C=[-.4,-y], O=[0,0], D=[.4,-y], H=[-.4,0];
    const M=[-.4,-1.9], N=[B[0]+y*(M[1]-y)/2.5,B[1]+.16*(M[1]-y)], J=[(N[0]+M[0])/2,(N[1]+M[1])/2];
    const E=[A[0]+2.9*5.25/9.25,-y*5.25/9.25];
    const common = {circles:circle, offsets:{A:[-14,4],B:[-5,-12],C:[13,12],O:[12,5],H:[-12,-6],D:[9,13],E:[-12,-5],M:[4,17],N:[-6,-11],J:[-10,12]}};
    layouts.hn24a = {...common, points:{A,B,C,O,D,E,H},lines:['A B D A C O A','B C','B E','H D'],
      guideCircles:[[-1.25,0,1.25]],right:['A B O','A C O','B E A','A H B']};
    layouts.hn24b = {...common, points:{A,B,C,O,D,E,H,M,N,J},lines:['A B D A C','B M N','A O','B J'],
      guide:['H D','C D'],right:['M N B','B C D']};
  }

  // THCS Mỹ Đình 2. Split the bisector and midpoint arguments to keep the labels legible.
  {
    const D=[-4,0], E=[4,0], F=[-2,6], O=[0,2], P=[2,-2], N=[-2,0];
    const radius = Math.sqrt(20);
    const common = {circles:[[0,2,radius]],
      offsets:{D:[-13,5],E:[14,6],F:[-8,-10],N:[-10,15],O:[12,2],P:[8,14],H:[-8,17],G:[-9,15],M:[-13,-5],Q:[12,2],K:[1,18]}};
    layouts.md26b = {...common, points:{D,E,F,O,N,P,G:[-2+12/(4+radius),0],H:[0,2-radius]},
      lines:['F D E F','F P E','F N','F H E'], right:['F N E','F E P']};
    layouts.md26c = {...common, points:{D,E,F,O,N,P,M:[-3.2,2.4],Q:[1.6,-1.2],K:[0,0]},
      lines:['F D E F','F P','F N','M E Q'], guide:['M K Q'],
      guideCircles:[[1,3,Math.sqrt(18)]], right:['F N E','E M F','E Q F']};
    layouts.md21 = {
      points:{A:[.2,2.4],B:[-1,0],C:[1,0],D:[.8,.6],E:[-.6,.8],H:[.2,.4],O:[0,0],K:[-.2,-.4],I:[0,1],J:[.2,1.4]},
      arcs:[['B','C',1,1]], guideCircles:[[.2,1.4,1]],
      lines:['B A C B','B D O E C','B K C'], guide:['A H','J D','A K','B I C'],
      right:['A D B','A E C','A B K','A C K'],
      offsets:{A:[0,-10],B:[-13,6],C:[13,6],D:[14,0],E:[-15,0],H:[10,13],O:[10,15],I:[-11,-9],J:[12,-4],K:[-5,17]},
    };
  }

  function render(id, caption) {
    const s = layouts[id];
    if (!s) throw new Error(`Unknown exam diagram: ${id}`);
    const bounds = Object.values(s.points).concat(s.extent || []);
    for (const [x,y,radius] of [...(s.circles || []), ...(s.guideCircles || [])]) bounds.push([x-radius,y-radius],[x+radius,y+radius]);
    const xs=bounds.map(p=>p[0]), ys=bounds.map(p=>p[1]);
    const xmin=Math.min(...xs), xmax=Math.max(...xs), ymin=Math.min(...ys), ymax=Math.max(...ys);
    const scale=Math.min(390/(xmax-xmin),260/(ymax-ymin));
    const width=Math.ceil((xmax-xmin)*scale)+68, height=Math.ceil((ymax-ymin)*scale)+64;
    const xy=([x,y])=>[34+(x-xmin)*scale,32+(ymax-y)*scale];
    const point=name=>xy(s.points[name]);
    const poly=(path,guide=false)=>`<polyline class="${guide?'guide':'edge'}" points="${path.split(' ').map(point).join(' ')}"/>`;
    const toCircles=(circles,cls)=>(circles||[]).map(([x,y,r])=>{const [cx,cy]=xy([x,y]);return `<circle class="${cls}" cx="${cx}" cy="${cy}" r="${scale*r}"/>`;});
    const circles=[...toCircles(s.circles,'edge'),...toCircles(s.guideCircles,'guide')];
    const rings=(s.rings||[]).map(([x,y,out,inside])=>{const [cx,cy]=xy([x,y]);return `<circle cx="${cx}" cy="${cy}" r="${scale*(out+inside)/2}" fill="none" stroke="#c5e8e4" stroke-width="${scale*(out-inside)}"/>`;});
    const sectors=(s.sectors||[]).map(([c,a,b,r,sweep])=>`<path class="edge" style="fill:#c5e8e4" d="M ${point(c)} L ${point(a)} A ${r*scale} ${r*scale} 0 0 ${sweep} ${point(b)} Z"/>`);
    const marks=(s.right||[]).map(names=>{const [a,v,b]=names.split(' ').map(point);const arm=p=>p.map((x,i)=>7*(x-v[i])/Math.hypot(p[0]-v[0],p[1]-v[1]));const p=arm(a),q=arm(b);return `<polyline class="edge" points="${[p,p.map((x,i)=>x+q[i]),q].map(t=>t.map((x,i)=>x+v[i])).join(' ')}"/>`;});
    const arcs=(s.arcs||[]).map(([a,b,r,sweep])=>`<path class="edge" d="M ${point(a)} A ${r*scale} ${r*scale} 0 0 ${sweep} ${point(b)}"/>`);
    const labels=Object.entries(s.points).map(([name,p])=>{const [x,y]=xy(p);const [dx,dy]=s.offsets?.[name]||[8,-7];return `<circle class="dot" cx="${x}" cy="${y}" r="2.3"/><text x="${x+dx}" y="${y+dy}" text-anchor="middle">${name}</text>`;});
    return `<figure class="exam-diagram"><svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${escapeHtml(caption)}">${[...rings,...sectors,...circles,...s.lines.map(p=>poly(p)),...(s.guide||[]).map(p=>poly(p,true)),...arcs,...marks,...labels].join('')}</svg><figcaption>${escapeHtml(caption)}</figcaption></figure>`;
  }
  return render;
})();
