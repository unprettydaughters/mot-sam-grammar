// 연습문제 — 과당 7문제
// t: scene 장면(4지선다) · choice 고르기(4지선다) · order 순서 맞추기

const quizData = {
  1: { core: "영어는 **먼저 나온 쪽이 주인공**이에요. 주어 → 동사 → 목적어.", qs: [
    {"t":"order","ctx":"EP.1, 민준이 못난이에게 다가가 말하며","q":"민준의 대사 '나는 네가 필요해.'를 평서문으로 순서대로 놓으세요","words":["you","I","need"],"a":"I need you.","tr":"누가: I | 한다: need | 누구를: you","why":"주어 I 바로 뒤에 동사. 세 칸이 순서대로 차요."},
    {"t":"order","q":"'미나가 준을 사랑해.'를 평서문으로 순서대로 놓으세요","words":["Jun","Mina","loves"],"a":"Mina loves Jun.","tr":"누가: Mina | 한다: loves | 누구를: Jun","why":"사랑하는 쪽(주어)이 맨 앞. Mina가 앞이라 미나가 사랑해요."},
    {"t":"order","q":"'준이 미나를 사랑해.'를 평서문으로 순서대로 놓으세요","words":["loves","Mina","Jun"],"a":"Jun loves Mina.","tr":"누가: Jun | 한다: loves | 누구를: Mina","why":"같은 단어인데 Jun이 앞이라 사랑하는 쪽이 바뀌어요."},
    {"t":"order","q":"'준이 미나를 좋아해.'를 평서문으로 순서대로 놓으세요","words":["Mina","Jun","likes"],"a":"Jun likes Mina.","tr":"누가: Jun | 한다: likes | 누구를: Mina","why":"좋아하는 사람이 맨 앞, 대상이 맨 뒤."},
    {"t":"order","q":"'나는 피자를 먹어.'를 평서문으로 순서대로 놓으세요","words":["pizza","I","eat"],"a":"I eat pizza.","tr":"누가: I | 한다: eat | 무엇을: pizza","why":"주어 → 동사 → 목적어. 먹는 사람이 먼저."},
    {"t":"order","q":"'우리는 영어를 공부해.'를 평서문으로 순서대로 놓으세요","words":["English","We","study"],"a":"We study English.","tr":"누가: We | 한다: study | 무엇을: English","why":"공부하는 사람(We)이 맨 앞. 영어가 맨 뒤."},
    {"t":"order","q":"'내 여동생은 그림을 그려.'를 평서문으로 순서대로 놓으세요","words":["draws","pictures","My sister"],"a":"My sister draws pictures.","tr":"누가: My sister | 한다: draws | 무엇을: pictures","why":"우리말처럼 동사를 맨 뒤에 두지 않아요. 동사는 주어 바로 뒤."}
  ] },
  2: { core: "문장 앞 **기관차 두 칸**(주어 → 동사)이 뼈대. 뒤는 짐칸.", qs: [
    {"t":"order","ctx":"EP.2, 못난이가 노트를 품고 혼잣말로","q":"못난이의 대사 '걔가 내 글을 읽었어.'를 평서문으로 순서대로 놓으세요","words":["my words","He","read"],"a":"He read my words.","tr":"누가: He | 한다: read | 무엇을: my words","why":"기관차 두 칸 He(누가) → read(한다)가 먼저. my words는 뒤에 실린 짐."},
    {"t":"order","q":"'개가 달려.'를 평서문으로 순서대로 놓으세요","words":["runs","dog","The"],"a":"The dog runs.","tr":"누가: The dog | 한다: runs","why":"주어 The dog 바로 뒤에 동사 runs. 기관차 두 칸이 앞에 서요."},
    {"t":"order","q":"'내 친구는 서울에 살아.'를 평서문으로 순서대로 놓으세요","words":["Seoul","lives in","My friend"],"a":"My friend lives in Seoul.","tr":"누가: My friend | 한다: lives | 짐: in Seoul","why":"My friend → lives가 앞 두 칸. in Seoul은 뒤에 실린 짐칸."},
    {"t":"order","q":"'준은 버스 정류장에서 기다려.'를 평서문으로 순서대로 놓으세요","words":["the bus stop","Jun","waits at"],"a":"Jun waits at the bus stop.","tr":"누가: Jun | 한다: waits | 짐: at the bus stop","why":"뼈대는 Jun waits. at the bus stop은 뒤에 실린 짐칸이에요."},
    {"t":"order","q":"'새는 아침에 노래해.'를 평서문으로 순서대로 놓으세요","words":["the morning","sings in","bird","The"],"a":"The bird sings in the morning.","tr":"누가: The bird | 한다: sings | 짐: in the morning","why":"뼈대는 The bird sings. in the morning은 짐칸이라 맨 뒤."},
    {"t":"order","q":"'우리 팀은 방과 후에 연습해.'를 평서문으로 순서대로 놓으세요","words":["school","practices after","team","Our"],"a":"Our team practices after school.","tr":"누가: Our team | 한다: practices | 짐: after school","why":"기관차 Our team practices가 먼저, after school은 뒤 짐칸."},
    {"t":"order","q":"'우리 할아버지는 공원에서 걸으셔.'를 평서문으로 순서대로 놓으세요","words":["the park","walks in","grandfather","My"],"a":"My grandfather walks in the park.","tr":"누가: My grandfather | 한다: walks | 짐: in the park","why":"우리말은 동사가 맨 끝이지만 영어는 주어 바로 뒤에 동사(walks)."}
  ] },
  3: { core: "주어 → 동사 → 목적어 **세 칸 틀**에 낱말만 갈아 끼워요.", qs: [
    {"t":"order","ctx":"EP.3, 삼돌이가 가방을 툭 던지며","q":"삼돌이의 대사 '너는 일주일을 받는 거야.'를 You로 시작하는 평서문으로 순서대로 놓으세요","words":["one week","You","get"],"a":"You get one week.","tr":"누가: You | 한다: get | 무엇을: one week","why":"You(주어) → get(동사) → one week(목적어). 「너는 받는다, 일주일을」 순서예요."},
    {"t":"order","q":"'나는 김밥을 먹어.'를 평서문으로 순서대로 놓으세요","words":["gimbap","I","eat"],"a":"I eat gimbap.","tr":"누가: I | 한다: eat | 무엇을: gimbap","why":"나 → 먹는다 → 김밥을. 동사가 두 번째 칸이에요."},
    {"t":"order","q":"'나는 음악을 좋아해.'를 평서문으로 순서대로 놓으세요","words":["music","like","I"],"a":"I like music.","tr":"누가: I | 한다: like | 무엇을: music","why":"틀은 그대로, 낱말만 갈아 끼워요. 동사는 두 번째."},
    {"t":"order","q":"'나는 내 작은 강아지를 사랑해.'를 평서문으로 순서대로 놓으세요","words":["my little dog","I","love"],"a":"I love my little dog.","tr":"누가: I | 한다: love | 무엇을: my little dog","why":"목적어 my little dog은 낱말이 셋이어도 세 번째 한 칸."},
    {"t":"order","q":"'우리 엄마가 저녁을 요리해.'를 평서문으로 순서대로 놓으세요","words":["dinner","cooks","My mom"],"a":"My mom cooks dinner.","tr":"누가: My mom | 한다: cooks | 무엇을: dinner","why":"주어 My mom → 동사 cooks → 목적어 dinner. 순서가 뜻이에요."},
    {"t":"order","q":"'엠마가 창문을 열어.'를 평서문으로 순서대로 놓으세요","words":["window","opens","Emma","the"],"a":"Emma opens the window.","tr":"누가: Emma | 한다: opens | 무엇을: the window","why":"Emma(주어) → opens(동사) → the window(목적어)."},
    {"t":"order","q":"'미나는 자기 새 노래를 써.'를 평서문으로 순서대로 놓으세요","words":["song","her","writes","new","Mina"],"a":"Mina writes her new song.","tr":"누가: Mina | 한다: writes | 무엇을: her new song","why":"우리말처럼 동사를 맨 끝에 두지 않아요. 동사는 두 번째 칸."}
  ] },
  4: { core: "긴 주어는 **한 덩어리**. He·She·It·They로 바꿔 보면 진짜 동사가 남아요.", qs: [
    {"t":"order","ctx":"「우리들의 리듬」 4화, 민준이","q":"'우리 셋은 한 팀이야.'를 The로 시작해 순서대로 놓으세요","words":["are","The three of us","a team"],"a":"The three of us are a team.","tr":"누가: The three of us | 한다: are | 짐: a team","why":"긴 첫 칸 The three of us는 We 하나예요. 그 뒤가 동사."},
    {"t":"order","ctx":"「우리들의 리듬」 4화, 삼돌이가 게시판 사진을 보며","q":"'오른쪽 여자애, 표정 심각하네.'를 The로 시작해 순서대로 놓으세요","words":["serious","looks","The girl on the right"],"a":"The girl on the right looks serious.","tr":"누가: The girl on the right | 한다: looks | 짐: serious","why":"덩어리를 She로 바꾸면 She looks serious."},
    {"t":"order","ctx":"「우리들의 리듬」 4화, 삼돌이가","q":"'서류판 든 저 남자, 뭐든 혼자 정해.'를 The로 시작해 순서대로 놓으세요","words":["everything","The guy with the clipboard","decides"],"a":"The guy with the clipboard decides everything.","why":"덩어리는 He. 그 뒤의 decides가 동사."},
    {"t":"order","ctx":"「우리들의 리듬」 4화, 삼돌이가","q":"'이 종이에 적힌 글, 네 거야?'를 The로 시작해 순서대로 놓으세요","words":["yours","are","The words on this page"],"a":"The words on this page are yours?","why":"긴 첫 칸을 다 채운 뒤에 are. 끝을 올려 묻는 말이에요."},
    {"t":"order","ctx":"「우리들의 리듬」 4화, 못난이가","q":"'그걸 쓴 사람이 나야.'를 The로 시작해 순서대로 놓으세요","words":["is","me","who wrote them","The one"],"a":"The one who wrote them is me.","tr":"누가: The one who wrote them | 한다: is | 짐: me","why":"wrote는 덩어리 속 설명. 진짜 동사는 is."},
    {"t":"order","ctx":"「우리들의 리듬」 4화, 민준이","q":"'네가 한 동작이 우리 엔딩이야.'를 That으로 시작해 순서대로 놓으세요","words":["our ending","That move you made","is"],"a":"That move you made is our ending.","tr":"누가: That move you made | 한다: is | 짐: our ending","why":"made는 덩어리 속 설명. 진짜 동사는 is."},
    {"t":"order","ctx":"「우리들의 리듬」 4화, 못난이가","q":"'한 번도 안 웃던 애가 웃고 있어.'를 The로 시작해 순서대로 놓으세요","words":["is smiling","who never smiles","The girl"],"a":"The girl who never smiles is smiling.","why":"who never smiles는 The girl을 설명해요. 동사는 is smiling."}
  ] },
  5: { core: "셀 수 있는 것엔 **딱지**. 하나면 a(an) 같은 앞말, 여럿이면 -s.", qs: [
    {"t":"order","ctx":"「우리들의 리듬」 5화, 엄마가 전화로","q":"'새 일자리 구했어.'를 I로 시작해 순서대로 놓으세요","words":["new job","I","a","got"],"a":"I got a new job.","why":"일자리 하나라 a. 꾸미는 new 앞에 붙어요."},
    {"t":"order","ctx":"「우리들의 리듬」 5화, 삼돌이가 떠나며","q":"'새 춤꾼 구해.'를 Find로 시작해 순서대로 놓으세요","words":["new dancer","Find","a"],"a":"Find a new dancer.","why":"누구든 한 명이라 a."},
    {"t":"order","ctx":"「우리들의 리듬」 5화, 민준이","q":"'하지만 우린 한 팀이잖아!'를 But으로 시작해 순서대로 놓으세요","words":["a team","But","we're"],"a":"But we're a team!","why":"팀 하나 → a team."},
    {"t":"order","ctx":"「우리들의 리듬」 5화, 삼돌이가 가방을 잡으며","q":"'2년에 학교가 세 곳이야.'를 Three로 시작해 순서대로 놓으세요","words":["two years","Three schools","in"],"a":"Three schools in two years.","why":"학교도 year도 여럿이라 -s."},
    {"t":"order","ctx":"「우리들의 리듬」 1화, 민준이","q":"'우린 세 명이 필요해.'를 We로 시작해 순서대로 놓으세요","words":["three people","We","need"],"a":"We need three people.","why":"person의 여럿은 people. 모양이 바뀌어서 -s가 없어요."},
    {"t":"order","ctx":"「우리들의 리듬」 3화, 삼돌이가","q":"'난 단체는 안 해.'를 I로 시작해 순서대로 놓으세요","words":["groups","I","don't do"],"a":"I don't do groups.","why":"단체를 통틀어 말해서 groups."},
    {"t":"order","ctx":"「우리들의 리듬」 9화, 삼돌이가 웃으며","q":"'우리 엉망이다.'를 We로 시작해 순서대로 놓으세요","words":["a mess","We","are"],"a":"We are a mess.","why":"엉망인 상태 하나 → a mess."}
  ] },
  6: { core: "숫자 **스위치**: 하나면 is + a, 여럿이면 are + s.", qs: [
    {"t":"order","ctx":"「우리들의 리듬」 6화, 못난이가 2층을 보며","q":"'2층에 창문이 하나 있어. 걔 방인가?'를 There로 시작해 순서대로 놓으세요","words":["upstairs","a window","Hers","There is"],"a":"There is a window upstairs. Hers?","why":"창문 하나라서 is + a."},
    {"t":"order","ctx":"「우리들의 리듬」 6화, 할머니가","q":"'화분이 많이 있단다.'를 There로 시작해 순서대로 놓으세요","words":["many pots","are","There"],"a":"There are many pots.","why":"여럿이라 are + pots."},
    {"t":"order","ctx":"「우리들의 리듬」 6화, 못난이가","q":"'내 이야기에는 여자애가 한 명 있어.'를 There로 시작해 순서대로 놓으세요","words":["in my story","There is","a girl"],"a":"There is a girl in my story.","why":"한 명이라 is + a girl."},
    {"t":"order","ctx":"「우리들의 리듬」 6화, 삼돌이가 방에서","q":"'이제 상자만 있네.'를 There로 시작해 순서대로 놓으세요","words":["now","only boxes","There are"],"a":"There are only boxes now.","why":"상자가 여럿이라 are + boxes."},
    {"t":"order","ctx":"「우리들의 리듬」 6화, 못난이가","q":"'그 애를 위한 자리가 있어.'를 There로 시작해 순서대로 놓으세요","words":["for her","There is","a place"],"a":"There is a place for her.","why":"자리 하나 → is + a place."},
    {"t":"order","ctx":"「우리들의 리듬」 6화, 민준이","q":"'사진이 다시 세 장 있어!'를 There로 시작해 순서대로 놓으세요","words":["again","There are","three photos"],"a":"There are three photos again!","why":"셋이라 are + photos."},
    {"t":"order","ctx":"「우리들의 리듬」 1화, 민준이","q":"'우린 세 명이 필요해.'를 We로 시작해 순서대로 놓으세요","words":["three people","We","need"],"a":"We need three people.","why":"person의 여럿은 people."}
  ] },
  7: { core: "세는 건 **알갱이**, 못 세는 물은 **그릇**에 담아 세요.", qs: [
    {"t":"order","ctx":"「우리들의 리듬」 7화, 삼돌이가","q":"'우리 시간 별로 없어.'를 We로 시작해 순서대로 놓으세요","words":["much time","We","don't have"],"a":"We don't have much time.","why":"time은 못 세요. a도 s도 없이 much."},
    {"t":"order","ctx":"「우리들의 리듬」 7화, 민준이","q":"'음악 좀 꺼 줘.'를 Stop으로 시작해 순서대로 놓으세요","words":["Please","Stop","the music"],"a":"Stop the music. Please.","why":"music은 못 세서 -s가 없어요."},
    {"t":"order","ctx":"「우리들의 리듬」 7화, 못난이가 바닥을 닦으며","q":"'온통 물이야.'를 There's로 시작해 순서대로 놓으세요","words":["everywhere","There's","water"],"a":"There's water everywhere.","why":"못 세는 water는 하나처럼 is."},
    {"t":"order","ctx":"「우리들의 리듬」 7화, 못난이가","q":"'난 용기가 좀 필요해.'를 I로 시작해 순서대로 놓으세요","words":["some courage","I","need"],"a":"I need some courage.","why":"courage는 못 세요. some이 양을 말해요."},
    {"t":"order","ctx":"「우리들의 리듬」 7화, 민준이 칠판 앞에서","q":"'공간이 더 필요해.'를 It으로 시작해 순서대로 놓으세요","words":["more space","It","needs"],"a":"It needs more space.","why":"space는 못 세요. a도 s도 없어요."},
    {"t":"order","ctx":"「우리들의 리듬」 8화, 민준이","q":"'난 도움이 필요해.'를 I로 시작해 순서대로 놓으세요","words":["help","I","need"],"a":"I need help.","why":"help도 못 세는 말."},
    {"t":"order","ctx":"「우리들의 리듬」 1화, 민준이","q":"'우린 세 명이 필요해.'를 We로 시작해 순서대로 놓으세요","words":["need","We","three people"],"a":"We need three people.","why":"사람은 셀 수 있어요. person의 여럿이 people이라 -s는 없어요."}
  ] },
  8: { core: "**자리**를 지키고, **숫자**를 밝히고, he·she·it 뒤 동사에 **s**.", qs: [
    {"t":"order","ctx":"「우리들의 리듬」 6화, 못난이가 읽으며","q":"'그 애는 달아나. 숨어. 사라져.'를 She로 시작해 순서대로 놓으세요","words":["She disappears","She runs","She hides"],"a":"She runs. She hides. She disappears.","tr":"누가: She | 한다: disappears","why":"She 뒤 동사마다 s."},
    {"t":"order","ctx":"「우리들의 리듬」 6화, 못난이가","q":"'그 애는 돌아와.'를 She로 시작해 순서대로 놓으세요","words":["back","She","comes"],"a":"She comes back.","tr":"누가: She | 한다: comes | 짐: back","why":"She라서 comes."},
    {"t":"order","ctx":"「우리들의 리듬」 4화, 민준이","q":"'넌 춤, 얘는 글, 난 계획.'를 You로 시작해 순서대로 놓으세요","words":["I plan","You dance","She writes"],"a":"You dance. She writes. I plan.","why":"She 뒤에만 s. You와 I는 그대로."},
    {"t":"order","ctx":"「우리들의 리듬」 12화, 삼돌이가","q":"'얘는 글, 쟤는 계획, 난 춤.'를 She로 시작해 순서대로 놓으세요","words":["He plans","I dance","She writes"],"a":"She writes. He plans. I dance.","why":"She와 He는 s, I는 없음."},
    {"t":"order","ctx":"「우리들의 리듬」 1화, 민준이 세 명이 필요하다며","q":"'안 그러면 동아리가 닫혀.'를 Or로 시작해 순서대로 놓으세요","words":["closes","Or","the club"],"a":"Or the club closes.","tr":"누가: the club | 한다: closes","why":"the club은 it이라 closes."},
    {"t":"order","ctx":"「우리들의 리듬」 6화, 못난이가","q":"'그게 내가 원하는 끝이야.'를 That's로 시작해 순서대로 놓으세요","words":["I want","That's","the ending"],"a":"That's the ending I want.","why":"That's는 That is. I 뒤의 want엔 s가 없어요."},
    {"t":"order","ctx":"「우리들의 리듬」 7화, 못난이가","q":"'난 할 말이 많아.'를 I로 시작해 순서대로 놓으세요","words":["to say","I have","a lot"],"a":"I have a lot to say.","why":"I라서 has가 아니라 have."}
  ] },
  9: { core: "be 동사는 뜻이 없는 **빈 컵**. 주어와 상태를 등호처럼 이어요.", qs: [
    {"t":"order","ctx":"「상태창이 보인다」 1화, 하루가 속으로","q":"'나는 물 당번.'을 I로 시작해 순서대로 놓으세요","words":["water","am","boy","I","the"],"a":"I am the water boy.","why":"나 = 물 당번. am이 등호처럼 이어요."},
    {"t":"order","ctx":"「상태창이 보인다」 1화, 하루가","q":"'태오 선배는 스타.'를 Taeo로 시작해 순서대로 놓으세요","words":["a star","Taeo","is"],"a":"Taeo is a star.","why":"태오 = 스타. is가 등호처럼 이어요."},
    {"t":"order","ctx":"「상태창이 보인다」 1화, 윈도우가","q":"'너는 목마르다.'를 You로 시작해 순서대로 놓으세요","words":["thirsty","are","You"],"a":"You are thirsty.","why":"You 뒤에는 are. 너 = 목마른 상태."},
    {"t":"order","ctx":"「상태창이 보인다」 1화, 윈도우가","q":"'그는 긴장했다.'를 He로 시작해 순서대로 놓으세요","words":["is","He","nervous"],"a":"He is nervous.","why":"빈 컵 is에 nervous(긴장한)를 담아요."},
    {"t":"order","ctx":"「상태창이 보인다」 1화, 윈도우가","q":"'너는 벤치에 있다.'를 You로 시작해 순서대로 놓으세요","words":["on","You","the bench","are"],"a":"You are on the bench.","why":"뒤에 장소가 오면 「있다」로 옮겨요."},
    {"t":"order","ctx":"「상태창이 보인다」 2화, 윈도우가","q":"'그녀는 배가 고프다.'를 She로 시작해 순서대로 놓으세요","words":["hungry","is","She"],"a":"She is hungry.","why":"She = 배고픈 상태."},
    {"t":"order","ctx":"「상태창이 보인다」 2화, 윈도우가","q":"'나쁜 소식이다.'를 It으로 시작해 순서대로 놓으세요","words":["bad","is","news","It"],"a":"It is bad news.","why":"컵에는 상태뿐 아니라 이름(bad news)도 담겨요."}
  ] },
  10: { core: "행동은 **손발**의 일, 상태는 be가 다는 **명찰**. be 뒤에 상태 말이 오면 상태예요.", qs: [
    {"t":"order","ctx":"「상태창이 보인다」 4화, 윈도우가 태오를 읽으며","q":"'그의 손목이 다쳤다.'를 His로 시작해 순서대로 놓으세요","words":["is","wrist","hurt","His"],"a":"His wrist is hurt.","why":"손목에 지금 달린 명찰. be 뒤에 상태."},
    {"t":"order","ctx":"「상태창이 보인다」 2화, 하루가","q":"'너 배고프구나!'를 You로 시작해 순서대로 놓으세요","words":["hungry","are","You"],"a":"You are hungry!","why":"지금 너에게 달린 명찰: 배고픔."},
    {"t":"order","ctx":"「상태창이 보인다」 4화, 윈도우가","q":"'그는 두려워한다.'를 He로 시작해 순서대로 놓으세요","words":["is","He","afraid"],"a":"He is afraid.","why":"명찰: 겁남. be 뒤에 상태 말이 와요."},
    {"t":"order","ctx":"「상태창이 보인다」 4화, 윈도우가","q":"'거기가 약한 쪽이다.'를 That으로 시작해 순서대로 놓으세요","words":["is","his","weak side","That"],"a":"That is his weak side.","why":"that = 약한 쪽."},
    {"t":"order","ctx":"「상태창이 보인다」 4화, 하루가","q":"'괜찮아요?'를 Are로 시작해 순서대로 놓으세요","words":["you","Are","okay"],"a":"Are you okay?","why":"물을 때는 be(are)가 맨 앞으로 가요."},
    {"t":"order","ctx":"「상태창이 보인다」 3화, 윈도우가","q":"'그는 화가 났다.'를 He로 시작해 순서대로 놓으세요","words":["angry","is","He"],"a":"He is angry.","why":"지금 그에게 달린 명찰: 화남."},
    {"t":"order","ctx":"「상태창이 보인다」 6화, 윈도우가","q":"'그는 아프다.'를 He로 시작해 순서대로 놓으세요","words":["in","He","pain","is"],"a":"He is in pain.","why":"in pain = 아픔 속에 있는 상태."}
  ] },
  11: { core: "**좌석 셋**: I는 am, 한 명·하나는 is, You와 여럿은 are.", qs: [
    {"t":"order","ctx":"「상태창이 보인다」 3화, 윈도우가 상대를 읽으며","q":"'그의 왼쪽이 비어 있다.'를 His로 시작해 순서대로 놓으세요","words":["side","is","His","open","left"],"a":"His left side is open.","why":"하나(왼쪽)는 is 자리."},
    {"t":"order","ctx":"「상태창이 보인다」 3화, 차 감독이","q":"'태오는 빠진다.'를 Taeo로 시작해 순서대로 놓으세요","words":["is","Taeo","out"],"a":"Taeo is out.","why":"한 사람(태오)은 is 자리."},
    {"t":"order","ctx":"「상태창이 보인다」 3화, 차 감독이","q":"'하루, 네가 들어가.'를 You로 시작해 순서대로 놓으세요","words":["Haru","are","in","You"],"a":"You are in, Haru.","why":"You는 are 자리."},
    {"t":"order","ctx":"「상태창이 보인다」 3화, 하루가","q":"'제가 들어가요?'를 I로 시작해 순서대로 놓으세요","words":["am","in","I"],"a":"I am in?","why":"I는 am 자리."},
    {"t":"order","ctx":"「상태창이 보인다」 3화, 윈도우가","q":"'그는 느리다.'를 He로 시작해 순서대로 놓으세요","words":["slow","He","is"],"a":"He is slow.","why":"한 사람은 is."},
    {"t":"order","ctx":"「상태창이 보인다」 8화, 하루가","q":"'누구야?'를 Who로 시작해 순서대로 놓으세요","words":["are","you","Who"],"a":"Who are you?","why":"you의 짝은 are. 묻는 말이라 are가 you 앞으로."},
    {"t":"order","ctx":"「상태창이 보인다」 9화, 윈도우가","q":"'이제 우리는 이긴다.'를 Now로 시작해 순서대로 놓으세요","words":["going","are","Now","to win","we"],"a":"Now we are going to win.","why":"we는 여럿이라 are 자리."}
  ] },
  12: { core: "진행형은 **사진 한 장**. be + -ing, 지금 이 순간의 모습.", qs: [
    {"t":"order","ctx":"「상태창이 보인다」 10화, 윈도우가 경기를 보며","q":"'태오가 뛰고 있지 않다.'를 Taeo로 시작해 순서대로 놓으세요","words":["not","Taeo","playing","is"],"a":"Taeo is not playing.","why":"지금의 모습은 be + -ing. not은 be 뒤."},
    {"t":"order","ctx":"「상태창이 보인다」 7화, 윈도우가","q":"'그는 왼쪽으로 가고 있다.'를 He로 시작해 순서대로 놓으세요","words":["is","left","going","He"],"a":"He is going left.","why":"지금 이 순간의 사진: is + going."},
    {"t":"order","ctx":"「상태창이 보인다」 7화, 윈도우가","q":"'너는 잘하고 있다.'를 You로 시작해 순서대로 놓으세요","words":["doing","well","are","You"],"a":"You are doing well.","why":"You 뒤에 are + -ing."},
    {"t":"order","ctx":"「상태창이 보인다」 2화, 윈도우가","q":"'그녀는 뭔가 숨기고 있다.'를 She로 시작해 순서대로 놓으세요","words":["is","She","something","hiding"],"a":"She is hiding something.","why":"지금 숨기는 중: is + hiding."},
    {"t":"order","ctx":"「상태창이 보인다」 1화, 소리가","q":"'너 누구 보고 있어?'를 Who로 시작해 순서대로 놓으세요","words":["you","Who","at","looking","are"],"a":"Who are you looking at?","why":"물을 때는 are가 you 앞으로 가요."},
    {"t":"order","ctx":"「상태창이 보인다」 5화, 소리가","q":"'너 왜 자꾸 허공을 봐?'를 Why로 시작해 순서대로 놓으세요","words":["are","you","the air","staring","Why","at"],"a":"Why are you staring at the air?","why":"staring = 지금 뚫어지게 보는 중."},
    {"t":"order","ctx":"「아빠가 나로 등교했다」 5화, 유나가","q":"'뭘 봐?'를 What으로 시작해 순서대로 놓으세요","words":["are","you","looking","at","What"],"a":"What are you looking at?","why":"지금 보는 중: are + looking."}
  ] },
  13: { core: "**결과표**: 누가 했는지보다 지금 어떤 결과인지를 말해요.", qs: [
    {"t":"order","ctx":"「상태창이 보인다」 6화, 소리가","q":"'그럼 이겨야만 농구부가 산다는 거네?'를 So the club으로 시작해 순서대로 놓으세요","words":["is","So the club","if","we win","only saved"],"a":"So the club is only saved if we win?","why":"이기면 받는 결과표: 「살아남」. is 뒤에 과거분사 saved. 누가 살리는지는 말하지 않아요."},
    {"t":"order","ctx":"「상태창이 보인다」 6화, 소리가","q":"'농구부가 없어진다고?!'를 The basketball club으로 시작해 순서대로 놓으세요","words":["be","will","The basketball club","closed"],"a":"The basketball club will be closed?!","why":"앞일의 결과표: will + be + closed."},
    {"t":"order","ctx":"「상태창이 보인다」 6화, 차 감독이","q":"'이번 대회에서 지면 농구부는 없어진다.'를 Lose로 시작해 순서대로 놓으세요","words":["is","closed","this tournament","Lose","the club","and"],"a":"Lose this tournament, and the club is closed.","why":"지면 받는 결과: is closed."},
    {"t":"order","ctx":"「상태창이 보인다」 8화, 윈도우가","q":"'농구부는 없어졌다.'를 The club으로 시작해 순서대로 놓으세요","words":["closed","The club","was"],"a":"The club was closed.","why":"지난 일의 결과표: was + closed."},
    {"t":"order","ctx":"「상태창이 보인다」 5화, 윈도우가","q":"'그녀는 어리둥절하다.'를 She로 시작해 순서대로 놓으세요","words":["confused","She","is"],"a":"She is confused.","why":"confuse(헷갈리게 하다)의 과거분사. 지금 헷갈린 상태."},
    {"t":"order","ctx":"「상태창이 보인다」 5화, 윈도우가","q":"'그녀는 너를 걱정하고 있다.'를 She로 시작해 순서대로 놓으세요","words":["is","She","worried","about","you"],"a":"She is worried about you.","why":"is worried = 걱정하게 된 상태."},
    {"t":"order","ctx":"「상태창이 보인다」 8화, 윈도우가","q":"'나는 무서웠다.'를 I로 시작해 순서대로 놓으세요","words":["was","scared","I"],"a":"I was scared.","why":"scare(겁주다)의 과거분사. 겁먹은 상태였어요."}
  ] },
  14: { core: "be going to = **이미 출발한 발걸음**. 앞으로 일어날 일을 말해요.", qs: [
    {"t":"order","ctx":"「상태창이 보인다」 5화, 윈도우가 소리를 읽으며","q":"'그녀는 곧 화낼 것이다.'를 She로 시작해 순서대로 놓으세요","words":["going","She","angry","is","be","to"],"a":"She is going to be angry.","why":"이미 그쪽으로 발을 뗐어요. be going to."},
    {"t":"order","ctx":"「상태창이 보인다」 9화, 윈도우가","q":"'그의 손목은 부러질 것이다.'를 His wrist로 시작해 순서대로 놓으세요","words":["going","is","His wrist","to","break"],"a":"His wrist is going to break.","why":"부러지는 쪽으로 이미 가는 중."},
    {"t":"order","ctx":"「상태창이 보인다」 9화, 하루가","q":"'감독님, 태오 선배 손목이 부러질 거예요.'를 Coach로 시작해 순서대로 놓으세요","words":["break","is","going","to","Coach","Taeo's wrist"],"a":"Coach, Taeo's wrist is going to break.","why":"is going to 뒤에는 동사 원래 모양."},
    {"t":"order","ctx":"「상태창이 보인다」 8화, 윈도우가","q":"'너희도 질 것이다.'를 You로 시작해 순서대로 놓으세요","words":["are","going","lose","too","You","to"],"a":"You are going to lose, too.","why":"are going to + lose."},
    {"t":"order","ctx":"「상태창이 보인다」 9화, 윈도우가","q":"'이제 우리는 이긴다.'를 Now로 시작해 순서대로 놓으세요","words":["are","win","we","Now","to","going"],"a":"Now we are going to win.","why":"이기는 쪽으로 이미 출발."},
    {"t":"order","ctx":"「상태창이 보인다」 5화, 하루가","q":"'너 나 비웃을 거야.'를 You로 시작해 순서대로 놓으세요","words":["are","at me","going to","laugh","You"],"a":"You are going to laugh at me.","why":"아직 안 웃었지만 웃는 쪽으로 발을 뗀 것처럼 보여: are going to."},
    {"t":"order","ctx":"「상태창이 보인다」 9화, 차 감독이","q":"'태오, 너는 안 뛴다.'를 Taeo로 시작해 순서대로 놓으세요","words":["going to","are not","Taeo","you","play"],"a":"Taeo, you are not going to play.","why":"안 할 때는 are 뒤에 not."}
  ] },
  15: { core: "과거 be는 **어제 칸**으로 옮긴 be. am·is는 was, are는 were.", qs: [
    {"t":"order","ctx":"「상태창이 보인다」 8화, 윈도우가 털어놓으며","q":"'마지막 공은 내 몫이었어.'를 The로 시작해 순서대로 놓으세요","words":["ball","was","The","mine","last"],"a":"The last ball was mine.","why":"그때 이야기. 공 하나는 was."},
    {"t":"order","ctx":"「상태창이 보인다」 8화, 윈도우가","q":"'여기는 우리 체육관이었다.'를 This로 시작해 순서대로 놓으세요","words":["was","This","our","gym"],"a":"This was our gym.","why":"그때 이야기라서 is가 was로."},
    {"t":"order","ctx":"「상태창이 보인다」 8화, 윈도우가","q":"'농구부는 없어졌다.'를 The club으로 시작해 순서대로 놓으세요","words":["closed","The club","was"],"a":"The club was closed.","why":"어제 칸의 be: was."},
    {"t":"order","ctx":"「상태창이 보인다」 8화, 윈도우가","q":"'나는 무서웠다.'를 I로 시작해 순서대로 놓으세요","words":["scared","was","I"],"a":"I was scared.","why":"I의 am이 어제 칸에서 was."},
    {"t":"order","ctx":"「상태창이 보인다」 11화, 하루가","q":"'선배가 정할 일이었어요.'를 It으로 시작해 순서대로 놓으세요","words":["your","It","call","was"],"a":"It was your call.","why":"그때 정할 몫: was."},
    {"t":"order","ctx":"「상태창이 보인다」 6화, 차 감독이","q":"'학교가 정한 일이야.'를 It으로 시작해 순서대로 놓으세요","words":["was","It","decided","the school","by"],"a":"It was decided by the school.","why":"정해진 건 그때: was decided."},
    {"t":"order","ctx":"「상태창이 보인다」 1화, 윈도우가","q":"'나도 그랬다.'를 I로 시작해 순서대로 놓으세요","words":["was","too","I"],"a":"I was, too.","why":"나도 그때 그랬어: was."}
  ] },
  16: { core: "be 하나에 다섯 얼굴: 상태·진행·수동·미래·과거. 뒤에 오는 말이나 be의 모양이 정해요.", qs: [
    {"t":"order","ctx":"「상태창이 보인다」 9화, 윈도우가 마지막에","q":"'이제 우리는 이긴다.'를 Now로 시작해 순서대로 놓으세요","words":["going","we","win","Now","to","are"],"a":"Now we are going to win.","why":"이기는 쪽으로 이미 출발. we는 are."},
    {"t":"order","ctx":"「상태창이 보인다」 12화, 윈도우가","q":"'너 지금 겁먹었어.'를 You로 시작해 순서대로 놓으세요","words":["are","scared","You"],"a":"You are scared.","why":"상태: are 뒤에 scared."},
    {"t":"order","ctx":"「상태창이 보인다」 12화, 하루가","q":"'목마르지?'를 Are로 시작해 순서대로 놓으세요","words":["you","Are","thirsty"],"a":"Are you thirsty?","why":"물을 때는 be가 맨 앞으로."},
    {"t":"order","ctx":"「상태창이 보인다」 7화, 윈도우가","q":"'그는 왼쪽으로 가고 있다.'를 He로 시작해 순서대로 놓으세요","words":["left","is","going","He"],"a":"He is going left.","why":"진행: is + -ing."},
    {"t":"order","ctx":"「상태창이 보인다」 8화, 윈도우가","q":"'농구부는 없어졌다.'를 The club으로 시작해 순서대로 놓으세요","words":["was","closed","The club"],"a":"The club was closed.","why":"수동이면서 과거: was + closed."},
    {"t":"order","ctx":"「상태창이 보인다」 9화, 윈도우가","q":"'그의 손목은 부러질 것이다.'를 His wrist로 시작해 순서대로 놓으세요","words":["going","His wrist","break","to","is"],"a":"His wrist is going to break.","why":"미래: is going to."},
    {"t":"order","ctx":"「상태창이 보인다」 8화, 윈도우가","q":"'나는 1년 뒤의 너다.'를 I로 시작해 순서대로 놓으세요","words":["one year","you","later","I","am"],"a":"I am you, one year later.","why":"I = 1년 뒤의 너. am이 등호."}
  ] },
  17: { core: "have는 **내 성 안에 있어요**. 물건·사람·시간·꿈이 내 성 안에 있으면 have.", qs: [
    {"t":"order","ctx":"「가방이 바뀌었다」 1화, 개똥이가 가방을 열어 보고","q":"'가방이 바뀌었어!'를 I로 시작해 순서대로 놓으세요","words":["wrong","have","bag","I","the"],"a":"I have the wrong bag!","why":"지금 내 성 안에 있는 게 엉뚱한 가방. have."},
    {"t":"order","ctx":"「가방이 바뀌었다」 1화, 개똥이가","q":"'됐다, 마지막 장면까지 우리한테 있어!'를 We로 시작해 순서대로 놓으세요","words":["have","The last shot","We","it"],"a":"We have it! The last shot!","why":"마지막 장면이 우리 성 안에 들어왔어요."},
    {"t":"order","ctx":"「가방이 바뀌었다」 1화, 전화 속 남자가","q":"'네가 내 가방을 갖고 있지.'를 You로 시작해 순서대로 놓으세요","words":["have","You","my","bag"],"a":"You have my bag.","why":"내 가방이 네 성 안에."},
    {"t":"order","ctx":"「가방이 바뀌었다」 4화, 삼룡이가","q":"'느낌이 진짜 안 좋아.'를 I로 시작해 순서대로 놓으세요","words":["a","have","bad feeling","really","I"],"a":"I have a really bad feeling.","why":"안 좋은 느낌도 내 성 안에."},
    {"t":"order","ctx":"「우리 어디서 봤죠?」 7화, 보리가","q":"'그래도 넌 아직 내 곁에 있어.'를 But으로 시작해 순서대로 놓으세요","words":["you","still","But","I","have"],"a":"But I still have you.","why":"사람도 내 성 안에 있으면 have."},
    {"t":"order","ctx":"「가방이 바뀌었다」 8화, 개똥이가","q":"'우리 영화는 우리한테 있어.'를 We로 시작해 순서대로 놓으세요","words":["have","our","film","We"],"a":"We have our film.","why":"우리 영화가 우리 성 안에."},
    {"t":"order","ctx":"「가방이 바뀌었다」 8화, 개똥이가","q":"'그리고 할머니 건 할머니한테 있어.'를 And로 시작해 순서대로 놓으세요","words":["has","hers","she","And"],"a":"And she has hers.","why":"she처럼 한 사람이면 has."}
  ] },
  18: { core: "현재완료는 동사의 상태를 **가지고 있다**는 뜻이에요. have + 과거분사로 말해요.", qs: [
    {"t":"order","ctx":"「가방이 바뀌었다」 2화, 전화 속 남자가","q":"'열어 봤어?'를 Have로 시작해 순서대로 놓으세요","words":["it","you","opened","Have"],"a":"Have you opened it?","why":"연 일이 지금까지 이어지는지 물어요. have + 과거분사."},
    {"t":"order","ctx":"「가방이 바뀌었다」 2화, 전화 속 남자가","q":"'거짓말쟁이는 많이 만나 봤다, 꼬마야.'를 I로 시작해 순서대로 놓으세요","words":["liars","kid","I","have","met","many"],"a":"I have met many liars, kid.","why":"만나 본 경험을 갖고 있어: have + met."},
    {"t":"order","ctx":"「가방이 바뀌었다」 2화, 개똥이가","q":"'아무것도 못 봤어요.'를 I로 시작해 순서대로 놓으세요","words":["haven't","seen","anything","I"],"a":"I haven't seen anything.","why":"have 뒤에 not. 지금까지 본 게 없어요."},
    {"t":"order","ctx":"「가방이 바뀌었다」 2화, 삼룡이가","q":"'너 학생증 그 가방에 넣어 뒀어?'를 Have로 시작해 순서대로 놓으세요","words":["in","your student card","there","you","Have","left"],"a":"Have you left your student card in there?","why":"두고 온 일이 지금까지 이어지는지 물어요."},
    {"t":"order","ctx":"「가방이 바뀌었다」 2화, 모자 남자가","q":"'나도 네 가방 열어 봤다.'를 I로 시작해 순서대로 놓으세요","words":["opened","yours","too","have","I"],"a":"I have opened yours, too.","why":"열어 본 일을 갖고 있어: have + opened."},
    {"t":"order","ctx":"「가방이 바뀌었다」 2화, 모자 남자가","q":"'네 얼굴도 봤고.'를 And로 시작해 순서대로 놓으세요","words":["face","I","And","your","seen","have"],"a":"And I have seen your face","why":"see → seen. 본 일이 지금도 남아요."},
    {"t":"order","ctx":"「우리 어디서 봤죠?」 2화, 두부가","q":"'우리 어디서 봤죠?'를 Have로 시작해 순서대로 놓으세요","words":["met","Have","we"],"a":"Have we met?","why":"만난 적이 있는지 물을 때 have가 앞으로."}
  ] },
  19: { core: "have to는 해야 할 일을 **짐**처럼 메요. 규칙이 얹어도, 스스로 느껴도.", qs: [
    {"t":"order","ctx":"「가방이 바뀌었다」 3화, 전화 속 남자가","q":"'혼자 와야 한다.'를 You로 시작해 순서대로 놓으세요","words":["come","You","alone","to","have"],"a":"You have to come alone.","why":"남자가 얹은 짐. have to + 동사."},
    {"t":"order","ctx":"「가방이 바뀌었다」 3화, 삼룡이가","q":"'경찰에 신고해야 해.'를 We로 시작해 순서대로 놓으세요","words":["the police","We","have to","call"],"a":"We have to call the police.","why":"우리가 느끼는 짐: have to + call."},
    {"t":"order","ctx":"「가방이 바뀌었다」 3화, 개똥이가","q":"'되찾아야 해.'를 We로 시작해 순서대로 놓으세요","words":["get","have to","We","it","back"],"a":"We have to get it back.","why":"스스로 멘 짐."},
    {"t":"order","ctx":"「아빠가 나로 등교했다」 2화, 다미 몸에 들어간 아빠가","q":"'얘는 매일 혼자 먹어야 하는 거야?'를 Does로 시작해 순서대로 놓으세요","words":["she","eat alone","have to","Does","every day"],"a":"Does she have to eat alone every day?","why":"she를 두고 물을 땐 Does ~ have to."},
    {"t":"order","ctx":"「가방이 바뀌었다」 3화, 삼룡이가","q":"'우리 영화, 오늘 내야 해.'를 Our film으로 시작해 순서대로 놓으세요","words":["has to","go in","Our film","today"],"a":"Our film has to go in today.","why":"마감 시간이 얹은 짐: has to. 영화 하나라서 has."},
    {"t":"order","ctx":"「가방이 바뀌었다」 3화, 삼룡이가","q":"'너 혼자 할 필요 없어.'를 You로 시작해 순서대로 놓으세요","words":["have to","don't","do it","You","alone"],"a":"You don't have to do it alone.","why":"don't have to는 「안 해도 돼」. 혼자 다 짊어질 필요가 없다는 말이에요."},
    {"t":"order","ctx":"「가방이 바뀌었다」 3화, 개똥이가","q":"'꼭 붙어 있어야 해.'를 You로 시작해 순서대로 놓으세요","words":["have to","stay","close","You"],"a":"You have to stay close.","why":"개똥이가 삼룡이 어깨에 얹은 짐: have to stay."}
  ] },
  20: { core: "have + 명사는 그 명사가 든 **경험 상자**를 연다는 말이에요.", qs: [
    {"t":"order","ctx":"「가방이 바뀌었다」 4화, 삼룡이가","q":"'느낌이 진짜 안 좋아.'를 I로 시작해 순서대로 놓으세요","words":["bad","have","a","I","feeling","really"],"a":"I have a really bad feeling.","why":"「나쁜 느낌」 상자가 열렸어요. have + 명사."},
    {"t":"order","ctx":"「가방이 바뀌었다」 4화, 삼룡이가","q":"'한 입 먹어.'를 Have로 시작해 순서대로 놓으세요","words":["a","Have","bite"],"a":"Have a bite.","why":"have + a bite: 「한 입」 경험 상자."},
    {"t":"order","ctx":"「가방이 바뀌었다」 4화, 화면에 뜬 글","q":"'나 사고 났어.'를 I로 시작해 순서대로 놓으세요","words":["an","had","accident","I"],"a":"I had an accident.","why":"사고를 겪었다: had는 have의 지난 모양."},
    {"t":"order","ctx":"「가방이 바뀌었다」 4화, 개똥이가","q":"'딱 조금만 먹을게.'를 I'll로 시작해 순서대로 놓으세요","words":["just","bite","have","I'll","a small"],"a":"I'll just have a small bite.","why":"「한 입」 상자: have a small bite."},
    {"t":"order","ctx":"「가방이 바뀌었다」 4화, 개똥이가","q":"'어디 좀 보자.'를 Let으로 시작해 순서대로 놓으세요","words":["have","Let","me","a look"],"a":"Let me have a look.","why":"「한 번 보기」 상자: have a look."},
    {"t":"order","ctx":"「가방이 바뀌었다」 4화, 개똥이가","q":"'좋은 하루였나 봐.'를 Looks like로 시작해 순서대로 놓으세요","words":["had","a nice","they","day","Looks like"],"a":"Looks like they had a nice day.","why":"「좋은 하루」 상자: had a nice day. had는 have의 지난 모양."},
    {"t":"order","ctx":"「가방이 바뀌었다」 4화, 개똥이가","q":"'할머니한테 큰일이 난 것 같아.'를 I think로 시작해 순서대로 놓으세요","words":["a big problem","I think","has","she"],"a":"I think she has a big problem.","why":"「큰 문제」 상자: has a big problem. she라서 has."}
  ] },
  21: { core: "have는 방 안에 **있는** 것, get은 문턱을 **넘는** 순간이에요.", qs: [
    {"t":"order","ctx":"「가방이 바뀌었다」 5화, 삼룡이가 건너편의 남자를 보고","q":"'어떻게 먼저 와 있지?'를 How로 시작해 순서대로 놓으세요","words":["here","did","How","first","get","he"],"a":"How did he get here first?","why":"여기의 문턱을 넘는 것, 곧 도착이 get."},
    {"t":"order","ctx":"「가방이 바뀌었다」 5화, 화면에 뜬 글","q":"'내 친구가 가방을 받으러 갈 거야.'를 My friend로 시작해 순서대로 놓으세요","words":["will","My friend","get","the bag"],"a":"My friend will get the bag.","why":"가방이 친구 손으로 넘어가는 순간: get."},
    {"t":"order","ctx":"「가방이 바뀌었다」 5화, 개똥이가","q":"'알겠다.'를 I로 시작해 순서대로 놓으세요","words":["it","get","I"],"a":"I get it.","why":"뜻이 내 머리 안으로 넘어왔어요."},
    {"t":"order","ctx":"「가방이 바뀌었다」 5화, 화면에 뜬 글","q":"'네 학생증, 나한테 있다.'를 I로 시작해 순서대로 놓으세요","words":["got","student card","I","your"],"a":"I got your student card.","why":"got: 넘어 들어와서 지금 내 손에."},
    {"t":"order","ctx":"「가방이 바뀌었다」 5화, 개똥이가","q":"'가서 도움 불러와.'를 Go로 시작해 순서대로 놓으세요","words":["help","get","Go"],"a":"Go get help.","why":"없던 도움을 데려오는 변화."},
    {"t":"order","ctx":"「가방이 바뀌었다」 3화, 개똥이가","q":"'되찾아야 해.'를 We로 시작해 순서대로 놓으세요","words":["get","have to","it","We","back"],"a":"We have to get it back.","why":"가방이 다시 넘어오게: get back."},
    {"t":"order","ctx":"「가방이 바뀌었다」 5화, 삼룡이가","q":"'내 폰 준비해 둘게.'를 I'll로 시작해 순서대로 놓으세요","words":["get","ready","I'll","my phone"],"a":"I'll get my phone ready.","why":"준비 안 된 폰을 「준비됨」 쪽으로 넘겨: get ... ready."}
  ] },
  22: { core: "take는 **손 뻗기**. 사람도 일도 무언가를 손으로 집어 가져요.", qs: [
    {"t":"order","ctx":"「가방이 바뀌었다」 6화, 모자 남자가","q":"'그건 못 가져가!'를 You로 시작해 순서대로 놓으세요","words":["take","You","that","can't"],"a":"You can't take that!","why":"손 뻗어 가져가는 게 take."},
    {"t":"order","ctx":"「가방이 바뀌었다」 6화, 모자 남자가","q":"'난 내 걸 가져가고.'를 And로 시작해 순서대로 놓으세요","words":["take","I","mine","And"],"a":"And I take mine.","why":"손을 뻗어 제 것을 집어: take."},
    {"t":"order","ctx":"「가방이 바뀌었다」 7화, 개똥이가","q":"'내 가방을 가져갔어.'를 He로 시작해 순서대로 놓으세요","words":["took","He","my","bag"],"a":"He took my bag.","why":"take의 지난 모양 took."},
    {"t":"order","ctx":"「상태창이 보인다」 9화, 차 감독이","q":"'그럼 태오를 빼겠다.'를 Then으로 시작해 순서대로 놓으세요","words":["him","will","out","take","I","Then"],"a":"Then I will take him out.","why":"코트에서 집어 밖으로: take out."},
    {"t":"order","ctx":"「우리 어디서 봤죠?」 6화, 보리가","q":"'내 손을 잡아.'를 Take로 시작해 순서대로 놓으세요","words":["my","Take","hand"],"a":"Take my hand.","why":"손 뻗기 그대로."},
    {"t":"order","ctx":"「우리 어디서 봤죠?」 7화, 보리가","q":"'기계가 널 가져갔어.'를 It으로 시작해 순서대로 놓으세요","words":["you","It","took"],"a":"It took you.","why":"사람도 take."},
    {"t":"order","ctx":"「우리 어디서 봤죠?」 3화, 보리가","q":"'도로 가져가!'를 Take로 시작해 순서대로 놓으세요","words":["them","back","Take"],"a":"Take them back!","why":"다시 집어 가라: take back."}
  ] },
  23: { core: "have는 사진, get은 영상, take는 손. 같은 대상도 동사로 그림이 달라져요.", qs: [
    {"t":"order","ctx":"「가방이 바뀌었다」 7화, 개똥이가 닫힌 문을 보며","q":"'내 가방을 가져갔어.'를 He로 시작해 순서대로 놓으세요","words":["my","took","bag","He"],"a":"He took my bag.","why":"손을 뻗어 집어 갔어요. take의 지난 모양 took."},
    {"t":"order","ctx":"「가방이 바뀌었다」 7화, 삼룡이가","q":"'아저씨 얼굴, 카메라에 다 찍혔어요!'를 I've로 시작해 순서대로 놓으세요","words":["got","camera","on","I've","your face"],"a":"I've got your face on camera!","why":"I've got은 「받아서 지금 갖고 있다」."},
    {"t":"order","ctx":"「가방이 바뀌었다」 7화, 삼룡이가","q":"'다 영상으로 찍었어요.'를 I로 시작해 순서대로 놓으세요","words":["it all","I","on","video","got"],"a":"I got it all on video.","why":"got: 영상 안으로 담아 들였어요."},
    {"t":"order","ctx":"「가방이 바뀌었다」 1화, 전화 속 남자가","q":"'네가 내 가방을 갖고 있지.'를 You로 시작해 순서대로 놓으세요","words":["bag","You","have","my"],"a":"You have my bag.","why":"have는 사진: 지금 갖고 있는 상태."},
    {"t":"order","ctx":"「가방이 바뀌었다」 3화, 개똥이가","q":"'되찾아야 해.'를 We로 시작해 순서대로 놓으세요","words":["have to","back","it","We","get"],"a":"We have to get it back.","why":"get은 영상: 가방이 돌아오게."},
    {"t":"order","ctx":"「가방이 바뀌었다」 6화, 모자 남자가","q":"'난 내 걸 가져가고.'를 And로 시작해 순서대로 놓으세요","words":["I","take","mine","And"],"a":"And I take mine.","why":"take는 손: 직접 집어요."},
    {"t":"order","ctx":"「가방이 바뀌었다」 5화, 화면에 뜬 글","q":"'네 학생증, 나한테 있다.'를 I로 시작해 순서대로 놓으세요","words":["got","your","I","student card"],"a":"I got your student card.","why":"학생증이 넘어와 지금 내 손에."}
  ] },
  24: { core: "have는 성 안에 있는 상태, get은 오는 변화, take는 내가 집는 행동.", qs: [
    {"t":"order","ctx":"「가방이 바뀌었다」 8화, 영상을 올린 개똥이가","q":"'우리 영화는 우리한테 있어.'를 We로 시작해 순서대로 놓으세요","words":["our","We","film","have"],"a":"We have our film.","why":"영화가 우리 성 안에 있어요. have."},
    {"t":"order","ctx":"「가방이 바뀌었다」 8화, 경찰관이","q":"'우리한테 영상이 있어요.'를 We've로 시작해 순서대로 놓으세요","words":["video","got","We've","the"],"a":"We've got the video.","why":"받아서 지금 갖고 있어: We've got."},
    {"t":"order","ctx":"「가방이 바뀌었다」 8화, 개똥이가","q":"'할머니 가방은 이제 할머니한테 있어요.'를 You로 시작해 순서대로 놓으세요","words":["bag","You","have","your"],"a":"You have your bag.","why":"have: 성 안에 있는 상태."},
    {"t":"order","ctx":"「가방이 바뀌었다」 8화, 할머니가","q":"'그걸 나 주려고 찾아왔니?'를 You로 시작해 순서대로 놓으세요","words":["got","for","back","me","it","You"],"a":"You got it back for me?","why":"got: 가방이 돌아온 변화."},
    {"t":"order","ctx":"「가방이 바뀌었다」 8화, 개똥이가","q":"'그리고 할머니 건 할머니한테 있어.'를 And로 시작해 순서대로 놓으세요","words":["she","hers","has","And"],"a":"And she has hers.","why":"she면 has."},
    {"t":"order","ctx":"「가방이 바뀌었다」 3화, 삼룡이가","q":"'경찰에 신고해야 해.'를 We로 시작해 순서대로 놓으세요","words":["the police","have to","call","We"],"a":"We have to call the police.","why":"have to: 어깨에 멘 짐."},
    {"t":"order","ctx":"「가방이 바뀌었다」 7화, 개똥이가","q":"'내 가방을 가져갔어.'를 He로 시작해 순서대로 놓으세요","words":["my","He","took","bag"],"a":"He took my bag.","why":"take: 손으로 집어 갔어요."}
  ] },
  25: { core: "to는 **화살표**. 몸도 물건도 마음도 도착점으로 가요.", qs: [
    {"t":"order","ctx":"「아빠가 나로 등교했다」 1화, 다미 몸에 들어간 아빠가","q":"'오늘은 네가 출근하는 거야.'를 You로 시작해 순서대로 놓으세요","words":["work","You","today","to","go"],"a":"You go to work today.","why":"너 → 일터. 도착점 앞에 to."},
    {"t":"order","ctx":"「아빠가 나로 등교했다」 1화, 다미 몸에 들어간 아빠가","q":"'나는 학교에 간다.'를 I로 시작해 순서대로 놓으세요","words":["school","go","to","I"],"a":"I go to school.","why":"몸이 학교라는 도착점으로: to."},
    {"t":"order","ctx":"「아빠가 나로 등교했다」 1화, 아빠 몸에 들어간 다미가","q":"'나는 회사에 간다.'를 I로 시작해 순서대로 놓으세요","words":["to","I","go","work"],"a":"I go to work.","why":"도착점은 회사."},
    {"t":"order","ctx":"「아빠가 나로 등교했다」 2화, 다미 몸에 들어간 아빠가","q":"'그냥 앉고 싶을 뿐인데.'를 I로 시작해 순서대로 놓으세요","words":["sit down","want","just","I","to"],"a":"I just want to sit down.","why":"마음이 「앉기」로 가는 화살표."},
    {"t":"order","ctx":"「상태창이 보인다」 7화, 윈도우가","q":"'이제 내 말을 들어.'를 Now로 시작해 순서대로 놓으세요","words":["to","me","listen","Now"],"a":"Now listen to me.","why":"귀를 나한테로: listen to."},
    {"t":"order","ctx":"「상태창이 보인다」 10화, 윈도우가","q":"'이 경기는 나도 처음이다.'를 This game으로 시작해 순서대로 놓으세요","words":["to","is","me","This game","new"],"a":"This game is new to me.","why":"「새롭다」가 닿는 곳이 me."},
    {"t":"order","ctx":"「상태창이 보인다」 8화, 윈도우가","q":"'나는 그걸 막으러 왔다.'를 I로 시작해 순서대로 놓으세요","words":["it","stop","am","I","to","here"],"a":"I am here to stop it.","why":"온 까닭이 「막기」를 향해."}
  ] },
  26: { core: "to는 아직 안 한 일로 가는 화살표, -ing는 이미 한 일 돌아보기.", qs: [
    {"t":"order","ctx":"「아빠가 나로 등교했다」 2화, 다미 몸에 들어간 아빠가 빈자리를 가리키며","q":"'여기 앉고 싶은데요.'를 I로 시작해 순서대로 놓으세요","words":["sit","I","here","to","want"],"a":"I want to sit here.","why":"아직 안 앉았어요. 마음이 앉기 쪽으로 가니 sit 앞에 to."},
    {"t":"order","ctx":"「아빠가 나로 등교했다」 2화, 다미 몸에 들어간 아빠가","q":"'그냥 앉고 싶을 뿐인데.'를 I로 시작해 순서대로 놓으세요","words":["sit down","to","I","want","just"],"a":"I just want to sit down.","why":"앉기는 아직 안 한 일: to."},
    {"t":"order","ctx":"「아빠가 나로 등교했다」 2화, 다미 몸에 들어간 아빠가","q":"'우리 딸이랑 점심 먹던 게 생각나.'를 I로 시작해 순서대로 놓으세요","words":["remember","lunch","eating","with my little girl","I"],"a":"I remember eating lunch with my little girl.","why":"remember 뒤의 -ing는 뒤돌아보기. 이미 같이 먹었던 일이에요."},
    {"t":"order","ctx":"「아빠가 나로 등교했다」 2화, 다미 몸에 들어간 아빠가","q":"'누가 이랬는지 알아야겠어.'를 I로 시작해 순서대로 놓으세요","words":["know","I","this","need","to","did","who"],"a":"I need to know who did this.","why":"아직 모르는 일: to know."},
    {"t":"order","ctx":"「아빠가 나로 등교했다」 2화, 다미 몸에 들어간 아빠가","q":"'얘는 매일 혼자 먹어야 하는 거야?'를 Does로 시작해 순서대로 놓으세요","words":["she","Does","have","every day","to","eat alone"],"a":"Does she have to eat alone every day?","why":"have to도 해야 할 일로 가는 화살표."},
    {"t":"order","ctx":"「아빠가 나로 등교했다」 2화, 다미 몸에 들어간 아빠가","q":"'챙겨 가는 걸 깜빡했나?'를 Did she로 시작해 순서대로 놓으세요","words":["forget","it","to take","Did she"],"a":"Did she forget to take it?","why":"forget 뒤의 to는 앞으로 할 일. 가져가는 그 일을 깜빡한 거예요."},
    {"t":"order","ctx":"「아빠가 나로 등교했다」 2화, 유나가","q":"'오늘 혼밥은 즐거웠어?'를 Did you로 시작해 순서대로 놓으세요","words":["alone","eating","today","Did you","enjoy"],"a":"Did you enjoy eating alone today?","why":"enjoy 뒤의 -ing는 이미 해 본 일. 혼자 먹은 그 일을 묻는 거예요."}
  ] },
  27: { core: "for는 **마음의 방향**. 마음이 향한 사람이나 이유 앞에 와요.", qs: [
    {"t":"order","ctx":"「아빠가 나로 등교했다」 3화, 아빠 몸에 들어간 다미가 속으로","q":"'우리 아빠가 이 사람 밑에서 일한다고?!'를 My dad로 시작해 순서대로 놓으세요","words":["for","My dad","this guy","works"],"a":"My dad works for this guy?!","why":"아빠의 일이 향한 사람 앞에 for."},
    {"t":"order","ctx":"「아빠가 나로 등교했다」 3화, 팀장이","q":"'이건 자네 몫이야.'를 This로 시작해 순서대로 놓으세요","words":["for","This","is","you"],"a":"This is for you.","why":"몫이 향한 사람 앞에 for."},
    {"t":"order","ctx":"「아빠가 나로 등교했다」 3화, 아빠 몸에 들어간 다미가","q":"'이게 다 나 때문이야?'를 Is로 시작해 순서대로 놓으세요","words":["me","Is","for","this"],"a":"Is this for me?","why":"「나를 위해서」라서 for me."},
    {"t":"order","ctx":"「아빠가 나로 등교했다」 7화, 다미 몸에 들어간 아빠가","q":"'다미를 위해 해 보자.'를 I'll로 시작해 순서대로 놓으세요","words":["for","Dami","I'll","try"],"a":"I'll try for Dami.","why":"마음이 다미를 향해."},
    {"t":"order","ctx":"「아빠가 나로 등교했다」 8화, 아빠 몸에 들어간 다미가","q":"'나를 위해 쳐 줘요!'를 Play로 시작해 순서대로 놓으세요","words":["me","it","for","Play"],"a":"Play it for me!","why":"for me: 나를 위해."},
    {"t":"order","ctx":"「아빠가 나로 등교했다」 8화, 다미가","q":"'이 곡은 아빠 거예요.'를 This one's로 시작해 순서대로 놓으세요","words":["you","This one's","for"],"a":"This one's for you.","why":"곡이 향한 사람 앞에 for."},
    {"t":"order","ctx":"「가방이 바뀌었다」 8화, 할머니가","q":"'그걸 나 주려고 찾아왔니?'를 You로 시작해 순서대로 놓으세요","words":["back","me","it","for","got","You"],"a":"You got it back for me?","why":"for me: 나를 위해 찾아왔느냐고."}
  ] },
  28: { core: "in은 **테두리**. 공간·때·상황, 테두리 안이면 in이에요.", qs: [
    {"t":"order","ctx":"「아빠가 나로 등교했다」 4화, 다미 몸에 들어간 아빠가","q":"'나는 네 몸 안에 있어.'를 I'm으로 시작해 순서대로 놓으세요","words":["your","I'm","body","in"],"a":"I'm in your body.","why":"몸이 테두리, 그 안이면 in."},
    {"t":"order","ctx":"「아빠가 나로 등교했다」 4화, 다미 몸에 들어간 아빠가","q":"'손에 뭐 들었어?'를 What's로 시작해 순서대로 놓으세요","words":["hand","in","your","What's"],"a":"What's in your hand?","why":"손이라는 테두리 안."},
    {"t":"order","ctx":"「아빠가 나로 등교했다」 4화, 아빠 몸에 들어간 다미가","q":"'이제 나는 아빠 삶 안에 있어.'를 Now로 시작해 순서대로 놓으세요","words":["life","your","in","I'm","Now"],"a":"Now I'm in your life.","why":"삶도 테두리가 돼요."},
    {"t":"order","ctx":"「아빠가 나로 등교했다」 3화, 아빠 몸에 들어간 다미가","q":"'아빠가 여기 뭘 넣어 놨지?'를 What's로 시작해 순서대로 놓으세요","words":["in","here","he","keeping","What's"],"a":"What's he keeping in here?","why":"여기라는 테두리 안: in here."},
    {"t":"order","ctx":"「상태창이 보인다」 6화, 윈도우가","q":"'그는 아프다.'를 He로 시작해 순서대로 놓으세요","words":["in","is","pain","He"],"a":"He is in pain.","why":"아픔이라는 상황 안."},
    {"t":"order","ctx":"「가방이 바뀌었다」 3화, 전화 속 남자가","q":"'그럼 네 카메라는 강물에 버린다.'를 Then으로 시작해 순서대로 놓으세요","words":["goes","the river","your camera","Then","in"],"a":"Then your camera goes in the river.","why":"강이라는 테두리 안으로."},
    {"t":"order","ctx":"「상태창이 보인다」 8화, 윈도우가","q":"'결승에서 태오의 손목이 부러졌다.'를 In으로 시작해 순서대로 놓으세요","words":["broke","Taeo's wrist","the final","In"],"a":"In the final, Taeo's wrist broke.","why":"「결승」이라는 때의 테두리."}
  ] },
  29: { core: "at은 **핀 하나**. 장소·시각·눈길을 딱 한 점에 꽂아요.", qs: [
    {"t":"order","ctx":"「아빠가 나로 등교했다」 5화, 다미 몸에 들어간 아빠가 유나에게","q":"'너한테 화난 거 아니야.'를 I'm으로 시작해 순서대로 놓으세요","words":["at","angry","I'm","you","not"],"a":"I'm not angry at you.","why":"화를 꽂을 한 점 앞에 at."},
    {"t":"order","ctx":"「아빠가 나로 등교했다」 5화, 유나가","q":"'뭘 봐?'를 What으로 시작해 순서대로 놓으세요","words":["looking","at","What","you","are"],"a":"What are you looking at?","why":"눈길이 꽂히는 한 점을 묻고 있어요."},
    {"t":"order","ctx":"「아빠가 나로 등교했다」 5화, 유나가","q":"'왜 나한테 화 안 내?'를 Why로 시작해 순서대로 놓으세요","words":["you","aren't","at","Why","me","angry"],"a":"Why aren't you angry at me?","why":"화가 꽂힐 점이 me."},
    {"t":"order","ctx":"「아빠가 나로 등교했다」 5화, 다미 몸에 들어간 아빠가","q":"'나를 봐.'를 Look으로 시작해 순서대로 놓으세요","words":["at","me","Look"],"a":"Look at me.","why":"눈길을 나한테 꽂아요."},
    {"t":"order","ctx":"「상태창이 보인다」 5화, 소리가","q":"'너 왜 자꾸 허공을 봐?'를 Why로 시작해 순서대로 놓으세요","words":["the air","you","staring","are","at","Why"],"a":"Why are you staring at the air?","why":"허공의 한 점을 뚫어지게."},
    {"t":"order","ctx":"「우리 어디서 봤죠?」 2화, 보리가","q":"'내 운동화 좀 봐!'를 Look으로 시작해 순서대로 놓으세요","words":["shoes","my","at","Look"],"a":"Look at my shoes!","why":"눈길의 도착점: 내 운동화."},
    {"t":"order","ctx":"「가방이 바뀌었다」 8화, 삼룡이가","q":"'올라갔어! 5시 59분에!'를 Uploaded로 시작해 순서대로 놓으세요","words":["5:59","At","Uploaded"],"a":"Uploaded! At 5:59!","why":"시각 한 점에도 at."}
  ] },
  30: { core: "on은 **접촉**. 벽에도 활동에도 딱 붙어 있으면 on이에요.", qs: [
    {"t":"order","ctx":"「아빠가 나로 등교했다」 6화, 아빠 몸에 들어간 다미가 서류의 이름 칸을 보며","q":"'그 사람 이름이 적혀 있어요.'를 His로 시작해 순서대로 놓으세요","words":["on","name","it","His","is"],"a":"His name is on it.","why":"이름이 서류에 붙어 있어요. 붙은 곳 앞에 on."},
    {"t":"order","ctx":"「아빠가 나로 등교했다」 6화, 팀장이","q":"'이거 누구 이름이지?'를 Whose name으로 시작해 순서대로 놓으세요","words":["on","Whose name","is","this"],"a":"Whose name is on this?","why":"이름이 서류에 붙어 있어요."},
    {"t":"order","ctx":"「아빠가 나로 등교했다」 6화, 아빠 몸에 들어간 다미가","q":"'켜자!'를 Turn으로 시작해 순서대로 놓으세요","words":["it","on","Turn"],"a":"Turn it on!","why":"전기가 딱 붙으면 켜져요."},
    {"t":"order","ctx":"「상태창이 보인다」 1화, 윈도우가","q":"'너는 벤치에 있다.'를 You로 시작해 순서대로 놓으세요","words":["on","the bench","You","are"],"a":"You are on the bench.","why":"벤치에 몸이 닿아 있어요."},
    {"t":"order","ctx":"「가방이 바뀌었다」 7화, 삼룡이가","q":"'아저씨 얼굴, 카메라에 다 찍혔어요!'를 I've로 시작해 순서대로 놓으세요","words":["on","I've","your face","camera","got"],"a":"I've got your face on camera!","why":"얼굴이 카메라에 찰싹 남았어요."},
    {"t":"order","ctx":"「가방이 바뀌었다」 7화, 삼룡이가","q":"'다 영상으로 찍었어요.'를 I로 시작해 순서대로 놓으세요","words":["it all","I","video","got","on"],"a":"I got it all on video.","why":"영상에 딱 붙어 남았어요."},
    {"t":"order","ctx":"「아빠가 나로 등교했다」 8화, 다미 몸에 들어간 아빠가","q":"'손가락을 줄 위에'를 Fingers로 시작해 순서대로 놓으세요","words":["on","the strings","Fingers"],"a":"Fingers on the strings","why":"손가락이 줄에 닿아요."}
  ] },
  31: { core: "of는 머릿속 관계, off는 붙은 게 떨어짐. 둘 다 '떨어져 나옴'.", qs: [
    {"t":"order","ctx":"「아빠가 나로 등교했다」 7화, 아빠 몸에 들어간 다미가 객석 문을 열며","q":"'우리 둘 중 하나는 칠 수 있어!'를 One으로 시작해 순서대로 놓으세요","words":["can","of","play","One","us"],"a":"One of us can play!","why":"us라는 묶음에서 하나. 묶음 앞에 of."},
    {"t":"order","ctx":"「아빠가 나로 등교했다」 7화, 다미 몸에 들어간 아빠가","q":"'이게 무서워.'를 I'm으로 시작해 순서대로 놓으세요","words":["this","afraid","of","I'm"],"a":"I'm afraid of this.","why":"무서움이 이것에서 나와(머릿속의 일)."},
    {"t":"order","ctx":"「아빠가 나로 등교했다」 7화, 아빠 몸에 들어간 다미가","q":"'출발이다! 조금만 버텨요, 아빠!'를 I'm으로 시작해 순서대로 놓으세요","words":["on","Hold","Dad","I'm","off"],"a":"I'm off! Hold on, Dad!","why":"off: 있던 자리에서 몸이 떨어져 나가요."},
    {"t":"order","ctx":"「가방이 바뀌었다」 8화, 경찰관이","q":"'열차에서 내려요.'를 Off로 시작해 순서대로 놓으세요","words":["train","the","Off"],"a":"Off the train.","why":"열차에서 몸이 떨어져: off."},
    {"t":"order","ctx":"「우리 어디서 봤죠?」 6화, 세아가","q":"'기계에서 저절로 나왔어?'를 It으로 시작해 순서대로 놓으세요","words":["the machine","came","It","out","by itself","of"],"a":"It came out of the machine by itself?","why":"out of: 안에 있던 것이 떨어져 나와요."},
    {"t":"order","ctx":"「아빠가 나로 등교했다」 7화, 다미 몸에 들어간 아빠가","q":"'얘 노래는 하나도 모르는데.'를 I don't로 시작해 순서대로 놓으세요","words":["any","of","know","her songs","I don't"],"a":"I don't know any of her songs.","why":"다미 노래 묶음에서 하나를 꺼내려 해도 없어: any of."},
    {"t":"order","ctx":"「아빠가 나로 등교했다」 7화, 다미 몸에 들어간 아빠가","q":"'이 무대에서 내려가고 싶어.'를 I want to로 시작해 순서대로 놓으세요","words":["off","get","I want to","this stage"],"a":"I want to get off this stage.","why":"무대 위에 붙어 있는 몸을 떼어 내: get off."}
  ] },
  32: { core: "전치사는 단어가 아니라 **그림**이에요. 그림만 고르면 돼요.", qs: [
    {"t":"order","ctx":"「아빠가 나로 등교했다」 8화, 공연이 끝나고 아빠가","q":"'들으러 왔다.'를 I로 시작해 순서대로 놓으세요","words":["listen","I","to","came"],"a":"I came to listen.","why":"듣기 쪽으로 가는 화살표를 타고 왔어요."},
    {"t":"order","ctx":"「아빠가 나로 등교했다」 8화, 아빠 몸에 들어간 다미가","q":"'나를 위해 쳐 줘요!'를 Play로 시작해 순서대로 놓으세요","words":["it","for","Play","me"],"a":"Play it for me!","why":"for: 마음의 방향."},
    {"t":"order","ctx":"「아빠가 나로 등교했다」 8화, 아빠 몸에 들어간 다미가","q":"'나를 봐.'를 Look으로 시작해 순서대로 놓으세요","words":["at","Look","me"],"a":"Look at me.","why":"at: 눈길의 한 점."},
    {"t":"order","ctx":"「아빠가 나로 등교했다」 8화, 다미 몸에 들어간 아빠가","q":"'손가락을 줄 위에'를 Fingers로 시작해 순서대로 놓으세요","words":["on","Fingers","the strings"],"a":"Fingers on the strings","why":"on: 닿아 있어요."},
    {"t":"order","ctx":"「아빠가 나로 등교했다」 7화, 다미 몸에 들어간 아빠가","q":"'이게 무서워.'를 I'm으로 시작해 순서대로 놓으세요","words":["this","I'm","of","afraid"],"a":"I'm afraid of this.","why":"of: 머릿속에서 떼어 보기."},
    {"t":"order","ctx":"「아빠가 나로 등교했다」 4화, 아빠 몸에 들어간 다미가","q":"'이제 나는 아빠 삶 안에 있어.'를 Now로 시작해 순서대로 놓으세요","words":["in","life","I'm","your","Now"],"a":"Now I'm in your life.","why":"in: 테두리 안."},
    {"t":"order","ctx":"「가방이 바뀌었다」 8화, 경찰관이","q":"'열차에서 내려요.'를 Off로 시작해 순서대로 놓으세요","words":["train","the","Off"],"a":"Off the train.","why":"off: 떨어짐."}
  ] },
  33: { core: "with는 **딱 붙어서 함께**. 사람도 도구도 몸의 모습도 붙어 있으면 with.", qs: [
    {"t":"order","ctx":"「우리 어디서 봤죠?」 1화, 두부가 보리 컵에 우유를 따르며","q":"두부의 대사 '그거 나랑 같이 마시자.'를 Drink로 시작해 순서대로 놓으세요","words":["with","Drink","me","it"],"a":"Drink it with me.","why":"it은 우유. 마시는 데 내가 딱 붙어서 같이. 같이 하는 사람 앞에 with."},
    {"t":"order","ctx":"「우리 어디서 봤죠?」 1화, 보리가","q":"'나 좀 봐, 신발에 구멍이나 나고.'를 Look으로 시작해 순서대로 놓으세요","words":["with","me","holes","in","at","Look","my shoes"],"a":"Look at me, with holes in my shoes.","why":"구멍 난 신발이 지금 내 모습에 딱 붙어요."},
    {"t":"order","ctx":"「우리 어디서 봤죠?」 4화, 보리가","q":"'같이 먹어도 돼?'를 Can으로 시작해 순서대로 놓으세요","words":["with","Can","I","eat","you"],"a":"Can I eat with you?","why":"사람과 붙어 함께."},
    {"t":"order","ctx":"「아빠가 나로 등교했다」 2화, 유나가","q":"'너랑 앉고 싶은 애는 없어.'를 Nobody로 시작해 순서대로 놓으세요","words":["to sit","Nobody","you","with","wants"],"a":"Nobody wants to sit with you.","why":"with you: 네 곁에 붙어 함께."},
    {"t":"order","ctx":"「상태창이 보인다」 9화, 윈도우가","q":"'내가 있으면 너희는 이긴다.'를 With로 시작해 순서대로 놓으세요","words":["will","you","win","With","me"],"a":"With me, you will win.","why":"나를 붙이고 있으면."},
    {"t":"order","ctx":"「우리 어디서 봤죠?」 8화, 보리가","q":"'우리랑 같이 가자!'를 Come으로 시작해 순서대로 놓으세요","words":["with","us","Come"],"a":"Come with us!","why":"우리와 함께: with us."},
    {"t":"order","ctx":"「상태창이 보인다」 11화, 하루가","q":"'윈도우 없으면 난 아무것도 아니야.'를 Without으로 시작해 순서대로 놓으세요","words":["the window","am","nothing","I","Without"],"a":"Without the window, I am nothing.","why":"with의 반대 without: 붙은 게 없이."}
  ] },
  34: { core: "by는 **바로 곁**. 곁의 자리·방법·만든 사람·마감 앞에 와요.", qs: [
    {"t":"order","ctx":"「우리 어디서 봤죠?」 2화, 보리의 빨간 운동화를 보며 세아가","q":"세아의 속말 '쟤, 그 기계 곁에 섰구나.'를 She로 시작해 순서대로 놓으세요","words":["by","She","that machine","stood"],"a":"She stood by that machine.","why":"she가 선 곳이 기계 바로 곁. by 뒤에는 곁의 기준(기계)을 놓아요."},
    {"t":"order","ctx":"「우리 어디서 봤죠?」 2화, 보리가","q":"'쟤는 날마다 내 곁에 앉았는데.'를 He로 시작해 순서대로 놓으세요","words":["me","every day","by","sat","He"],"a":"He sat by me every day.","why":"by me: 바로 곁."},
    {"t":"order","ctx":"「가방이 바뀌었다」 1화, 삼룡이가","q":"'6시까지 올려야 해.'를 Upload로 시작해 순서대로 놓으세요","words":["six","by","Upload"],"a":"Upload by six.","why":"늦어도 6시 곁까지: 마감의 by."},
    {"t":"order","ctx":"「상태창이 보인다」 6화, 차 감독이","q":"'학교가 정한 일이야.'를 It으로 시작해 순서대로 놓으세요","words":["decided","was","It","the school","by"],"a":"It was decided by the school.","why":"정한 쪽 앞에 by."},
    {"t":"order","ctx":"「우리 어디서 봤죠?」 6화, 세아가","q":"'기계에서 저절로 나왔어?'를 It으로 시작해 순서대로 놓으세요","words":["by itself","the machine","of","came","It","out"],"a":"It came out of the machine by itself?","why":"by itself: 곁에 저 혼자뿐, 저절로."},
    {"t":"order","ctx":"「우리 어디서 봤죠?」 2화, 보리가","q":"'이 신발이면 누구든 휙 지나치겠어!'를 In these shoes로 시작해 순서대로 놓으세요","words":["by","In these shoes","could run","I","anyone"],"a":"In these shoes, I could run by anyone!","why":"누구든 바로 곁을 지나쳐 달려: run by anyone."},
    {"t":"order","ctx":"「우리 어디서 봤죠?」 2화, 보리가","q":"'걔가 바로 내 곁에 서 있었는데!'를 He로 시작해 순서대로 놓으세요","words":["right","He","was standing","by me"],"a":"He was standing right by me!","why":"서 있던 자리가 바로 곁: by me."}
  ] },
  35: { core: "from은 화살표의 **꼬리**. to가 머리라면 from은 출발한 곳.", qs: [
    {"t":"order","ctx":"「우리 어디서 봤죠?」 3화, 맨발로 걸어가는 보리를 보며 세아가","q":"세아의 속말 '쟤는 저기서 걸어 나왔네.'를 She로 시작해 순서대로 놓으세요","words":["from","walked","it","She","away"],"a":"She walked away from it.","why":"it은 뽑기 기계. 멀어지기 시작한 곳 앞이 from."},
    {"t":"order","ctx":"「우리 어디서 봤죠?」 3화, 보리가","q":"'너한테서는 아무것도 안 받아!'를 I로 시작해 순서대로 놓으세요","words":["from","I","you","want","nothing"],"a":"I want nothing from you!","why":"너에게서 출발하는 건 아무것도 안 받아요."},
    {"t":"order","ctx":"「우리 어디서 봤죠?」 3화, 보리가","q":"'이거 급식비 아껴서 남긴 건데.'를 I로 시작해 순서대로 놓으세요","words":["saved","my","this","from","lunch money","I"],"a":"I saved this from my lunch money.","why":"동전이 나온 곳: 급식비."},
    {"t":"order","ctx":"「우리 어디서 봤죠?」 3화, 보리가","q":"'저 기계가 주는 건 이제 안 받아.'를 No more로 시작해 순서대로 놓으세요","words":["that","from","No more","machine","gifts"],"a":"No more gifts from that machine.","why":"선물이 출발하는 곳이 저 기계."},
    {"t":"order","ctx":"「우리 어디서 봤죠?」 3화, 보리가","q":"'다시 시작할 거야. 「안녕」부터.'를 I'll로 시작해 순서대로 놓으세요","words":["From","hello","again","I'll","start"],"a":"I'll start again. From hello.","why":"출발하는 곳이 「안녕」."},
    {"t":"order","ctx":"「우리 어디서 봤죠?」 3화, 보리가","q":"'여기서부터는 집까지 걸어갈래.'를 I'll로 시작해 순서대로 놓으세요","words":["here","from","walk home","I'll"],"a":"I'll walk home from here.","why":"여기가 화살표의 꼬리."},
    {"t":"order","ctx":"「우리 어디서 봤죠?」 3화, 세아가","q":"'누구한테서도 전화가 없어. 한 통도.'를 No로 시작해 순서대로 놓으세요","words":["Not one","No","anyone","from","calls"],"a":"No calls from anyone. Not one.","why":"전화가 출발하는 쪽이 from 뒤에."}
  ] },
  36: { core: "about은 한 점의 **둘레**. 그래서 '대략'과 '~에 대해'가 돼요.", qs: [
    {"t":"order","ctx":"「우리 어디서 봤죠?」 4화, 보리가 두부 컵에 우유를 따르며","q":"보리의 대사 '난 너에 대해 다 알아.'를 I로 시작해 순서대로 놓으세요","words":["about","know","you","I","all"],"a":"I know all about you.","why":"「너」 둘레를 빙 돌아 다 알아요. 가운데가 되는 you를 about 뒤에."},
    {"t":"order","ctx":"「우리 어디서 봤죠?」 4화, 보리가","q":"'쟤네 뭘 두고 웃는 거지?'를 What으로 시작해 순서대로 놓으세요","words":["laughing","are","What","they","about"],"a":"What are they laughing about?","why":"웃음이 맴도는 「무엇」: what ~ about."},
    {"t":"order","ctx":"「우리 어디서 봤죠?」 4화, 보리가","q":"'쟤는 나에 대해 아무것도 몰라.'를 He로 시작해 순서대로 놓으세요","words":["know","about","anything","me","He","doesn't"],"a":"He doesn't know anything about me.","why":"나를 둘러싼 이야기: about me."},
    {"t":"order","ctx":"「우리 어디서 봤죠?」 4화, 보리가","q":"'겨우 열 걸음쯤이야.'를 It's only로 시작해 순서대로 놓으세요","words":["ten","about","steps","It's only"],"a":"It's only about ten steps.","why":"열의 언저리: 「~쯤」."},
    {"t":"order","ctx":"「우리 어디서 봤죠?」 4화, 두부가","q":"'너에 대해 말해 봐.'를 Tell로 시작해 순서대로 놓으세요","words":["me","Tell","yourself","about"],"a":"Tell me about yourself.","why":"너 둘레의 이야기: about yourself."},
    {"t":"order","ctx":"「우리 어디서 봤죠?」 4화, 두부가","q":"'그걸 어떻게 알아?'를 How로 시작해 순서대로 놓으세요","words":["you","do","about","that","know","How"],"a":"How do you know about that?","why":"that 둘레를 안다는 말."},
    {"t":"order","ctx":"「우리 어디서 봤죠?」 4화, 아주머니가","q":"'얘, 네가 걱정되는구나.'를 I'm으로 시작해 순서대로 놓으세요","words":["about","worried","dear","you","I'm"],"a":"I'm worried about you, dear.","why":"걱정이 너 둘레를 빙빙."}
  ] },
  37: { core: "over는 위로 **넘어간다**, under는 그 **밑**. 진짜 위아래도 숫자의 선도.", qs: [
    {"t":"order","ctx":"「우리 어디서 봤죠?」 5화, 세아가 기계 앞에서 소원을 빌며","q":"세아의 소원 '1등. 모두보다 위야.'를 순서대로 놓으세요","words":["everyone","place","Over","First"],"a":"First place. Over everyone.","why":"모두의 머리 위로 넘어선 자리. 넘어서는 선 앞이 over."},
    {"t":"order","ctx":"「우리 어디서 봤죠?」 5화, 세아가","q":"'침대 위 사진들까지 외로워 보여.'를 Even으로 시작해 순서대로 놓으세요","words":["my","bed","lonely","the photos","over","look","Even"],"a":"Even the photos over my bed look lonely.","why":"닿지 않고 위: over."},
    {"t":"order","ctx":"「우리 어디서 봤죠?」 5화, 세아가","q":"'내 이름은 늘 남들 이름 밑이야.'를 My name으로 시작해 순서대로 놓으세요","words":["is","under","always","other","names","My name"],"a":"My name is always under other names.","why":"순위표에서 남의 이름 밑: under."},
    {"t":"order","ctx":"「우리 어디서 봤죠?」 5화, 세아가","q":"'백 명 넘게 이겼어!'를 I로 시작해 순서대로 놓으세요","words":["a hundred","I","kids","beat","over"],"a":"I beat over a hundred kids!","why":"백이라는 선을 넘어: over."},
    {"t":"order","ctx":"「우리 어디서 봤죠?」 5화, 엄마가","q":"'우리 집엔 아이가 없는데.'를 We로 시작해 순서대로 놓으세요","words":["this","under","We","kids","roof","have","don't"],"a":"We don't have kids under this roof.","why":"지붕 밑, 곧 이 집: under."},
    {"t":"order","ctx":"「우리 어디서 봤죠?」 5화, 세아가","q":"'엄마, 문 밑 좀 봐 줘. 제발.'을 Mom으로 시작해 순서대로 놓으세요","words":["under","Mom","look","Please","the door"],"a":"Mom, look under the door. Please.","why":"문 밑: under."},
    {"t":"order","ctx":"「우리 어디서 봤죠?」 5화, 세아가","q":"'끝났어. 이제 아무도 날 몰라.'를 It's로 시작해 순서대로 놓으세요","words":["now","knows","Nobody","It's","me","over"],"a":"It's over. Nobody knows me now.","why":"끝나는 선을 넘어갔어: over."}
  ] },
  38: { core: "into는 안으로 들어가는 **화살표**, out of는 밖으로 나오는 화살표.", qs: [
    {"t":"order","ctx":"「우리 어디서 봤죠?」 6화, 동전을 넣으려는 세아의 손목을 잡으며 보리가","q":"보리의 대사 '그거 기계 안에 넣지 마!'를 Don't로 시작해 순서대로 놓으세요","words":["into","put","the machine","Don't","it"],"a":"Don't put it into the machine!","why":"it은 동전. 들어갈 곳(the machine) 앞에 into."},
    {"t":"order","ctx":"「우리 어디서 봤죠?」 6화, 세아가","q":"'동전 하나만 기계 안에 넣으면 엄마가 돌아와.'를 One coin으로 시작해 순서대로 놓으세요","words":["Mom","comes back","and","into","the machine","One coin"],"a":"One coin into the machine and Mom comes back.","why":"동전이 기계 안으로 가는 화살표."},
    {"t":"order","ctx":"「우리 어디서 봤죠?」 6화, 세아가","q":"'기계에서 저절로 나왔어?'를 It으로 시작해 순서대로 놓으세요","words":["came","out","It","of","by itself","the machine"],"a":"It came out of the machine by itself?","why":"out of: 안에서 밖으로."},
    {"t":"order","ctx":"「우리 어디서 봤죠?」 6화, 세아가","q":"'다들 기억에서 내가 빠져나가고 있어.'를 I'm으로 시작해 순서대로 놓으세요","words":["slipping","memory","out of","I'm","everyone's"],"a":"I'm slipping out of everyone's memory.","why":"기억 안에 있다가 밖으로: out of."},
    {"t":"order","ctx":"「우리 어디서 봤죠?」 6화, 세아가","q":"'엄마를 거기서 꺼내야 해!'를 I have to로 시작해 순서대로 놓으세요","words":["there","out of","get Mom","I have to"],"a":"I have to get Mom out of there!","why":"기계 안에서 밖으로: out of there."},
    {"t":"order","ctx":"「우리 어디서 봤죠?」 6화, 보리가","q":"'네가 어둠 속으로 사라지게 두지 않아.'를 I won't로 시작해 순서대로 놓으세요","words":["into","I won't","let you","disappear","the dark"],"a":"I won't let you disappear into the dark.","why":"어둠 안으로 들어가는 화살표를 막겠다는 말: into."},
    {"t":"order","ctx":"「우리 어디서 봤죠?」 6화, 보리가","q":"'그 구멍에 손 넣지 마!'를 Don't로 시작해 순서대로 놓으세요","words":["reach","into","Don't","that hole"],"a":"Don't reach into that hole!","why":"손이 구멍 안으로 들어가는 화살표를 막아: into."}
  ] },
  39: { core: "up은 **위쪽 화살표**, down은 **아래쪽 화살표**. 길·숫자·마음이 오르내려요.", qs: [
    {"t":"order","ctx":"「우리 어디서 봤죠?」 7화, 열린 기계에서 사진이 쏟아지자 보리가","q":"보리의 대사 '사진들이 계속 쏟아져!'를 They로 시작해 순서대로 놓으세요","words":["falling","They","down","keep"],"a":"They keep falling down!","why":"사진이 아래쪽 화살표를 타고 떨어져요. 아래로 가면 down."},
    {"t":"order","ctx":"「아빠가 나로 등교했다」 1화, 다미 몸에 들어간 아빠가","q":"'턱 들어. 오늘은 네가 출근하는 거야.'를 Chin으로 시작해 순서대로 놓으세요","words":["You","Chin","up","go","to work today"],"a":"Chin up. You go to work today.","why":"턱이 위로: up."},
    {"t":"order","ctx":"「가방이 바뀌었다」 4화, 개똥이가","q":"'안에서 뭐가 켜졌어.'를 Something으로 시작해 순서대로 놓으세요","words":["in here","lit","Something","up","just"],"a":"Something in here just lit up.","why":"꺼져 있던 게 위로 환해져: lit up."},
    {"t":"order","ctx":"「우리 어디서 봤죠?」 7화, 세아가","q":"'다시는 엄마를 내주지 않을게.'를 I'll로 시작해 순서대로 놓으세요","words":["give","I'll","you","up","never"],"a":"I'll never give you up.","why":"give up: 들어 올려 남에게 건네 버리다, 곧 내주다."},
    {"t":"order","ctx":"「아빠가 나로 등교했다」 2화, 다미 몸에 들어간 아빠가","q":"'그냥 앉고 싶을 뿐인데.'를 I로 시작해 순서대로 놓으세요","words":["just","sit","to","I","down","want"],"a":"I just want to sit down.","why":"몸이 아래로: sit down."},
    {"t":"order","ctx":"「우리 어디서 봤죠?」 7화, 보리가","q":"'저 맨 밑에'를 Down으로 시작해 순서대로 놓으세요","words":["the bottom","at","Down"],"a":"Down at the bottom","why":"down: 아래쪽."},
    {"t":"order","ctx":"「우리 어디서 봤죠?」 7화, 두부가","q":"'빨리, 주워!'를 Quick으로 시작해 순서대로 놓으세요","words":["them","pick","up","Quick"],"a":"Quick, pick them up!","why":"바닥의 사진을 손으로 위로: pick up."}
  ] },
  40: { core: "전치사는 **그림**이에요. 붙고 · 곁에 서고 · 떠나고 · 돌고 · 넘고 · 드나들고 · 오르내려요.", qs: [
    {"t":"order","ctx":"「우리 어디서 봤죠?」 8화, 보리가 기계에 대고 한솔을 부르며","q":"보리의 대사 '나와! 우리랑 같이 가자!'를 순서대로 놓으세요","words":["with","out","Come","us","Come"],"a":"Come out! Come with us!","why":"밖으로(out) 나와서, 우리한테 붙어(with) 같이."},
    {"t":"order","ctx":"「우리 어디서 봤죠?」 1화, 두부가","q":"'나랑 같이 마시자.'를 Drink로 시작해 순서대로 놓으세요","words":["with","it","Drink","me"],"a":"Drink it with me.","why":"with: 붙어서 함께."},
    {"t":"order","ctx":"「우리 어디서 봤죠?」 2화, 보리가","q":"'쟤는 날마다 내 곁에 앉았는데.'를 He로 시작해 순서대로 놓으세요","words":["every day","me","He","by","sat"],"a":"He sat by me every day.","why":"by: 바로 곁."},
    {"t":"order","ctx":"「우리 어디서 봤죠?」 3화, 보리가","q":"'다시 시작할 거야. 「안녕」부터.'를 I'll로 시작해 순서대로 놓으세요","words":["start","again","hello","From","I'll"],"a":"I'll start again. From hello.","why":"from: 출발한 곳."},
    {"t":"order","ctx":"「우리 어디서 봤죠?」 4화, 보리가","q":"'쟤는 나에 대해 아무것도 몰라.'를 He로 시작해 순서대로 놓으세요","words":["about","know","me","anything","doesn't","He"],"a":"He doesn't know anything about me.","why":"about: 둘레."},
    {"t":"order","ctx":"「우리 어디서 봤죠?」 5화, 세아가","q":"'1등. 모두보다 위야.'를 First로 시작해 순서대로 놓으세요","words":["Over","First","everyone","place"],"a":"First place. Over everyone.","why":"over: 모두를 위로 넘어요."},
    {"t":"order","ctx":"「우리 어디서 봤죠?」 7화, 보리가","q":"'계속 쏟아져!'를 They로 시작해 순서대로 놓으세요","words":["down","falling","keep","They"],"a":"They keep falling down!","why":"down: 아래쪽으로."}
  ] },
  41: { core: "through는 **터널**. 한쪽으로 들어가서 반대쪽으로 나와요. into는 들어가서 끝.", qs: [
    {"t":"order","q":"'우리 빠져나왔어!'를 평서문으로 순서대로 놓으세요","words":["came","We","through"],"a":"We came through!","why":"들어가서 반대쪽으로 나왔어요. 빠져나오는 터널이라 through."},
    {"t":"order","q":"'동굴을 지나가.'라고 시키는 말을 평서문으로 순서대로 놓으세요","words":["the cave","Go","through"],"a":"Go through the cave.","why":"입구로 들어가 반대쪽 출구로 나와요. 터널은 through."},
    {"t":"order","q":"'비가 지붕을 뚫고 들어왔어.'를 Rain으로 시작하는 평서문으로 순서대로 놓으세요","words":["came","the roof","through","Rain"],"a":"Rain came through the roof.","why":"구멍 한쪽으로 들어와 반대쪽으로 나왔어요. 뚫고 지나감."},
    {"t":"order","q":"'고양이가 상자 안으로 들어갔어.'를 The cat으로 시작하는 평서문으로 순서대로 놓으세요","words":["into","The cat","the box","went"],"a":"The cat went into the box.","why":"들어가서 거기서 끝이에요. 반대쪽으로 안 나오면 into."},
    {"t":"order","q":"'공이 구멍을 통과했어.'를 The ball로 시작하는 평서문으로 순서대로 놓으세요","words":["the hole","The ball","through","went"],"a":"The ball went through the hole.","why":"구멍 한쪽으로 들어가 반대쪽으로 나왔어요. 통과는 through."},
    {"t":"order","q":"'우리는 숲을 지나갈 수 있어.'를 평서문으로 순서대로 놓으세요","words":["walk","the forest","can","through","We"],"a":"We can walk through the forest.","why":"숲 한쪽으로 들어가 반대쪽으로 나와요. 지나가는 길은 through."},
    {"t":"order","q":"'그 기차는 긴 터널을 지나가.'를 The train으로 시작하는 평서문으로 순서대로 놓으세요","words":["a","through","long tunnel","The train","goes"],"a":"The train goes through a long tunnel.","why":"함정: 우리말은 '터널을 지나'로 말이 뒤에 붙지만 영어는 through가 a long tunnel 앞에 와요."}
  ] },
  42: { core: "between은 **둘 사이**, among은 **여럿 속**. 이웃이 몇인지로 골라요.", qs: [
    {"t":"order","q":"'나는 친구들 속에 있었어.'를 평서문으로 순서대로 놓으세요","words":["among","friends","was","I"],"a":"I was among friends.","why":"친구가 여럿이에요. 여럿 속에 섞이면 among."},
    {"t":"order","q":"'아빠와 나 사이에 앉아.'라고 시키는 말을 평서문으로 순서대로 놓으세요","words":["Dad and me","between","Sit"],"a":"Sit between Dad and me.","why":"양쪽에 하나씩, 딱 둘이에요. 둘 사이에 끼면 between."},
    {"t":"order","q":"'2시와 3시 사이에 와.'라고 시키는 말을 평서문으로 순서대로 놓으세요","words":["two and three","Come","between"],"a":"Come between two and three.","why":"시간의 두 끝 사이. 끼어 있는 게 둘이면 between."},
    {"t":"order","q":"'그는 아이들 속에 있어.'를 평서문으로 순서대로 놓으세요","words":["is","the kids","among","He"],"a":"He is among the kids.","why":"아이들이 여럿이에요. 그 속에 섞이면 among."},
    {"t":"order","q":"'그건 두 언덕 사이에 있어.'를 평서문으로 순서대로 놓으세요","words":["hills","two","between","It's"],"a":"It's between two hills.","why":"언덕이 딱 둘이에요. 둘 사이는 between."},
    {"t":"order","q":"'누가 우리 사이에 앉아 있어?'를 질문으로 순서대로 놓으세요","words":["sitting","us","Who","between","is"],"a":"Who is sitting between us?","why":"양쪽에 우리 둘이 있어요. 둘 사이에 끼면 between."},
    {"t":"order","q":"'그는 두 나무 사이에 서 있어.'를 평서문으로 순서대로 놓으세요","words":["two trees","is","between","He","standing"],"a":"He is standing between two trees.","why":"함정: 우리말은 '두 나무 사이에'로 사이가 뒤에 오지만 영어는 between이 two trees 앞에 와요."}
  ] },
  43: { core: "before는 줄의 **앞**, after는 줄의 **뒤**. 시계도 숫자도 같은 줄이에요.", qs: [
    {"t":"order","q":"'before는 줄의 맨 앞이야.'를 평서문으로 순서대로 놓으세요","words":["the front","Before","of the line","is"],"a":"Before is the front of the line.","why":"줄에서 앞은 before예요. 앞줄이 before, 뒷줄이 after."},
    {"t":"order","q":"'아직 9시 전이야.'를 평서문으로 순서대로 놓으세요","words":["nine","It's","before"],"a":"It's before nine.","why":"9시라는 자리보다 줄 앞이에요. 아직 안 왔으면 before."},
    {"t":"order","q":"'이제 9시가 지났어.'를 평서문으로 순서대로 놓으세요","words":["after","It's","nine"],"a":"It's after nine.","why":"9시라는 자리보다 줄 뒤예요. 이미 지났으면 after."},
    {"t":"order","q":"'9 다음에 뭐가 와?'를 질문으로 순서대로 놓으세요","words":["nine","comes","What","after"],"a":"What comes after nine?","why":"숫자 줄에서 9의 뒤를 물어요. 뒤는 after."},
    {"t":"order","q":"'금요일 다음에 뭐가 와?'를 질문으로 순서대로 놓으세요","words":["Friday","after","comes","What"],"a":"What comes after Friday?","why":"달력 줄에서 금요일의 뒤를 물어요. 뒤는 after."},
    {"t":"order","q":"'9시에서 5분 지났어.'를 평서문으로 순서대로 놓으세요","words":["nine","five","It's","minutes","after"],"a":"It's five minutes after nine.","why":"9시 자리의 뒤로 5분 섰어요. 뒤는 after."},
    {"t":"order","q":"'9시가 되기 10분 전이야.'를 평서문으로 순서대로 놓으세요","words":["minutes","nine","It's","before","ten"],"a":"It's ten minutes before nine.","why":"함정: 우리말은 '9시 10분 전'으로 9시가 앞이지만 영어는 ten minutes가 앞, before nine이 뒤."}
  ] },
  44: { core: "above는 선보다 **위**, below는 선보다 **아래**. 거리는 안 따져요.", qs: [
    {"t":"order","q":"'나는 구름 위에 있어!'를 평서문으로 순서대로 놓으세요","words":["above","I","the clouds","am"],"a":"I am above the clouds!","why":"구름이라는 선보다 높은 곳. 선보다 위는 above."},
    {"t":"order","q":"'그건 은행 위층에 있어.'를 평서문으로 순서대로 놓으세요","words":["the bank","above","It's"],"a":"It's above the bank.","why":"은행 층이라는 선보다 위예요. 위 층은 above."},
    {"t":"order","q":"'그것들은 줄 아래에 있어.'를 평서문으로 순서대로 놓으세요","words":["the line","are","below","They"],"a":"They are below the line.","why":"줄이라는 선보다 낮아요. 선보다 아래는 below."},
    {"t":"order","q":"'내 머리가 빨간 줄 위에 있어?'를 질문으로 순서대로 놓으세요","words":["my head","above","the red line","Is"],"a":"Is my head above the red line?","why":"빨간 줄이 기준선이에요. 그 줄보다 높으면 above."},
    {"t":"order","q":"'나는 가게 위층에 살아.'를 평서문으로 순서대로 놓으세요","words":["live","the shop","I","above"],"a":"I live above the shop.","why":"가게 층이라는 선보다 위예요. 위층은 above."},
    {"t":"order","q":"'우리는 구름보다 한참 아래에 있어.'를 평서문으로 순서대로 놓으세요","words":["are","far","We","the clouds","below"],"a":"We are far below the clouds.","why":"거리는 안 따져요. 멀어도 선보다 아래면 below."},
    {"t":"order","q":"'그녀는 내 아파트 바로 아래층에 살아.'를 평서문으로 순서대로 놓으세요","words":["my apartment","lives","right","She","below"],"a":"She lives right below my apartment.","why":"함정: 우리말은 '내 아파트 바로 아래'로 아래가 끝이지만 영어는 right below가 my apartment 앞."}
  ] },
  45: { core: "around는 **빙 둘러요**. 가운데를 둘러싸거나 한 바퀴 돌아서 가요.", qs: [
    {"t":"order","q":"'이쪽 길은 호수를 빙 돌아가.'를 평서문으로 순서대로 놓으세요","words":["around","the lake","goes","This way"],"a":"This way goes around the lake.","why":"길이 호수 둘레를 빙 돌아요. 둘레를 도는 그림이 around."},
    {"t":"order","q":"'그건 모퉁이를 돌면 있어.'를 평서문으로 순서대로 놓으세요","words":["around","the corner","It's"],"a":"It's around the corner.","why":"한 번 돌아서 가야 나와요. 돌아서 가는 그림이 around."},
    {"t":"order","q":"'3시쯤이야.'를 평서문으로 순서대로 놓으세요","words":["three o'clock","It's","around"],"a":"It's around three o'clock.","why":"3시라는 점의 둘레라서 '쯤'. 시각 앞에서도 around."},
    {"t":"order","q":"'불 둘레에 앉자.'를 Let's로 시작하는 평서문으로 순서대로 놓으세요","words":["sit","the fire","Let's","around"],"a":"Let's sit around the fire.","why":"불이 가운데, 사람이 동그랗게. 둘러싸는 자리도 around."},
    {"t":"order","q":"'달은 지구를 돌아.'를 The moon으로 시작하는 평서문으로 순서대로 놓으세요","words":["goes","around","The moon","the earth"],"a":"The moon goes around the earth.","why":"달이 지구 둘레를 빙 돌아요. 돌아서 가는 그림이 around."},
    {"t":"order","q":"'그녀는 목에 스카프를 두르고 있어.'를 She로 시작하는 평서문으로 순서대로 놓으세요","words":["around","She","a scarf","her neck","wears"],"a":"She wears a scarf around her neck.","why":"스카프가 목 둘레를 빙 감싸요. 둘러싸는 그림은 around."},
    {"t":"order","q":"'우리는 연못을 한 바퀴 돌았어.'를 We로 시작하는 평서문으로 순서대로 놓으세요","words":["the","pond","around","We","walked"],"a":"We walked around the pond.","why":"함정: 우리말은 '연못을 한 바퀴'로 말이 뒤에 붙지만 영어는 around가 the pond 앞에 와요."}
  ] },
  46: { core: "across는 **가로지르기**, along은 **따라가기**. 끝에서 끝이냐, 길이만큼 쭉이냐.", qs: [
    {"t":"order","q":"'우리는 해안을 따라 달리고 있어.'를 We're로 시작하는 평서문으로 순서대로 놓으세요","words":["along","driving","the coast","We're"],"a":"We're driving along the coast.","why":"해안이 뻗은 방향 그대로 따라가요. 따라가기는 along."},
    {"t":"order","q":"'그 길은 강을 따라 이어져.'를 It으로 시작하는 평서문으로 순서대로 놓으세요","words":["goes","along","the river","It"],"a":"It goes along the river.","why":"강이 뻗은 방향 그대로 이어져요. 길이만큼 쭉은 along."},
    {"t":"order","q":"'우리는 다리를 걸어서 건너.'를 We로 시작하는 평서문으로 순서대로 놓으세요","words":["across","walk","the bridge","We"],"a":"We walk across the bridge.","why":"다리의 이쪽 끝에서 저쪽 끝으로 가요. 끝에서 끝은 across."},
    {"t":"order","q":"'그는 강을 헤엄쳐 건너.'를 He로 시작하는 평서문으로 순서대로 놓으세요","words":["swims","across","He","the river"],"a":"He swims across the river.","why":"강의 이쪽 끝에서 저쪽 끝으로 가요. 겉면 위를 건너면 across."},
    {"t":"order","q":"'나는 해변을 따라 달려.'를 I로 시작하는 평서문으로 순서대로 놓으세요","words":["along","I","the beach","run"],"a":"I run along the beach.","why":"해변이 뻗은 방향을 따라 가요. 따라가기는 along."},
    {"t":"order","q":"'강을 가로질러 다리가 하나 있어.'를 There is로 시작하는 평서문으로 순서대로 놓으세요","words":["bridge","the river","There is","across","a"],"a":"There is a bridge across the river.","why":"다리가 강의 이쪽 끝에서 저쪽 끝까지 놓여 있어요. 끝에서 끝은 across."},
    {"t":"order","q":"'길을 따라 나무들이 서 있어.'를 There are로 시작하는 평서문으로 순서대로 놓으세요","words":["road","trees","There are","the","along"],"a":"There are trees along the road.","why":"함정: 우리말은 '길을 따라'가 먼저지만 영어는 There are trees 뒤에 along the road."}
  ] },
  47: { core: "behind는 **뒤쪽**, beside는 **나란한 옆**. 뒤면 behind, 나란히면 beside.", qs: [
    {"t":"order","q":"'네 옆에 앉아도 돼?'를 질문으로 순서대로 놓으세요","words":["beside","sit","I","you","Can"],"a":"Can I sit beside you?","why":"나란히 앉는 옆자리. 나란히 서는 그림은 beside."},
    {"t":"order","q":"'그녀는 나무 뒤에 있어.'를 평서문으로 순서대로 놓으세요","words":["behind","the tree","She's"],"a":"She's behind the tree.","why":"나무에 가려진 뒤쪽이에요. 뒤쪽은 behind."},
    {"t":"order","q":"'그녀는 내 옆에 있어.'를 평서문으로 순서대로 놓으세요","words":["me","She's","beside"],"a":"She's beside me.","why":"나란히 서 있는 옆자리. 나란한 옆은 beside."},
    {"t":"order","q":"'그건 네 뒤에 있어.'를 평서문으로 순서대로 놓으세요","words":["you","behind","It's"],"a":"It's behind you.","why":"가려지지 않아도 네 뒤쪽이면 behind."},
    {"t":"order","q":"'네 뒤에 누가 있어?'를 질문으로 순서대로 놓으세요","words":["you","Who","behind","is"],"a":"Who is behind you?","why":"네 뒤쪽에 있는 사람을 물어요. 뒤쪽은 behind."},
    {"t":"order","q":"'예린은 나무 뒤에 있어?'를 질문으로 순서대로 놓으세요","words":["the tree","Yerin","behind","Is"],"a":"Is Yerin behind the tree?","why":"나무에 가려졌는지 물어요. 가려진 뒤쪽은 behind."},
    {"t":"order","q":"'나는 네 옆에 앉고 싶어.'를 I로 시작하는 평서문으로 순서대로 놓으세요","words":["beside","sit","you","want","I","to"],"a":"I want to sit beside you.","why":"함정: 우리말은 '네 옆에'가 먼저지만 영어는 sit 뒤에 beside you가 와요."}
  ] },
  48: { core: "이번 달 그림은 **길·자리·줄**. 그림부터 고르면 전치사가 따라와요.", qs: [
    {"t":"order","q":"'우리는 터널을 차로 통과했어.'를 We로 시작하는 평서문으로 순서대로 놓으세요","words":["through","drove","We","the tunnel"],"a":"We drove through the tunnel.","why":"터널 한쪽으로 들어가 반대쪽으로 나와요. 터널은 through."},
    {"t":"order","q":"'기온이 0도보다 아래야.'를 평서문으로 순서대로 놓으세요","words":["zero","below","It's"],"a":"It's below zero.","why":"0이라는 선보다 아래예요. 선 아래는 below."},
    {"t":"order","q":"'그건 문 뒤에 있어.'를 평서문으로 순서대로 놓으세요","words":["behind","the door","It's"],"a":"It's behind the door.","why":"문에 가려진 뒤쪽이에요. 뒤쪽은 behind."},
    {"t":"order","q":"'그들은 호수를 헤엄쳐 건넜어.'를 They로 시작하는 평서문으로 순서대로 놓으세요","words":["swam","across","They","the lake"],"a":"They swam across the lake.","why":"호수의 이쪽 끝에서 저쪽 끝으로 가요. 끝에서 끝은 across."},
    {"t":"order","q":"'그들은 식탁에 둘러앉았어.'를 They로 시작하는 평서문으로 순서대로 놓으세요","words":["around","They","the table","sat"],"a":"They sat around the table.","why":"식탁이 가운데, 사람이 동그랗게 앉아요. 둘러싸면 around."},
    {"t":"order","q":"'그는 책들 속에서 표를 찾았어.'를 He로 시작하는 평서문으로 순서대로 놓으세요","words":["among","the books","He","a ticket","found"],"a":"He found a ticket among the books.","why":"책 여러 권 속에 섞여 있었어요. 여럿 속은 among."},
    {"t":"order","q":"'나는 저녁 먹기 전에 손을 씻어.'를 I로 시작하는 평서문으로 순서대로 놓으세요","words":["before","dinner","wash","I","my hands"],"a":"I wash my hands before dinner.","why":"함정: 우리말은 '저녁 먹기 전에'가 먼저지만 영어는 wash my hands 뒤에 before dinner."}
  ] },
  49: { core: "during은 **시간의 띠**. 일이 벌어지는 동안은 during, 길이는 for.", qs: [
    {"t":"order","q":"'그 불은 가장 심한 폭풍 동안에도 꺼진 적이 없어.'를 It으로 시작하는 평서문으로 순서대로 놓으세요","words":["during","never","went out","the worst storm","It"],"a":"It never went out during the worst storm.","why":"폭풍이라는 일이 벌어지는 띠 안이에요. 사건 동안은 during."},
    {"t":"order","q":"'나는 두 시간 동안 잤어.'를 I로 시작하는 평서문으로 순서대로 놓으세요","words":["two hours","for","slept","I"],"a":"I slept for two hours.","why":"두 시간은 길이에요. 길이는 during이 아니라 for."},
    {"t":"order","q":"'이틀 동안 비가 왔어.'를 It으로 시작하는 평서문으로 순서대로 놓으세요","words":["two days","rained","for","It"],"a":"It rained for two days.","why":"이틀은 길이에요. 길이를 말하면 for."},
    {"t":"order","q":"'수업 중에 전화가 울렸어.'를 The phone으로 시작하는 평서문으로 순서대로 놓으세요","words":["rang","the class","The phone","during"],"a":"The phone rang during the class.","why":"수업이라는 띠 안에서 생긴 일이에요. 사건 동안은 during."},
    {"t":"order","q":"'나는 영화 보는 중에 잠들었어.'를 I로 시작하는 평서문으로 순서대로 놓으세요","words":["asleep","the movie","I","during","fell"],"a":"I fell asleep during the movie.","why":"영화라는 일이 벌어지는 띠 안에서 잠들었어요. 그래서 during."},
    {"t":"order","q":"'우리는 폭풍 동안 집에 있었어.'를 We로 시작하는 평서문으로 순서대로 놓으세요","words":["home","stayed","the storm","We","during"],"a":"We stayed home during the storm.","why":"폭풍이라는 일이 벌어지는 띠 안이에요. 사건 앞에는 during."},
    {"t":"order","q":"'폭풍 동안 뭐 했어?'를 What으로 시작하는 질문으로 순서대로 놓으세요","words":["do","the storm","What","during","you","did"],"a":"What did you do during the storm?","why":"함정: 우리말은 '폭풍 동안'이 먼저지만 영어는 What did you do 뒤에 during."}
  ] },
  50: { core: "until은 **끝 말뚝**까지 쭉, since는 **시작 말뚝**에서 지금까지 쭉.", qs: [
    {"t":"order","q":"'난 그칠 때까지 기다릴 거야.'를 I'll로 시작하는 평서문으로 순서대로 놓으세요","words":["until","it stops","wait","I'll"],"a":"I'll wait until it stops.","why":"비가 그칠 끝 말뚝까지 기다림이 쭉 이어져요. 끝까지는 until."},
    {"t":"order","q":"'우리는 6시까지 기다릴 거야.'를 We'll로 시작하는 평서문으로 순서대로 놓으세요","words":["until","six","wait","We'll"],"a":"We'll wait until six.","why":"6시라는 끝 말뚝까지 기다림이 쭉 이어져요. 끝까지 쭉은 until."},
    {"t":"order","q":"'나는 정오부터 기다려 왔어.'를 I've로 시작하는 평서문으로 순서대로 놓으세요","words":["since","noon","waited","I've"],"a":"I've waited since noon.","why":"정오 시작 말뚝에서 지금까지 이어진 줄이에요. 시작부터는 since."},
    {"t":"order","q":"'그녀는 어두워질 때까지 공부했어.'를 She로 시작하는 평서문으로 순서대로 놓으세요","words":["until","She","dark","studied"],"a":"She studied until dark.","why":"어두워지는 끝 말뚝까지 공부가 이어졌어요. 끝까지는 until."},
    {"t":"order","q":"'그녀는 월요일부터 계속 아파.'를 She로 시작하는 평서문으로 순서대로 놓으세요","words":["sick","since","She","Monday","has been"],"a":"She has been sick since Monday.","why":"월요일 시작 말뚝에서 지금까지 이어져요. since에는 보통 has가 같이 와요."},
    {"t":"order","q":"'우리는 2020년부터 친구야.'를 We로 시작하는 평서문으로 순서대로 놓으세요","words":["friends","We","since","have been","2020"],"a":"We have been friends since 2020.","why":"2020 시작 말뚝에서 지금까지 친구로 이어져요. since에는 보통 have가 같이 와요."},
    {"t":"order","q":"'네가 돌아올 때까지 기다릴게.'를 I will로 시작하는 평서문으로 순서대로 놓으세요","words":["until","will","wait","you","I","come back"],"a":"I will wait until you come back.","why":"함정: 우리말은 '네가 돌아올 때까지'가 먼저지만 영어는 I will wait 뒤에 until."}
  ] },
  51: { core: "without은 **빈자리**. with에서 빠져 자리가 비었어요.", qs: [
    {"t":"order","q":"'차 없이 우리는 어떻게 가?'를 Without으로 시작하는 질문으로 순서대로 놓으세요","words":["how","we","a car","go","do","Without"],"a":"Without a car, how do we go?","why":"차 자리가 비었어요. with가 빠진 빈자리는 without."},
    {"t":"order","q":"'그녀는 친구 없이 집에 갔어.'를 She로 시작하는 평서문으로 순서대로 놓으세요","words":["without","She went home","her friend"],"a":"She went home without her friend.","why":"친구 자리가 비었어요. 없는 사람 앞이 without."},
    {"t":"order","q":"'그는 개 없이 걸어.'를 He로 시작하는 평서문으로 순서대로 놓으세요","words":["his dog","without","He walks"],"a":"He walks without his dog.","why":"함께 걷던 개의 자리가 비었어요. with의 반대쪽 그림."},
    {"t":"order","q":"'나는 안경 없이는 못 봐.'를 I로 시작하는 평서문으로 순서대로 놓으세요","words":["can't see","my glasses","I","without"],"a":"I can't see without my glasses.","why":"안경 자리가 비면 볼 수 없어요. 물건이 빠진 빈자리도 without."},
    {"t":"order","q":"'그녀는 음악 없이는 못 자.'를 She로 시작하는 평서문으로 순서대로 놓으세요","words":["music","without","She","can't sleep"],"a":"She can't sleep without music.","why":"음악 자리가 비면 잠도 안 와요. 빠진 것이 빈자리를 만들어요."},
    {"t":"order","q":"'너는 아침을 안 먹고 학교에 가면 안 돼.'를 You로 시작하는 평서문으로 순서대로 놓으세요","words":["eating","go to school","You","without","breakfast","can't"],"a":"You can't go to school without eating breakfast.","why":"빠진 게 '먹기'라는 행동이에요. without 뒤 행동은 -ing."},
    {"t":"order","q":"'그는 한마디도 없이 떠났어.'를 He로 시작하는 평서문으로 순서대로 놓으세요","words":["a","saying","without","He","word","left"],"a":"He left without saying a word.","why":"함정: 우리말은 '한마디 없이 떠났다'지만 영어는 left가 먼저, without saying a word가 뒤."}
  ] },
  52: { core: "against는 **맞대고 미는 힘**. 기댐·겨룸·반대가 한 그림이에요.", qs: [
    {"t":"order","q":"'바람이 우리를 맞받아 밀고 있어.'를 The로 시작하는 평서문으로 순서대로 놓으세요","words":["against","The","is","us","pushing","wind"],"a":"The wind is pushing against us.","why":"바람이 우리 쪽으로 힘을 싣고 밀어요. 맞대고 미는 힘은 against."},
    {"t":"order","q":"'나는 그것에 반대해.'를 평서문으로 순서대로 놓으세요","words":["against","I'm","it"],"a":"I'm against it.","why":"마음이 반대쪽에서 맞서 밀어요. be 동사 뒤에 against가 바로 와요."},
    {"t":"order","q":"'그는 문에 기대.'를 He로 시작하는 평서문으로 순서대로 놓으세요","words":["the door","against","He leans"],"a":"He leans against the door.","why":"몸무게를 싣고 문을 밀어요. 닿기만 한 on과 달리 힘이 오가요."},
    {"t":"order","q":"'모두가 그 생각에 반대해.'를 평서문으로 순서대로 놓으세요","words":["against","the idea","is","Everyone"],"a":"Everyone is against the idea.","why":"모두가 그 생각과 반대쪽에 서서 밀어요. 반대도 맞대고 미는 힘."},
    {"t":"order","q":"'누가 새 규칙에 반대해?'를 질문으로 순서대로 놓으세요","words":["the new rule","is","Who","against"],"a":"Who is against the new rule?","why":"규칙과 반대쪽에 선 사람이 누구냐고 물어요. 반대 = against."},
    {"t":"order","q":"'그녀는 문에 등을 대고 눌렀어.'를 She로 시작하는 평서문으로 순서대로 놓으세요","words":["against","pressed","the door","She","her back"],"a":"She pressed her back against the door.","why":"등이 문을 맞대고 밀어요. 힘이 오가는 접촉은 against."},
    {"t":"order","q":"'우리는 바람을 거슬러 자전거를 탔어.'를 We로 시작하는 평서문으로 순서대로 놓으세요","words":["rode","We","against","our bikes","the wind"],"a":"We rode our bikes against the wind.","why":"함정: 우리말은 '바람을 거슬러'가 앞이지만 영어는 against the wind가 뒤."}
  ] },
  53: { core: "like는 **거울**(닮음), as는 **명찰**(맡은 역할).", qs: [
    {"t":"order","q":"'그녀는 운전사처럼 보여.'를 She로 시작하는 평서문으로 순서대로 놓으세요","words":["like","a driver","looks","She"],"a":"She looks like a driver.","why":"운전사 모습이 거울에 비쳐요. 닮은 모습이라 like."},
    {"t":"order","q":"'그는 의사처럼 보여.'를 He로 시작하는 평서문으로 순서대로 놓으세요","words":["like","a doctor","He looks"],"a":"He looks like a doctor.","why":"의사 같은 모습이 비쳐요. 닮음은 거울, like."},
    {"t":"order","q":"'그녀는 간호사로 일해.'를 She로 시작하는 평서문으로 순서대로 놓으세요","words":["a nurse","She works","as"],"a":"She works as a nurse.","why":"간호사 명찰을 달고 일해요. 역할은 as."},
    {"t":"order","q":"'그들은 로봇처럼 춤춰.'를 They로 시작하는 평서문으로 순서대로 놓으세요","words":["dance","robots","like","They"],"a":"They dance like robots.","why":"진짜 로봇은 아니고 모습만 닮았어요. 거울이라 like."},
    {"t":"order","q":"'그녀는 가수처럼 들려.'를 She로 시작하는 평서문으로 순서대로 놓으세요","words":["like","sounds","a singer","She"],"a":"She sounds like a singer.","why":"소리가 가수를 닮았을 뿐이에요. 닮음이라 like."},
    {"t":"order","q":"'우리는 이 상자를 의자로 쓸 수 있어.'를 We로 시작하는 평서문으로 순서대로 놓으세요","words":["use","as","We can","a chair","this box"],"a":"We can use this box as a chair.","why":"상자가 의자 명찰을 달고 역할을 맡아요. 역할은 as."},
    {"t":"order","q":"'내 여동생은 새처럼 노래해.'를 My로 시작하는 평서문으로 순서대로 놓으세요","words":["like","sister","a bird","sings","My"],"a":"My sister sings like a bird.","why":"함정: 우리말은 '새처럼'이 동사 앞이지만 영어는 sings like a bird로 뒤."}
  ] },
  54: { core: "because of는 이유를 **등에 업고**, despite는 걸림돌을 **지나쳐** 가요.", qs: [
    {"t":"order","q":"'우리는 폭풍 때문에 늦었어.'를 We're로 시작하는 평서문으로 순서대로 놓으세요","words":["the","because of","storm","We're late"],"a":"We're late because of the storm.","why":"폭풍이라는 이유를 등에 업고 늦었어요. 이유 = because of."},
    {"t":"order","q":"'나는 차가 막혀서 늦었어.'를 I'm으로 시작하는 평서문으로 순서대로 놓으세요","words":["because of","I'm late","the traffic"],"a":"I'm late because of the traffic.","why":"차가 막힌다는 이유를 업고 늦었어요. because of 뒤에 이유가 와요."},
    {"t":"order","q":"'우리는 비가 왔는데도 경기했어.'를 We로 시작하는 평서문으로 순서대로 놓으세요","words":["despite","We played","the rain"],"a":"We played despite the rain.","why":"비라는 걸림돌을 지나쳐 그대로 했어요. 걸림돌 앞은 despite."},
    {"t":"order","q":"'그녀는 선물 때문에 웃었어.'를 She로 시작하는 평서문으로 순서대로 놓으세요","words":["because of","the","She smiled","gift"],"a":"She smiled because of the gift.","why":"선물이라는 이유를 등에 업고 웃었어요. 이유는 because of."},
    {"t":"order","q":"'그는 다쳤는데도 이겼어.'를 He로 시작하는 평서문으로 순서대로 놓으세요","words":["his","despite","injury","He won"],"a":"He won despite his injury.","why":"부상이라는 걸림돌을 지나쳐 이겼어요. 뜻밖의 결과는 despite."},
    {"t":"order","q":"'그 버스는 눈 때문에 늦었어.'를 The로 시작하는 평서문으로 순서대로 놓으세요","words":["snow","because of","The bus was late","the"],"a":"The bus was late because of the snow.","why":"눈이라는 이유를 업고 늦었어요. because of 뒤에 명사가 와요."},
    {"t":"order","q":"'폭우가 와도 그는 계속 걸었어.'를 He로 시작하는 평서문으로 순서대로 놓으세요","words":["heavy","the","He kept walking","despite","rain"],"a":"He kept walking despite the heavy rain.","why":"함정: 우리말은 '폭우가 와도'가 앞이지만 영어는 He kept walking 뒤에 despite."}
  ] },
  55: { core: "toward는 **가리키며 가는 중**, beyond는 선 **너머 저편**.", qs: [
    {"t":"order","q":"'우리는 빛 쪽으로 가고 있어.'를 We로 시작하는 평서문으로 순서대로 놓으세요","words":["toward","heading","We","are","the light"],"a":"We are heading toward the light.","why":"빛을 가리키며 가는 중이에요. 아직 도착 전이라 toward."},
    {"t":"order","q":"'그건 저 언덕 너머에 있어.'를 평서문으로 순서대로 놓으세요","words":["beyond","It's","that hill"],"a":"It's beyond that hill.","why":"언덕이라는 선을 넘은 저편에 있어요. 넘은 저편은 beyond."},
    {"t":"order","q":"'그는 문 쪽으로 달려.'를 He로 시작하는 평서문으로 순서대로 놓으세요","words":["toward","the gate","He runs"],"a":"He runs toward the gate.","why":"문 쪽을 가리키며 달리는 중이에요. 닿았는지는 몰라요."},
    {"t":"order","q":"'그 버스는 바다 쪽으로 가고 있어.'를 The bus로 시작하는 평서문으로 순서대로 놓으세요","words":["toward","The bus","the sea","is going"],"a":"The bus is going toward the sea.","why":"바다를 가리키며 가는 중이에요. 방향이 그쪽이면 toward."},
    {"t":"order","q":"'공원은 다리 너머에 있어.'를 평서문으로 순서대로 놓으세요","words":["beyond","is","The park","the bridge"],"a":"The park is beyond the bridge.","why":"다리라는 선을 넘은 저편에 공원이 있어요. 저편은 beyond."},
    {"t":"order","q":"'작은 소년이 문 쪽으로 걸어갔어.'를 A로 시작하는 평서문으로 순서대로 놓으세요","words":["door","toward","walked","the","A little boy"],"a":"A little boy walked toward the door.","why":"문을 가리키며 걸어갔어요. 도착은 안 말하고 방향만 말해요."},
    {"t":"order","q":"'저 언덕 너머에 작은 마을이 있어.'를 There로 시작하는 평서문으로 순서대로 놓으세요","words":["hill","beyond","There is","a small village","that"],"a":"There is a small village beyond that hill.","why":"함정: 우리말은 '언덕 너머에'가 앞이지만 영어는 There is 먼저, beyond가 뒤."}
  ] },
  56: { core: "전치사는 외울 목록이 아니라 **그림이 모인 지도**예요.", qs: [
    {"t":"order","q":"'우리는 빛 쪽으로 걸어왔어.'를 We로 시작하는 평서문으로 순서대로 놓으세요","words":["toward","We","walked","the light"],"a":"We walked toward the light.","why":"빛을 가리키며 걸어왔어요. 그쪽으로 가는 그림은 toward."},
    {"t":"order","q":"'그녀는 영화 하는 동안 잤어.'를 She로 시작하는 평서문으로 순서대로 놓으세요","words":["during","She slept","the movie"],"a":"She slept during the movie.","why":"영화라는 일이 벌어지는 띠 안이에요. 사건 동안은 during."},
    {"t":"order","q":"'그는 코트 없이 떠났어.'를 He로 시작하는 평서문으로 순서대로 놓으세요","words":["his coat","without","He left"],"a":"He left without his coat.","why":"코트 자리가 비었어요. with가 빠진 빈자리는 without."},
    {"t":"order","q":"'사다리가 벽에 기대 있어.'를 The로 시작하는 평서문으로 순서대로 놓으세요","words":["leans","the wall","against","The ladder"],"a":"The ladder leans against the wall.","why":"벽을 맞대고 미는 힘이에요. 기댐도 against."},
    {"t":"order","q":"'눈이 와도 우리는 왔어.'를 We로 시작하는 평서문으로 순서대로 놓으세요","words":["the","despite","snow","We came"],"a":"We came despite the snow.","why":"눈이라는 걸림돌을 지나쳐 왔어요. 뜻밖의 결과는 despite."},
    {"t":"order","q":"'나는 5월부터 여기 살고 있어.'를 I로 시작하는 평서문으로 순서대로 놓으세요","words":["since","I","May","lived here","have"],"a":"I have lived here since May.","why":"5월이라는 시작 말뚝에서 지금까지 쭉 이어져요. 시작은 since."},
    {"t":"order","q":"'그는 왕처럼 살아.'를 He로 시작하는 평서문으로 순서대로 놓으세요","words":["like","lives","king","He","a"],"a":"He lives like a king.","why":"함정: 우리말은 '왕처럼 살아'지만 영어는 lives 먼저, like a king이 뒤. 닮음은 거울."}
  ] },
};
