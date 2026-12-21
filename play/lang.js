// PROTOTYPE - NOT FOR PRODUCTION
// Question: 카운트다운 동안 "더 가운데로 갈까, 여기서 멈출까"를 고민하다 셔터 순간 굳는 게 재밌는가?
// Date: 2026-12-14
//
// Every word a player reads or hears, in English. The game is written in Korean; anything it
// draws or says passes through T(), which looks the Korean up here. To add a language, copy the
// `en` block, translate the right-hand side, and add its code to LANGS.
// - A key with {0}, {1}… matches text with a number or a name in that spot; the English puts
//   the same {0}, {1}… where they belong in its sentence.
// - A string missing here is shown in Korean, never blank: safe to add text before translating it.
window.LANGS = ['ko', 'en'];
window.LANG_TEXT = { en: {
  // ---- title, menus, buttons
  '몰래 한 컷 · 남의 사진에 끼어들기': 'Sneak into strangers’ photos', '남의 사진에 몰래 끼어들기': 'Sneak into strangers’ photos',
  '끌어서 걷기 · 떼면 굳기 · 1–4 포즈 · Space 점프/까치발 · P 일시정지 · M 소리': 'Drag to walk · let go to freeze · 1–4 pose · Space jump · P pause · M sound',
  '여행 떠나기': 'Go on a trip', 'Enter — 사진 5장 = 앨범 한 쪽': 'Enter — 5 photos = 1 album page',
  '무한 모드': 'Endless', 'E — 점점 빨라져요 · 목숨 3개': 'E — faster and faster · 3 lives',
  '오늘의 사진': 'Photo of the day', 'T — 오늘 {0}번 남음 · 모두가 같은 장면': 'T — {0} tries left · same scene for all',
  'T — 광고 보고 1번 더': 'T — watch an ad for 1 more', '앨범 책': 'Album', '꾸미기 {0}/{1}': 'Closet {0}/{1}',
  '앨범 {0}쪽 · 여행 최고 {1}점 · 무한 최고 {2}장': 'Album {0} pages · best trip {1} · endless best {2}',
  '오늘의 할 일 · 도장 {0}개': 'Today · {0} stamps', '오늘의 할 일 · 도장 {0}개 · 연속 {1}일': 'Today · {0} stamps · {1}-day streak',
  '참 잘했어요': 'Great job!', '일시정지': 'Paused', 'P · 탭: 계속하기': 'P · tap: continue',
  '결과 보기': 'See results', '광고 보고 이어하기': 'Watch an ad to continue', 'Enter — 한 번만 · 보상형 광고': 'Enter — once only · rewarded ad',
  '여행 끝': 'Trip over', '무한 모드 끝': 'Endless over', '{0}번 들켰어요': 'Caught {0} times', '{0}장까지 버텼어요': 'You lasted {0} photos',
  '광고 자리': 'Ad goes here', '시제품: 실제 광고 대신 이 화면이 떠요': 'Prototype: a real ad would show here', '끝': 'Done', '탭 · Enter: 닫기': 'Tap · Enter: close',
  '다음 여행': 'Next trip', '한 번 더': 'Again', 'Enter · 탭': 'Enter · tap', 'Enter · R': 'Enter · R', 'Esc: 제목으로': 'Esc: title', '제목으로': 'Title',
  '여행 앨범 · {0}쪽': 'Trip album · page {0}', '총점 {0}': 'Total {0}', '총점 {0} · 최고 {1}장': 'Total {0} · best {1} photos',
  '무한 모드 · {0}장': 'Endless · {0} photos', '최고 기록!': 'New best!', '속도 {0}단계까지': 'Reached speed {0}',
  '추억 앨범 · {0}장': 'Memory album · {0}', '들어간 사진이 여기에 모여요': 'Photos you got into end up here', '성공한 사진만 붙어요': 'Only the good ones are kept',
  '이전': 'Prev', '다음': 'Next', '닫기': 'Close',
  '꾸미기 · {0}/{1}': 'Closet · {0}/{1}', '다 입었어요': 'Done', '모자': 'Hat', '상의': 'Top', '하의': 'Bottom', '머리': 'Hair', '소품': 'Extra',
  '{0} 하면 열려요': 'Unlock: {0}', '새 꾸미기 {0}개! 꾸미기에서 입어 보세요': '{0} new outfit pieces! Try them in the closet',
  '새 장소: {0}': 'New places: {0}', '할 일 완료: {0}': 'Done: {0}', '오늘의 도장 쾅! 연속 {0}일': 'Stamp! {0}-day streak',
  '오늘의 사진 1번 더!': 'One more Photo of the day!', '등장인물': 'Characters', '{0} ({1}/{2})': '{0} ({1}/{2})',

  // ---- the photo HUD
  '여행 {0}': 'Trip {0}', '들킴': 'Caught', '어색': 'Awkward', '목숨': 'Lives',
  '무한 · {0}장째 · 속도 {1}단계': 'Endless · photo {0} · speed {1}', '오늘의 사진 · {0}': 'Photo of the day · {0}',
  '{0}장 · {1} — {2}': 'Photo {0} · {1} — {2}', '나': 'Me', '브이': 'V', '하트': 'Heart', '만세': 'Hooray', '차렷': 'Still',
  '점프': 'Jump', '까치발': 'Tiptoe', '눈 뜨기': 'Open eyes', '속도 UP!': 'Speed UP!', '얼음!': 'Freeze!', '흡': 'Hup',
  '찰칵!': 'Snap!', '찰칵! 한 장 더~': 'Snap! One more~', '들켰다!': 'Caught!', '탭 · Enter: {0}': 'Tap · Enter: {0}',
  '다음 장': 'Next photo', '앨범 보기': 'See album', '보너스 · {0}': 'Bonus · {0}',
  '오늘 {0}번째 시도 · 오늘 최고 {1}점': 'Try {0} today · best today {1} pts', '오늘 첫 시도예요': 'First try today',

  // ---- hints
  '누르고 끌어서 들어가세요. 손을 떼면 굳어요.': 'Drag yourself in. Let go to freeze.',
  '학사모 던질 때 같이 점프! (Space · 점프)': 'Jump when the caps fly! (Space)', '바람이 불면 자리가 바뀌어요': 'Wind shuffles everyone around',
  '뒷줄은 까치발! (Space · 까치발)': 'Back row: tiptoe! (Space)', '부장님이 자꾸 둘러봐요': 'The boss keeps looking around',
  '열차가 흔들려요. 사진이 작아요': 'The train shakes. Small photo', '카메라가 옆으로 움직여요. 따라가세요': 'The camera moves. Follow it',
  '"더 붙으세요!" 하면 다들 가운데로 모여요': '"Squeeze in!" pulls everyone to the middle', '"더 붙으세요!" 하면 가운데로 모여요': '"Squeeze in!" pulls everyone to the middle',
  '빨간 불이 깜빡이면 진짜 찍어요!': 'Red light blinking = the real shot!', '사진사가 둘러볼 땐 움직이면 들켜요': 'Don’t move while the photographer looks',
  '움직이지 마세요!': 'Don’t move!', '{0}이 고개를 들어요…': '{0} is looking up…', '사진사가 카메라를 내려요…': 'The photographer lowers the camera…',
  '주인공 얼굴을 가리고 있어요!': 'You’re hiding the star’s face!', '사진 밖이에요! 따라가세요': 'You’re out of the photo! Follow it',
  '지각생이 앞을 가려요! 옆으로 비켜요': 'A latecomer is blocking you! Step aside', '지금! 눈 뜨기 (Space)': 'Now! Open your eyes (Space)', '빨간 불이 켜지면 눈 뜨기': 'Open your eyes at the red light',
  '산 위라 바람이 불면 자리가 바뀌어요': 'Windy hilltop: everyone shuffles', '셋에 다 같이 점프! (Space · 점프)': 'Everyone jumps on three! (Space)',
  '가이드님이 자꾸 둘러봐요': 'The guide keeps looking around', '골목이 좁아요. "더 붙으세요!"': 'Narrow alley. "Squeeze in!"',
  '유람선이라 흔들려요. 사진이 작아요': 'The boat rocks. Small photo', '셀카봉이 움직여요. 따라가세요': 'The selfie stick moves. Follow it',
  '바닷바람이 불면 자리가 바뀌어요': 'Sea wind shuffles everyone', '갈대 바람이 불면 자리가 바뀌어요': 'Wind in the reeds shuffles everyone',
  '해설사님이 자꾸 둘러봐요': 'The tour guide keeps looking around', '나뭇잎 바람이 불면 자리가 바뀌어요': 'A breeze shuffles everyone',
  '징검다리 위라 흔들려요. 사진이 작아요': 'Wobbly stepping stones. Small photo',

  // ---- results on the polaroid
  '성공! 존재감 {0}%': 'Made it! Presence {0}%', '자연스러움 {0}% · {1}점': 'Natural {0}% · {1} pts', '{0}점': '{0} pts', '0점': '0 pts',
  '보너스 성공: {0} +{1}': 'Bonus: {0} +{1}', '사진에 안 들어갔어요': 'You weren’t in the photo', '이 장은 실패': 'This one failed',
  '사진이 흔들렸다! 움직였어요': 'Blurry! You moved', '주인공 얼굴을 가렸어요': 'You hid the star’s face', '첫 장에서 움직였어요': 'You moved in the first shot',
  '움직이다 들켰어요': 'Caught moving', '{0} 눈에 띄었어요': '{0} spotted you', '어색함 폭발! 포즈가 계속 달라요': 'Too awkward! Wrong pose again',
  '어색함 폭발! 혼자 눈이 달라요': 'Too awkward! Your eyes again', '앞사람에 가려졌어요': 'Hidden behind someone', '뒷줄인데 까치발을 안 했어요': 'Back row, no tiptoe',
  '혼자 땅에 붙어 있었어요': 'You stayed on the ground', '다들 {0}인데 나만 {1}': 'Everyone: {0}. You: {1}',
  '혼자 눈 감고 찍혔어요': 'Your eyes were shut', '혼자 먼저 눈 떴어요': 'You opened your eyes too soon',
  '괜찮아요, 사진은 또 찍으면 돼요': 'It’s okay, there’s always another photo', '사진사도 웃고 있어요': 'Even the photographer is laughing',
  '다음 사진이 기다려요': 'The next photo is waiting', '들킨 것도 추억이에요': 'Getting caught is a memory too',
  '숨은 주인공': 'Secret Star', '다들 저 사람 누구냐고 물어봐요': 'Everyone asks who you are', '엑스트라': 'Extra', '어딘가 늘 찍혀 있는 사람': 'Always somewhere in the shot',
  '행인': 'Passer-by', '지나가다 찍힌 사람': 'Just walked by', '{0}장': '{0} photos',

  // ---- the photographer and the people
  '하나!': 'One!', '둘!': 'Two!', '둘…': 'Two…', '둘—': 'Two—', '셋!': 'Three!', '셋! 던져!': 'Three! Throw!', '셋! 점프!': 'Three! Jump!',
  '셋에 찍을게요~': 'On three~', '잠깐만요!': 'Wait!', '다시 갈게요~': 'Again~', '어디 보자…': 'Let’s see…', '어? 누구세요?!': 'Huh? Who are you?!', '어 누구세요': 'Huh, who are you',
  '브이 하자!': 'V sign!', '하트로 하자!': 'Hearts!', '다 같이 만세!': 'Hooray, all!', '차렷! 단정하게~': 'Stand still, neat~', '앗, 바람이다!': 'Whoa, wind!',
  '더 붙으세요~!': 'Squeeze in~!', '더 붙으세요': 'Squeeze in', '한 장 더!': 'One more!', '잠깐만요, 저도요~!': 'Wait, me too~!', '잠깐만요 저도요': 'Wait, me too',
  '조금 옆에서 찍을게요~': 'Let me step aside~', '조금 옆에서 찍을게요': 'Let me step aside', '가로로 찍을게요~ 넓게 서세요!': 'Wide shot~ spread out!', '가로로 찍을게요': 'Wide shot',
  '눈 감으세요~ 셋에 뜨세요!': 'Close your eyes~ open on three!', '눈 감으세요 셋에 뜨세요': 'Close your eyes, open on three',
  '다들 잘 먹고 있나~?': 'Eating well, everyone~?', '다들 잘 따라오시죠~?': 'Everyone keeping up~?', '시장은 다음 코스예요~': 'The market is next~',
  '쇼핑 시간은 30분이에요~': '30 minutes of shopping~', '대나무는 하루에 1m 자라요~': 'Bamboo grows 1m a day~',
  '부장님': 'The boss', '가이드님': 'The guide', '해설사님': 'The tour guide', '사진사': 'Photographer', '주인공': 'The star',

  // ---- places: name, group, opening line
  '경복궁 앞': 'Gyeongbokgung Palace', '단체 관광': 'Tour group', '자, 찍습니다~ 다들 모여요!': 'Okay, everyone gather~!',
  '졸업식 교문': 'Graduation gate', '졸업생 가족': 'Graduate’s family', '졸업 축하해요~ 모여 볼까요!': 'Congrats, grads~ gather up!',
  '한강 피크닉': 'Han River picnic', '생일 파티': 'Birthday party', '생일 사진 찍을게요~!': 'Birthday photo~!',
  '결혼식 단체 사진': 'Wedding group photo', '하객 일동': 'Wedding guests', '하객분들 세 줄로 서 주세요~': 'Guests, three rows please~',
  '회식 고깃집': 'Team BBQ dinner', '영업2팀': 'Sales Team 2', '승진 축하 한 장 갑니다~': 'One for the promotion~',
  '지하철 인증샷': 'Subway selfie', '동아리 MT 가는 길': 'Club trip on the subway', '자, 지하철 인증샷~!': 'Subway selfie time~!',
  '야구장 전광판': 'Ballpark big screen', '응원석': 'Fan section', '전광판 카메라 갑니다~!': 'Big screen cam~!',
  '가족 사진관': 'Family photo studio', '삼대 가족': 'Three generations', '가족사진 찍겠습니다~': 'Family photo~',
  '남산서울타워': 'N Seoul Tower', '커플 동호회': 'Couples club', '자물쇠 앞에서 한 장~!': 'One by the love locks~!',
  '해운대 해수욕장': 'Haeundae Beach', '대학 동아리': 'College club', '해운대 점프샷 갑니다~': 'Haeundae jump shot~',
  '광화문 광장': 'Gwanghwamun Square', '부산에서 온 관광단': 'Tour group from Busan', '장군님 동상 앞에서 찍어요~': 'In front of the Admiral’s statue~',
  '북촌 한옥마을': 'Bukchon Hanok Village', '한복 대여 친구들': 'Friends in rented hanbok', '한옥 골목에서 한 장~': 'One in the hanok alley~',
  '광안대교 야경': 'Gwangan Bridge at night', '유람선 승객': 'Cruise passengers', '광안대교 불빛 배경으로~': 'With the bridge lights~',
  '경주 첨성대': 'Cheomseongdae, Gyeongju', '수학여행 5반': 'School trip, class 5', '첨성대 앞 세 줄로!': 'Three rows by the tower!',
  '명동 거리': 'Myeongdong street', '쇼핑 관광객': 'Shoppers', '명동 한복판에서 셀카~': 'Selfie in Myeongdong~',
  '전주 한옥마을': 'Jeonju Hanok Village', '한복 입은 친구들': 'Friends in hanbok', '기와지붕 배경으로 점프~': 'Jump by the tiled roofs~',
  '여수 밤바다': 'Yeosu night sea', '바다 여행 친구들': 'Seaside friends', '밤바다 배경으로 찍을게요~': 'With the night sea~',
  '숭례문 (남대문)': 'Sungnyemun (Namdaemun)', '시장 투어단': 'Market tour', '남대문 앞에서 찍어요~': 'In front of Namdaemun~',
  'DDP': 'DDP', '패션쇼 관람객': 'Fashion show crowd', 'DDP 앞에서 점프샷~': 'Jump shot at DDP~',
  '경주 불국사': 'Bulguksa, Gyeongju', '효도 관광': 'Trip with grandparents', '청운교 계단 앞에서~': 'By the stone stairs~',
  '롯데월드타워': 'Lotte World Tower', '회사 야유회': 'Company outing', '타워 꼭대기까지 나오게~': 'Get the whole tower in~',
  '순천만 갈대밭': 'Suncheon Bay reeds', '사진 동호회': 'Photo club', '갈대밭 데크에서 한 장~': 'One on the reed deck~',
  '감천문화마을': 'Gamcheon Culture Village', '수학여행 3반': 'School trip, class 3', '계단에 세 줄로 서 주세요~': 'Three rows on the steps~',
  '흥인지문 (동대문)': 'Heunginjimun (Dongdaemun)', '야간 쇼핑 투어': 'Night shopping tour', '동대문 앞에서 한 장~': 'One at Dongdaemun~',
  '남이섬': 'Nami Island', '드라마 팬클럽': 'Drama fan club', '메타세쿼이아 길에서 점프~': 'Jump on the tree road~',
  '63빌딩': '63 Building', '여의도 직장인': 'Yeouido office workers', '63빌딩 배경으로 찍을게요~': 'With the 63 Building~',
  '안동 하회마을': 'Hahoe Village, Andong', '종친회': 'Family clan', '가족 다 모였어요~ 붙으세요!': 'All the family~ squeeze in!',
  '담양 죽녹원': 'Damyang bamboo forest', '문화해설 투어': 'Guided tour', '대나무 숲에서 한 장~': 'One in the bamboo~',
  '서울숲': 'Seoul Forest', '강아지 산책 모임': 'Dog walking club', '숲에서 한 장 찍어요~': 'One in the forest~',
  '수원화성': 'Suwon Hwaseong Fortress', '역사 동아리': 'History club', '성곽 앞 세 줄로!': 'Three rows by the wall!',
  '청계천': 'Cheonggyecheon Stream', '퇴근길 동기들': 'Coworkers after work', '청계천 징검다리에서~': 'On the stepping stones~',
  '성산일출봉': 'Seongsan Sunrise Peak', '새벽 등산팀': 'Dawn hikers', '해 뜰 때 점프!': 'Jump at sunrise!',
  // signs and scoreboards drawn in the scenes
  '졸업을 축하합니다': 'Congratulations, Grads', '삼겹살': 'Pork belly', '목살': 'Pork neck', '소주': 'Soju', '맥주': 'Beer',
  '2호선': 'Line 2', '홈 3 : 2 원정': 'HOME 3 : 2 AWAY', '7회 말 · 2아웃': 'Bottom 7th · 2 outs',
  '화장품': 'Cosmetics', '환전': 'Exchange', '분식': 'Snacks', '카페': 'Cafe', '옷가게': 'Clothes', '안경': 'Glasses',

  // ---- the stars of each photo and other people
  '생일자': 'Birthday girl', '졸업생': 'Graduate', '신부': 'Bride', '신랑': 'Groom', '하객': 'Guest', '승진한 과장': 'Promoted manager',
  'MT 회장': 'Club president', '생일 맞은 팬': 'Birthday fan', '칠순 할머니': 'Grandma, 70 today', '100일 커플': '100-day couple',
  '동아리 회장': 'Club president', '첫 서울 여행객': 'First trip to Seoul', '프러포즈 주인공': 'Proposal hero', '담임 선생님': 'Homeroom teacher',
  '쇼핑왕': 'Shopping king', '여행 주최자': 'Trip planner', '노래 부른 친구': 'The singing friend', '단골 사장님': 'Regular customer',
  '모델 지망생': 'Model hopeful', '팔순 할아버지': 'Grandpa, 80 today', '팀장님': 'Team leader', '동호회장': 'Club head', '반장': 'Class president',
  '쇼핑 리더': 'Shopping leader', '팬클럽 회장': 'Fan club head', '퇴사하는 대리': 'Coworker leaving', '종손': 'Head of family', '투어 막내': 'Youngest on tour',
  '오늘의 생일자': 'Birthday today', '동아리 부장': 'Club leader', '입사 동기 막내': 'Newest coworker', '첫 등반 성공자': 'First climb done',
  '한복 관광객': 'Hanbok tourist', '관광객': 'Tourist', '학부모': 'Parent', '피크닉 생일자': 'Picnic birthday', '피크닉 친구': 'Picnic friend',
  '야구 팬': 'Baseball fan', '오늘의 유령': 'Today’s ghost',

  // ---- daily to-dos and bonus missions
  '사진 {0}장 찍기': 'Take {0} photos', '존재감 80% 넘는 사진 찍기': 'Get 80% presence', '하트 포즈로 {0}번 성공': 'Make it {0} times with Heart',
  '"잠깐만요!"에 안 낚이고 성공': 'Don’t fall for "Wait!"', '한 번도 안 들키고 여행 끝내기': 'Finish a trip without getting caught',
  '무한 모드에서 {0}장 버티기': 'Last {0} photos in Endless', '오늘의 사진 찍기': 'Take the Photo of the day', '{0}에서 성공하기': 'Make it at {0}',
  '부장님 몰래 회식 사진 성공': 'Sneak past the boss at dinner',
  '맨 끝자리에서 찍히기': 'Stand at the very end', '주인공 바로 옆에 서기': 'Stand right by the star', '맨 앞줄에서 찍히기': 'Be in the front row',
  '존재감 90% 넘기기': 'Get 90% presence', '"하나!" 전에 자리 잡고 안 움직이기': 'Be in place before "One!"',

  // ---- closet
  '성공 사진 {0}장': '{0} good photos', '도장 {0}개': '{0} stamps', '무한 {0}장 버티기': 'Last {0} in Endless', '{0} {1}번 성공': '{0}: make it {1} times',
  '여행 {0}번 끝내기': 'Finish {0} trips', '보너스 미션 {0}개': '{0} bonus missions',
  '줄무늬 비니': 'Striped beanie', '노랑 비니': 'Yellow beanie', '빨간 야구 모자': 'Red cap', '파란 응원 모자': 'Blue fan cap', '꽃핀': 'Flower pin',
  '파티 모자': 'Party hat', '학사모': 'Grad cap', '왕관': 'Crown', '티아라': 'Tiara', '갓': 'Gat', '벙거지': 'Bucket hat', '머리띠': 'Headband',
  '고양이 귀': 'Cat ears', '화관': 'Flower crown', '노란 후드티': 'Yellow hoodie', '분홍 후드티': 'Pink hoodie', '민트 후드티': 'Mint hoodie',
  '검정 후드티': 'Black hoodie', '줄무늬 티': 'Striped tee', '빨간 티': 'Red tee', '하늘 셔츠': 'Sky shirt', '정장': 'Suit', '가디건': 'Cardigan',
  '등산 조끼': 'Hiking vest', '노랑 저고리': 'Yellow jeogori', '분홍 저고리': 'Pink jeogori', '응원 유니폼': 'Fan jersey', '졸업 가운': 'Grad gown',
  '청바지': 'Jeans', '베이지 바지': 'Beige pants', '검정 바지': 'Black pants', '반바지': 'Shorts', '치마': 'Skirt', '긴 치마': 'Long skirt',
  '한복 치마': 'Hanbok skirt', '정장 바지': 'Suit pants', '짧은 머리': 'Short hair', '갈색 짧은 머리': 'Brown short hair', '단발': 'Bob',
  '긴 머리': 'Long hair', '포니테일': 'Ponytail', '올림머리': 'Bun', '뽀글 파마': 'Curly perm', '가르마': 'Side part', '없음': 'None',
  '선글라스': 'Sunglasses', '배낭': 'Backpack', '넥타이': 'Tie', '부케': 'Bouquet', '나비넥타이': 'Bow tie',

  // ---- dress codes
  '드레스 코드 · {0}': 'Dress code · {0}', '드레스 코드 · {0} +{1}': 'Dress code · {0} +{1}', '옷이 어울려요! {0} +{1}': 'Nice outfit! {0} +{1}',
  '보너스 +{0} · 옷이 어울려요 +{1}': 'Bonus +{0} · outfit +{1}',
  '한복': 'Hanbok', '졸업식': 'Graduation', '피크닉': 'Picnic', '하객 정장': 'Wedding guest', '회사원': 'Office', '응원복': 'Fan gear',
  '가족 나들이': 'Family day', '나들이': 'Day out', '교복': 'School uniform', '바닷가': 'Beach', '밤 나들이': 'Night out', '등산복': 'Hiking',
  '밀짚 벙거지': 'Straw hat', '등산 모자': 'Hiking cap', '와이셔츠': 'Dress shirt', '교복 셔츠': 'School shirt', '꽃무늬 셔츠': 'Flower shirt',
  '남색 후드티': 'Navy hoodie', '교복 바지': 'School pants', '등산 바지': 'Hiking pants',

  '오늘의 사진은 내일 또 찍을 수 있어요': 'Come back tomorrow for another Photo of the day', '오늘은 다 찍었어요 · 내일 또 만나요': 'All done today · see you tomorrow',
  '광고 불러오는 중…': 'Loading an ad…',
  '지금은 광고를 불러올 수 없어요': 'Can’t load an ad right now', '광고 개인정보 설정': 'Ad privacy options', '광고 개인정보는 아래에서 바꿀 수 있어요': 'Change your ad privacy choices below', '설정': 'Settings',
  // ---- bragging and rankings
  '자랑하기': 'Brag', '순위': 'Ranks', '오늘 순위': 'Today’s ranks', '너도 몰래 끼어들 수 있어?': 'Can you sneak in too?',
  '오늘의 사진 {0}점': 'Photo of the day: {0} pts', '무한 모드 {0}장 버팀': 'Endless: lasted {0} photos', '여행 총점 {0}점': 'Trip total: {0} pts',
  'One Shot {0}! 너도 끼어들 수 있어?': 'One Shot: {0}! Can you sneak in too?',
  '링크를 눌러 바로 해 보기': 'Tap the link to play', '카드를 저장하고 링크를 복사했어요': 'Card saved and link copied', '카드를 저장했어요': 'Card saved',
  '지금은 공유할 수 없어요': 'Can’t share right now', '구글 플레이 게임즈에 로그인해야 순위를 볼 수 있어요': 'Sign in to Google Play Games to see ranks',
  '지금은 순위를 열 수 없어요': 'Can’t open the ranks right now', '옷': 'Outfit',

  // ---- Google cloud save (app only)
  '잠깐만요, 앨범을 찾고 있어요…': 'One moment, looking for your album…', '구글 계정에 저장된 앨범이 있어요': 'Your Google account has a saved album',
  '앨범 {0}쪽 · 성공 사진 {1}장': 'Album {0} pages · {1} good photos', '{0} 저장': 'Saved {0}', '이 폰: {0}': 'This phone: {0}',
  '불러오기': 'Load it', '이 기기 것으로 계속': 'Keep this phone’s', '처음부터 시작': 'Start fresh',
  '정말 이 기기 것으로 할까요?': 'Keep this phone’s album?', '구글 계정의 앨범이 이 폰 것으로 바뀌어요.': 'The Google account album will be replaced.',
  '{0} → 사라져요': '{0} → will be gone', '네, 이 기기 것으로': 'Yes, keep this phone’s', '돌아가기': 'Back',
  '구글 클라우드 저장': 'Google cloud save', '구글 계정에 앨범을 맡겨 두면': 'Keep your album in your Google account',
  '폰을 바꿔도 그대로 이어서 할 수 있어요': 'and pick it up on any new phone', '로그인': 'Sign in', 'Google Play 게임즈': 'Google Play Games',
  '켜짐 · 마지막 저장 {0}': 'On · last saved {0}', '켜짐 · 아직 저장 전': 'On · not saved yet', '지금 저장': 'Save now',
  '구글 계정에 연결됐어요': 'Connected to your Google account', '구글 계정에 저장했어요': 'Saved to your Google account', '지금은 저장할 수 없어요': 'Can’t save right now',
  '방금': 'just now', '{0}분 전': '{0} min ago', '{0}시간 전': '{0} h ago', '{0}일 전': '{0} days ago',

  // ---- ads (ads.js labels)
  '보상형 광고 · 30초 → 이어하기': 'Rewarded ad · 30s → continue', '보상형 광고 · 30초 → 오늘의 사진 1번 더': 'Rewarded ad · 30s → 1 more Photo of the day',
  '전면 광고 · 여행 끝 1회': 'Full-screen ad · end of trip', '전면 광고 · 무한 모드 끝': 'Full-screen ad · end of Endless',
} };
