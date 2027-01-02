/*
 * 인사이트랩 - 블로그 글 목록 데이터
 * ==================================================================
 * ▷ 새 글을 추가하는 방법
 *   1) /posts/ 폴더에 새 글 HTML 파일을 만듭니다.
 *      (가장 쉬운 방법: posts/_template.html 을 복사해서 내용만 수정)
 *   2) 아래 POSTS 배열의 "맨 위"에 아래 형식으로 한 줄(객체)을 추가합니다.
 *      → 배열 앞쪽에 넣을수록 최신글로 취급되어 상단에 노출됩니다.
 *
 *   {
 *     id: "unique-slug",              // 영문/숫자 고유값 (파일명과 동일 권장)
 *     title: "글 제목",
 *     summary: "홈/목록에 노출될 1~2줄 요약",
 *     category: "food",               // food·info·exercise·diet·disease·life 중 하나
 *     date: "2026-11-21",             // 작성일 (YYYY-MM-DD)
 *     url: "/posts/unique-slug.html", // 실제 글 페이지 경로
 *     image: "/img/unique-slug.jpg",  // 대표 이미지 (없으면 "" 로 두면 됩니다)
 *   }
 *
 *   * 이미지가 없으면 image 를 "" 로 두세요. 색상 썸네일이 자동 생성됩니다.
 * ==================================================================
 */

/* 카테고리 정의 (ready:false 로 바꾸면 "준비중" 표시 + 클릭 시 안내) */
const CATEGORIES = {
  food:     { slug: "food",     name: "건강음식", ready: true },
  info:     { slug: "info",     name: "건강정보", ready: true },
  exercise: { slug: "exercise", name: "건강운동", ready: true },
  diet:     { slug: "diet",     name: "다이어트", ready: true },
  disease:  { slug: "disease",  name: "질환·병",  ready: true },
  life:     { slug: "life",     name: "생활정보", ready: true },
};

/* 상단 네비게이션에 노출할 순서 */
const NAV_ORDER = ["food", "info", "exercise", "diet", "disease", "life"];

/*
 * 실제 발행 글 목록 (최신 글이 위로).
 * 새 글을 추가할 때 이 배열 맨 위에 객체를 추가하세요.
 * (scripts/factory-publish.js 를 쓰면 자동으로 맨 위에 들어갑니다)
 */
const POSTS = [
  {
    id: "kiwi-benefits",
    title: "키위 효능과 그린·골드 차이, 고르는 법·후숙 보관 (비타민C·식이섬유·하루 적정량)",
    summary:
      "그린·골드키위 차이와 영양, 후숙 과일 키위 고르는 법과 실온·냉장 보관, 하루 적정량과 주의점을 과장 없이 정리했습니다.",
    category: "food",
    date: "2027-01-02",
    url: "/posts/kiwi-benefits.html",
    image: "",
  },
  {
    id: "urticaria-hives",
    title: "두드러기 원인과 증상, 급성·만성 차이와 진정시키는 법 (혈관부종·병원 기준)",
    summary:
      "두드러기의 증상과 다양한 원인, 6주 기준 급성·만성 차이, 항히스타민제·회피 등 관리, 호흡곤란 등 응급 신호를 과장 없이 정리했습니다.",
    category: "disease",
    date: "2027-01-02",
    url: "/posts/urticaria-hives.html",
    image: "",
  },
  {
    id: "dish-sponge-hygiene",
    title: "수세미 위생과 교체 주기, 세균 줄이는 관리법 (삶기·전자레인지·건조 주의)",
    summary:
      "늘 젖어 세균이 잘 느는 수세미의 교체 시기와 삶기·전자레인지 소독법, 마른 채 가열 금지 등 주의점, 건조·분리 사용을 과장 없이 정리했습니다.",
    category: "life",
    date: "2027-01-02",
    url: "/posts/dish-sponge-hygiene.html",
    image: "",
  },
  {
    id: "body-fat-percentage",
    title: "체지방률이란? 정상 범위와 낮추는 법, 인바디 측정 주의 (체중과 차이·오차·추세)",
    summary:
      "체지방률의 의미와 체중·BMI 차이, 자료마다 다른 정상 범위, 인바디 오차와 제대로 재는 조건, 낮추는 법을 과장 없이 정리했습니다.",
    category: "diet",
    date: "2027-01-02",
    url: "/posts/body-fat-percentage.html",
    image: "",
  },
  {
    id: "dumbbell-workout-beginner",
    title: "덤벨 운동 초보 가이드, 집에서 기본 동작과 무게 고르기 (아령·자세·부상 주의)",
    summary:
      "덤벨 운동 초보를 위한 무게 고르는 기준과 부위별 차이, 기본 동작, 횟수·빈도, 안전 수칙을 과장 없이 정리했습니다.",
    category: "exercise",
    date: "2027-01-01",
    url: "/posts/dumbbell-workout-beginner.html",
    image: "",
  },
  {
    id: "allergic-rhinitis",
    title: "알레르기 비염 증상과 감기와 차이, 생활 관리 (재채기·맑은 콧물·회피·코세척)",
    summary:
      "알레르기 비염의 원인과 감기와 차이, 3대 증상, 회피·코 세척 등 생활 관리, 치료와 병원에 갈 때를 과장 없이 정리했습니다.",
    category: "disease",
    date: "2027-01-01",
    url: "/posts/allergic-rhinitis.html",
    image: "",
  },
  {
    id: "ear-cleaning-earwax",
    title: "귀 청소, 귀지 꼭 파야 할까 — 면봉 주의와 안전한 관리 (자연 배출·병원)",
    summary:
      "귀지의 보호 역할과 자정 능력, 면봉의 위험, 바깥만 닦는 안전한 관리, 당뇨·고령자 주의와 이비인후과 진료 신호를 과장 없이 정리했습니다.",
    category: "info",
    date: "2027-01-01",
    url: "/posts/ear-cleaning-earwax.html",
    image: "",
  },
  {
    id: "miyeok-seaweed-benefits",
    title: "미역 효능과 불리는 법·보관, 미역국 팁 (요오드·칼슘·갑상선 주의)",
    summary:
      "미역의 영양과 건미역 불리는 법·양 조절, 건미역·생미역 보관, 요오드·갑상선 주의점과 미역국 요령을 과장 없이 정리했습니다.",
    category: "food",
    date: "2027-01-01",
    url: "/posts/miyeok-seaweed-benefits.html",
    image: "",
  },
  {
    id: "cutting-board-hygiene",
    title: "도마 위생 관리법, 세척·소독과 교차오염 막기 (나무·플라스틱·교체 신호)",
    summary:
      "교차오염을 막는 도마 분리 사용과 세척·소독법, 나무·플라스틱 차이, 깊은 칼자국 등 교체 신호를 과장 없이 정리했습니다.",
    category: "life",
    date: "2027-01-01",
    url: "/posts/cutting-board-hygiene.html",
    image: "",
  },
  {
    id: "how-to-weigh-diet",
    title: "체중 재는 법, 매일 재야 할까 언제가 정확할까 (변동·눈바디·주간 평균)",
    summary:
      "체중을 재는 정확한 시간과 하루 변동의 이유, 매일 vs 주 1회 측정과 7일 평균·눈바디 병행 등 숫자에 덜 휘둘리는 법을 과장 없이 정리했습니다.",
    category: "diet",
    date: "2026-12-31",
    url: "/posts/how-to-weigh-diet.html",
    image: "",
  },
  {
    id: "calf-raise-exercise",
    title: "종아리 운동, 뒤꿈치 들기(카프레이즈) 효과와 바른 자세 (혈액순환·오래 서는 사람)",
    summary:
      "종아리 근육을 강화하는 카프레이즈의 효과와 반동 없이 천천히 하는 바른 자세, 횟수보다 가동범위 중심의 강도, 아킬레스·발목 통증 등 주의점을 과장 없이 정리했습니다.",
    category: "exercise",
    date: "2026-12-31",
    url: "/posts/calf-raise-exercise.html",
    image: "",
  },
  {
    id: "canker-sore-causes",
    title: "구내염 원인과 관리법, 자주 생기면 점검할 것 (아프타성·스트레스·영양)",
    summary:
      "아프타성 구내염의 특징과 흔한 원인, 집에서 덜 아프게 넘기는 관리법, 2주 이상·반복 등 병원에 가야 할 경고 신호를 과장 없이 정리했습니다.",
    category: "disease",
    date: "2026-12-31",
    url: "/posts/canker-sore-causes.html",
    image: "",
  },
  {
    id: "toilet-cleaning",
    title: "변기 청소 방법과 누런 물때·냄새 없애는 법 (세정제·식초·락스 주의)",
    summary:
      "변기 청소 기본 순서와 누런 물때 녹이는 법, 냄새 잡기, 락스와 산성 세정제를 섞으면 안 되는 안전 주의를 과장 없이 정리했습니다.",
    category: "life",
    date: "2026-12-31",
    url: "/posts/toilet-cleaning.html",
    image: "",
  },
  {
    id: "supplement-timing",
    title: "영양제 먹는 시간과 같이 먹으면 안 되는 조합 (지용성·철분·칼슘·유산균)",
    summary:
      "지용성·수용성 비타민의 먹는 시간 차이와 철분·칼슘 등 같이 먹으면 아쉬운 조합, 아침·저녁 현실적인 배치 예시를 과장 없이 정리했습니다.",
    category: "info",
    date: "2026-12-31",
    url: "/posts/supplement-timing.html",
    image: "",
  },
  {
    id: "mackerel-benefits",
    title: "고등어 효능과 고르는 법·보관·굽는 법 (오메가3·단백질·자반 나트륨)",
    summary:
      "오메가3·단백질이 풍부한 고등어의 영양과 효능, 연어와의 차이, 신선한 것 고르는 법과 보관 기간, 비린내 덜한 굽기와 자반 나트륨 주의를 과장 없이 정리했습니다.",
    category: "food",
    date: "2026-12-30",
    url: "/posts/mackerel-benefits.html",
    image: "",
  },
  {
    id: "skipping-breakfast-weight-gain",
    title: "아침 안 먹으면 살쪄요? 결식과 다이어트, 연구로 본 진실 (대사·폭식·총칼로리)",
    summary:
      "아침을 거르면 살찐다는 말의 근거가 되는 관찰 연구와 그 한계, 보상 폭식·생활습관의 영향, 다이어트 때 아침을 먹을지 판단하는 기준을 과장 없이 정리했습니다.",
    category: "diet",
    date: "2026-12-30",
    url: "/posts/skipping-breakfast-weight-gain.html",
    image: "",
  },
  {
    id: "morning-stretch-routine",
    title: "아침 스트레칭 루틴, 기상 후 5분 전신 동작 (뻣뻣함·반동 주의)",
    summary:
      "기상 직후 굳은 몸을 무리 없이 푸는 아침 스트레칭 5가지 순서와 유지 시간·호흡, 반동 금지 같은 주의점을 과장 없이 정리했습니다.",
    category: "exercise",
    date: "2026-12-30",
    url: "/posts/morning-stretch-routine.html",
    image: "",
  },
  {
    id: "vitamin-b-guide",
    title: "비타민B 효능과 B군 종류·결핍 증상, 고르는 법 (소변색·과다 주의)",
    summary:
      "비타민B(B군) 8가지 종류와 효능, 결핍 증상과 채식·임신 등 챙겨야 할 사람, 고르는 법·복용 시간과 B6 과다 주의·소변 노랑 현상을 과장 없이 정리했습니다.",
    category: "info",
    date: "2026-12-30",
    url: "/posts/vitamin-b-guide.html",
    image: "",
  },
  {
    id: "pear-benefits",
    title: "배 효능과 먹을 때 주의, 기침·변비 민간요법은? (수분·식이섬유·보관)",
    summary:
      "배 효능과 영양(수분·식이섬유·칼륨), 기침·변비에 좋다는 말의 근거 수준, 냉장 보관법과 당뇨 시 먹는 양·껍질째 먹기 등 실용 정보를 과장 없이 정리했습니다.",
    category: "food",
    date: "2026-12-30",
    url: "/posts/pear-benefits.html",
    image: "",
  },
  {
    id: "hyperthyroidism-symptoms",
    title: "갑상선기능항진증 증상과 원인, 저하증과 차이 (체중 감소·두근거림·그레이브스병)",
    summary:
      "갑상선기능항진증 증상(체중 감소·두근거림·더위 민감 등)과 원인(그레이브스병), 갑상선저하증과의 차이, 혈액검사 진단과 치료·응급 신호를 과장 없이 정리했습니다.",
    category: "disease",
    date: "2026-12-29",
    url: "/posts/hyperthyroidism-symptoms.html",
    image: "",
  },
  {
    id: "eating-speed-diet",
    title: "식사 속도와 다이어트, 천천히 먹으면 덜 먹을까 (포만감·과식·씹기)",
    summary:
      "식사 속도가 과식·체중과 관련되는 이유, 천천히 먹으면 덜 먹는지에 대한 엇갈리는 근거, 20번 씹기·수저 내려놓기 등 천천히 먹는 현실적 방법과 한계를 과장 없이 정리했습니다.",
    category: "diet",
    date: "2026-12-29",
    url: "/posts/eating-speed-diet.html",
    image: "",
  },
  {
    id: "cardio-strength-order",
    title: "유산소·근력 운동 순서, 뭐 먼저 할까 (목표별·같은 날·근손실)",
    summary:
      "유산소와 근력 운동 순서를 목표별(다이어트·근비대·지구력)로 정리하고, 근거가 엇갈리는 점과 같은 날 할 때 현실적인 팁을 과장 없이 소개합니다.",
    category: "exercise",
    date: "2026-12-29",
    url: "/posts/cardio-strength-order.html",
    image: "",
  },
  {
    id: "red-ginseng-benefits",
    title: "홍삼 효능과 식약처 인정 기능성, 먹을 때 주의 (면역·피로·혈행·복용법)",
    summary:
      "홍삼 효능과 식약처가 인정한 기능성(면역력·피로·혈행·기억력·항산화 등), 근거 수준과 제품 고르는 법, 혈압약·항응고제·위장질환 등 먹을 때 주의할 점을 과장 없이 정리했습니다.",
    category: "info",
    date: "2026-12-29",
    url: "/posts/red-ginseng-benefits.html",
    image: "",
  },
  {
    id: "rice-bugs-storage",
    title: "쌀벌레 생기는 이유와 없애는 법, 쌀 보관법 (냉장·밀폐·마늘)",
    summary:
      "쌀벌레가 생기는 이유(섞인 알·온도습도)와 냉동·선별로 없애는 법, 먹어도 되는지, 밀폐·냉장 등 쌀 보관법과 마늘 예방의 한계를 과장 없이 정리했습니다.",
    category: "life",
    date: "2026-12-29",
    url: "/posts/rice-bugs-storage.html",
    image: "",
  },
  {
    id: "oyster-benefits",
    title: "굴 효능과 먹을 때 주의, 생굴 안전하게 (아연·타우린·노로바이러스)",
    summary:
      "굴 효능과 영양(아연·타우린·철분)의 근거 수준, 생굴 노로바이러스 위험과 익혀 먹는 안전 수칙, 제철·고르기·아연 상한 등 먹는 양을 과장 없이 정리했습니다.",
    category: "food",
    date: "2026-12-28",
    url: "/posts/oyster-benefits.html",
    image: "",
  },
  {
    id: "sleep-apnea-symptoms",
    title: "수면무호흡증 증상과 코골이 차이, 자가 점검·진단 (주간졸림·수면다원검사·양압기)",
    summary:
      "수면무호흡증 증상과 단순 코골이의 차이, 자가 점검 신호와 위험군, 수면다원검사 진단과 양압기·체중·자세 등 관리법을 과장 없이 정리했습니다.",
    category: "disease",
    date: "2026-12-28",
    url: "/posts/sleep-apnea-symptoms.html",
    image: "",
  },
  {
    id: "diet-muscle-loss-prevention",
    title: "다이어트 근손실 막는 법, 지방만 빼려면 (단백질·근력운동·감량 속도)",
    summary:
      "다이어트하면 왜 근육까지 빠지는지, 근손실을 줄이는 세 가지(감량 속도·단백질·근력운동)와 근손실 신호·주의할 점을 과장 없이 정리했습니다.",
    category: "diet",
    date: "2026-12-28",
    url: "/posts/diet-muscle-loss-prevention.html",
    image: "",
  },
  {
    id: "jump-rope-guide",
    title: "줄넘기 효과와 초보 시작법, 무릎 부담 줄이기 (칼로리·단계·신발)",
    summary:
      "줄넘기 효과(전신 유산소·짧고 효율적)와 칼로리, 무릎이 받는 충격과 바닥·신발·자세 주의, 줄 길이·낮은 점프·짧게 나눠 하는 초보 시작법을 과장 없이 정리했습니다.",
    category: "exercise",
    date: "2026-12-28",
    url: "/posts/jump-rope-guide.html",
    image: "",
  },
  {
    id: "lutein-benefits",
    title: "루테인 효능과 식약처 인정 범위, 고를 때 주의 (황반색소·흡연자·근거)",
    summary:
      "루테인 효능과 식약처가 인정한 기능성(황반색소밀도 유지), 황반변성 효과의 근거 논쟁, 하루 섭취량과 흡연자·과다 복용 주의, 고를 때 확인할 점을 과장 없이 정리했습니다.",
    category: "info",
    date: "2026-12-28",
    url: "/posts/lutein-benefits.html",
    image: "",
  },
  {
    id: "gum-disease",
    title: "잇몸병 증상과 치은염 차이, 생활 관리 (잇몸 출혈·치석·스케일링)",
    summary:
      "잇몸병 증상과 치은염·치주염의 차이, 치태·치석이 원인이 되는 과정, 올바른 칫솔질과 스케일링 주기·병원에 가야 할 때를 과장 없이 정리했습니다.",
    category: "disease",
    date: "2026-12-27",
    url: "/posts/gum-disease.html",
    image: "",
  },
  {
    id: "frozen-pipe-prevention",
    title: "수도 동파 예방법과 얼었을 때 녹이는 법 (계량기·배관·보일러)",
    summary:
      "수도 동파가 잘 생기는 곳(계량기·노출 배관)과 보온·물 흐르게 두기·보일러 외출 기능 등 예방법, 얼었을 때 따뜻한 물수건으로 안전하게 녹이는 법과 신고 요령을 정리했습니다.",
    category: "life",
    date: "2026-12-27",
    url: "/posts/frozen-pipe-prevention.html",
    image: "",
  },
  {
    id: "persimmon-benefits",
    title: "감 효능과 먹을 때 주의, 단감·홍시·곶감 차이 (비타민C·탄닌·보관)",
    summary:
      "감 효능(비타민C·베타카로틴)과 근거 수준, 단감·홍시·곶감 차이와 보관법, 과식 시 위석·변비·철분·당 등 먹을 때 주의할 점과 하루 적정량을 과장 없이 정리했습니다.",
    category: "food",
    date: "2026-12-27",
    url: "/posts/persimmon-benefits.html",
    image: "",
  },
  {
    id: "sweet-potato-diet",
    title: "고구마 다이어트, 밥 대신 괜찮을까 (찐·군고구마 차이·먹는 법)",
    summary:
      "고구마 다이어트의 장점(식이섬유·포만감)과 칼로리 주의, 찐·군고구마와 밤·호박고구마 차이, 밥을 전부 대체하지 않고 단백질과 함께 먹는 법을 과장 없이 정리했습니다.",
    category: "diet",
    date: "2026-12-27",
    url: "/posts/sweet-potato-diet.html",
    image: "",
  },
  {
    id: "sit-up-guide",
    title: "윗몸일으키기 효과와 바른 자세, 허리 안 아프게 (하프 크런치·뱃살 오해)",
    summary:
      "윗몸일으키기 효과와 뱃살 감량 오해(스팟 감량), 허리에 부담이 가는 이유와 하프 크런치 대안, 반동 없이 바르게 하는 자세와 횟수를 과장 없이 정리했습니다.",
    category: "exercise",
    date: "2026-12-27",
    url: "/posts/sit-up-guide.html",
    image: "",
  },
  {
    id: "zinc-benefits",
    title: "아연 효능과 결핍 증상, 하루 권장량·과다 주의 (면역·미각·구리)",
    summary:
      "아연 효능(면역·상처·감기 기간)과 결핍 증상·부족하기 쉬운 사람, 하루 권장량과 과다 주의(구리 흡수 방해), 음식으로 채우는 법을 과장 없이 정리했습니다.",
    category: "info",
    date: "2026-12-26",
    url: "/posts/zinc-benefits.html",
    image: "",
  },
  {
    id: "sweater-pilling-care",
    title: "니트 보풀 제거와 관리법, 덜 생기게 세탁·보관까지 (보풀제거기·울코스)",
    summary:
      "니트 보풀이 생기는 이유(마찰)와 전동 보풀제거기 등 안전하게 제거하는 법, 뒤집어 울 코스로 빨고 평평하게 말려 접어 두는 세탁·보관법을 정리했습니다.",
    category: "life",
    date: "2026-12-26",
    url: "/posts/sweater-pilling-care.html",
    image: "",
  },
  {
    id: "blueberry-benefits",
    title: "블루베리 효능과 눈 건강 근거, 하루 적정량·보관법 (안토시아닌·냉동)",
    summary:
      "블루베리 효능(안토시아닌·항산화)과 눈 건강 주장의 근거 수준, 하루 적정량과 당류 주의, 냉동과 생과의 차이·씻지 않고 냉동하는 보관법을 정리했습니다.",
    category: "food",
    date: "2026-12-26",
    url: "/posts/blueberry-benefits.html",
    image: "",
  },
  {
    id: "chicken-breast-diet",
    title: "닭가슴살 다이어트, 질리지 않고 균형 있게 (단백질량·나트륨·대안)",
    summary:
      "닭가슴살 다이어트의 장점(고단백·포만감)과 하루 단백질 기준, 닭가슴살만 먹을 때의 문제와 질리지 않게 균형 있게 먹는 법·가공 제품 나트륨 주의를 정리했습니다.",
    category: "diet",
    date: "2026-12-26",
    url: "/posts/chicken-breast-diet.html",
    image: "",
  },
  {
    id: "running-for-beginners",
    title: "달리기 초보 시작법, 걷뛰기부터 다치지 않게 (속도·호흡·10% 규칙)",
    summary:
      "달리기 초보가 다치지 않고 시작하는 법 — 걷뛰기 루틴과 주 3회, 대화 가능한 속도와 호흡, 준비운동·신발·10% 규칙 등 부상 예방을 정리했습니다.",
    category: "exercise",
    date: "2026-12-26",
    url: "/posts/running-for-beginners.html",
    image: "",
  },
  {
    id: "collagen-benefits",
    title: "콜라겐 효능과 근거, 먹는 콜라겐 진짜 효과 있을까 (저분자·식약처 인정 범위)",
    summary:
      "콜라겐 효능과 식약처가 인정한 기능성 범위(피부 보습·자외선 손상 완화), 저분자 콜라겐의 근거 수준과 고르는 법, 과장 광고 걸러 보는 법을 정리했습니다.",
    category: "info",
    date: "2026-12-25",
    url: "/posts/collagen-benefits.html",
    image: "",
  },
  {
    id: "athletes-foot",
    title: "무좀 증상과 종류, 재발 막는 관리법 (지간형·물집·발톱 무좀)",
    summary:
      "무좀 증상과 세 가지 종류(지간형·소수포형·각화형), 전염 경로와 습진과의 구별, 항진균제 사용·발 말리기 등 재발을 줄이는 관리법을 정리했습니다.",
    category: "disease",
    date: "2026-12-25",
    url: "/posts/athletes-foot.html",
    image: "",
  },
  {
    id: "sneaker-washing",
    title: "운동화 세탁 방법, 소재별로 빠는 법 (메시·캔버스·가죽·건조)",
    summary:
      "운동화 세탁 방법을 소재별로 정리 — 메시·캔버스 손세탁, 가죽·스웨이드는 닦아 관리, 세탁기 운동화 코스·세탁망, 그늘 건조와 황변 예방까지.",
    category: "life",
    date: "2026-12-25",
    url: "/posts/sneaker-washing.html",
    image: "",
  },
  {
    id: "oatmeal-diet",
    title: "오트밀 다이어트, 정말 살 빠질까 (베타글루칸·종류·먹는 법)",
    summary:
      "오트밀 다이어트의 원리(베타글루칸 포만감)와 오해, 스틸컷·롤드 오트 등 종류 고르기와 단백질 더해 먹는 법, 과장 걸러 보는 법을 정리했습니다.",
    category: "diet",
    date: "2026-12-25",
    url: "/posts/oatmeal-diet.html",
    image: "",
  },
  {
    id: "hamstring-stretch",
    title: "햄스트링 스트레칭, 뒤허벅지 뻣뻣함 푸는 동작과 요령 (오래 앉는 사람)",
    summary:
      "햄스트링 스트레칭이 필요한 이유와 집에서 하는 기본 동작(앉아서·서서), 반동 금지·호흡 등 다치지 않게 하는 요령을 과장 없이 정리했습니다.",
    category: "exercise",
    date: "2026-12-25",
    url: "/posts/hamstring-stretch.html",
    image: "",
  },
  {
    id: "milk-thistle-benefits",
    title: "밀크씨슬 효능과 실리마린, 간 건강에 정말? (권장량·근거·주의)",
    summary:
      "밀크씨슬 효능과 실리마린의 근거 수준, 식약처 하루 130mg 기준과 흡수율, 약물 상호작용·고용량 주의점을 건강기능식품 관점에서 과장 없이 정리했습니다.",
    category: "info",
    date: "2026-12-25",
    url: "/posts/milk-thistle-benefits.html",
    image: "",
  },
  {
    id: "conjunctivitis-symptoms",
    title: "결막염 증상과 종류, 바이러스성·세균성·알레르기성 구별 (전염·예방)",
    summary:
      "결막염 증상과 종류(바이러스성·세균성·알레르기성) 구별, 전염성과 자연 경과, 손 위생·눈 비비지 않기 등 집에서의 관리와 예방법을 정리했습니다.",
    category: "disease",
    date: "2026-12-25",
    url: "/posts/conjunctivitis-symptoms.html",
    image: "",
  },
  {
    id: "kitchen-grease-cleaning",
    title: "주방 기름때 제거, 가스레인지·후드 불려서 닦기 (베이킹소다·과탄산소다·안전)",
    summary:
      "가스레인지·주방 후드 기름때 제거 방법 — 베이킹소다·과탄산소다로 불려 녹이기, 상판·화구 닦기, 세제 혼합 금지 등 안전 수칙을 정리했습니다.",
    category: "life",
    date: "2026-12-25",
    url: "/posts/kitchen-grease-cleaning.html",
    image: "",
  },
  {
    id: "bean-sprouts-storage",
    title: "콩나물 효능과 보관법, 오래 신선하게 (비타민C·숙취 오해·상한 구별)",
    summary:
      "콩나물의 영양(발아 비타민C)과 숙취 오해, 물에 담가/물기 닦아 냉장하는 보관법과 기간, 상한 콩나물 구별·가열 시 비타민C 손실까지 정리했습니다.",
    category: "food",
    date: "2026-12-24",
    url: "/posts/bean-sprouts-storage.html",
    image: "",
  },
  {
    id: "brown-rice-diet",
    title: "현미밥 다이어트, 흰쌀밥과 뭔가 다를까 (식이섬유·혈당·주의점)",
    summary:
      "현미밥 다이어트가 흰쌀밥과 다른 점(식이섬유·혈당지수)과 과장 걸러 보는 법, 섞어 짓기·불리기 등 먹는 법과 소화·신장 주의점을 정리했습니다.",
    category: "diet",
    date: "2026-12-24",
    url: "/posts/brown-rice-diet.html",
    image: "",
  },
  {
    id: "kegel-exercise",
    title: "케겔 운동 효과와 바른 방법, 흔한 실수 (골반저근·요실금)",
    summary:
      "케겔 운동(골반저근)의 효과와 근거 수준, 바르게 하는 법과 횟수·기간, 엉뚱한 근육·배뇨 중 반복 같은 흔한 실수와 주의점을 과장 없이 정리했습니다.",
    category: "exercise",
    date: "2026-12-24",
    url: "/posts/kegel-exercise.html",
    image: "",
  },
  {
    id: "magnesium-guide",
    title: "마그네슘 효능과 결핍 증상, 고르는 법 (종류·권장량·과다 주의)",
    summary:
      "마그네슘의 몸속 역할과 결핍 증상, 하루 권장량, 글리시네이트·산화 등 보충제 종류별 특징과 과다·주의점을 근거 수준까지 과장 없이 정리했습니다.",
    category: "info",
    date: "2026-12-24",
    url: "/posts/magnesium-guide.html",
    image: "",
  },
  {
    id: "low-blood-pressure",
    title: "저혈압 증상과 기준 수치, 기립성 저혈압 관리 (고혈압과 차이)",
    summary:
      "저혈압의 기준 수치와 증상·위험, 고혈압과의 차이, 일어설 때 어지러운 기립성 저혈압의 원인과 생활 관리를 자료에 근거해 과장 없이 정리했습니다.",
    category: "disease",
    date: "2026-12-24",
    url: "/posts/low-blood-pressure.html",
    image: "",
  },
  {
    id: "food-waste-odor",
    title: "음식물 쓰레기 냄새 없애는 법 (물기·밀폐·베이킹소다·초파리)",
    summary:
      "음식물 쓰레기 냄새 없애는 법 — 수분 제거·밀폐가 먼저, 베이킹소다·식초 탈취와 통·배수구 세척, 냉동 보관·초파리 주의점을 과장 없이 정리했습니다.",
    category: "life",
    date: "2026-12-24",
    url: "/posts/food-waste-odor.html",
    image: "",
  },
  {
    id: "mushroom-storage",
    title: "버섯 보관법, 씻지 말고 종이봉투에 (냉장·냉동·상한 버섯 구별)",
    summary:
      "버섯 보관법 — 씻지 않고 마른 채 종이봉투에 냉장하는 기본, 비닐 밀봉을 피하는 이유, 보관 기간과 냉동·상한 버섯 구별법을 과장 없이 정리했습니다.",
    category: "food",
    date: "2026-12-24",
    url: "/posts/mushroom-storage.html",
    image: "",
  },
  {
    id: "meal-order-diet",
    title: "거꾸로 식사법, 먹는 순서만 바꿔도 될까 (채소·단백질·탄수)",
    summary:
      "거꾸로 식사법(채소→단백질→탄수화물)이 식후 혈당·포만감에 주는 영향과 체중 감량 근거의 한계, 현실적인 실천법을 과장 없이 정리했습니다.",
    category: "diet",
    date: "2026-12-24",
    url: "/posts/meal-order-diet.html",
    image: "",
  },
  {
    id: "hiit-interval-training-beginner",
    title: "인터벌 트레이닝(HIIT) 초보 가이드, 짧고 강하게 (20초·주1~2회·주의)",
    summary:
      "초보자를 위한 인터벌 트레이닝(HIIT) 시작법 — 20초 운동·10초 휴식 같은 짧은 구간, 주 1~2회, 맨몸 동작, 강도 감각과 시작 전 주의사항을 과장 없이 정리했습니다.",
    category: "exercise",
    date: "2026-12-24",
    url: "/posts/hiit-interval-training-beginner.html",
    image: "",
  },
  {
    id: "vitamin-c-guide",
    title: "비타민C 효능과 하루 권장량, 고용량의 진실 (과다·약 상호작용)",
    summary:
      "비타민C의 효능(근거 수준)과 하루 권장량·상한선, 고용량·메가도스 논란, 과다 복용 부작용과 약 상호작용, 식품·보충제 선택을 과장 없이 정리했습니다.",
    category: "info",
    date: "2026-12-24",
    url: "/posts/vitamin-c-guide.html",
    image: "",
  },
  {
    id: "gallstones",
    title: "담석 증상과 원인, 수술 기준 (쓸개돌·무증상·담낭절제)",
    summary:
      "담석(쓸개돌)의 증상과 종류·원인, 무증상일 때의 경과 관찰과 수술을 고려하는 기준, 급격한 다이어트 등 위험요인을 자료에 근거해 정리했습니다.",
    category: "disease",
    date: "2026-12-23",
    url: "/posts/gallstones.html",
    image: "",
  },
  {
    id: "padding-jacket-washing-storage",
    title: "패딩 세탁법과 보관법, 집에서 빨고 솜 살리기 (중성세제·탈수·압축 주의)",
    summary:
      "패딩을 집에서 세탁하는 법(라벨·중성세제·짧은 탈수)과 저온 통풍 건조·솜 복원, 압축팩을 피하는 보관법을 자료 차이까지 과장 없이 정리했습니다.",
    category: "life",
    date: "2026-12-23",
    url: "/posts/padding-jacket-washing-storage.html",
    image: "",
  },
  {
    id: "tomato-storage",
    title: "토마토 보관법, 실온과 냉장 언제 쓸까 (익은 정도·꼭지·후숙)",
    summary:
      "토마토 보관법을 익은 정도와 계절로 나눠 정리했습니다 — 덜 익으면 실온 후숙, 완숙·여름은 냉장, 꼭지 손질과 보관 기간 수치의 자료 차이까지.",
    category: "food",
    date: "2026-12-23",
    url: "/posts/tomato-storage.html",
    image: "",
  },
  {
    id: "konjac-diet",
    title: "곤약 다이어트, 밥 대신 먹어도 될까 (칼로리·글루코만난·주의점)",
    summary:
      "곤약이 다이어트 식품으로 꼽히는 이유(낮은 칼로리·글루코만난 포만감)와 올바른 먹는 법, 과다 섭취·곤약만 먹기의 위험을 과장 없이 정리했습니다.",
    category: "diet",
    date: "2026-12-23",
    url: "/posts/konjac-diet.html",
    image: "",
  },
  {
    id: "cooldown-stretching",
    title: "정리운동(쿨다운) 왜 해야 할까, 제대로 하는 법 (심박·어지럼 관리)",
    summary:
      "운동 후 정리운동(쿨다운)이 실제로 하는 일(심박·혈압 안정)과 5~10분 방법, 근육통·부상 예방에 대한 엇갈리는 근거를 과장 없이 정리했습니다.",
    category: "exercise",
    date: "2026-12-23",
    url: "/posts/cooldown-stretching.html",
    image: "",
  },
  {
    id: "omega3-guide",
    title: "오메가3 효능과 고르는 법, EPA·DHA 함량 확인하기 (섭취량·주의)",
    summary:
      "오메가3(EPA·DHA)의 효능을 근거 수준에 맞춰 정리하고, 실제 함량·원료 확인법과 섭취량·산패·출혈 등 주의점을 담았습니다.",
    category: "info",
    date: "2026-12-21",
    url: "/posts/omega3-guide.html",
    image: "",
  },
  {
    id: "sinusitis",
    title: "축농증(부비동염) 증상과 감기와 차이, 생활 관리 (코막힘·누런 콧물)",
    summary:
      "축농증(부비동염)의 증상과 감기·비염과의 차이, 원인과 진료가 필요한 신호, 코 세척 등 생활 관리를 과장 없이 정리했습니다.",
    category: "disease",
    date: "2026-12-21",
    url: "/posts/sinusitis.html",
    image: "",
  },
  {
    id: "window-cleaning",
    title: "유리창 자국 없이 닦는 법, 대청소 요령 (극세사·스퀴지·시간대)",
    summary:
      "유리창을 자국 없이 닦는 법 — 먼지 털기·세제 소량·스퀴지·극세사 순서와 신문지 대신 극세사, 시간대와 식초 활용까지 정리했습니다.",
    category: "life",
    date: "2026-12-21",
    url: "/posts/window-cleaning.html",
    image: "",
  },
  {
    id: "ginger-benefits-storage",
    title: "생강 효능과 보관법, 생강차 제대로 즐기기 (진저롤·주의점)",
    summary:
      "생강의 효능을 근거 수준에 맞춰 정리하고(메스꺼움·엇갈리는 영역), 냉장 물 보관 등 보관법과 출혈 위험 등 섭취 주의점을 담았습니다.",
    category: "food",
    date: "2026-12-21",
    url: "/posts/ginger-benefits-storage.html",
    image: "",
  },
  {
    id: "ankle-strengthening",
    title: "발목 강화 운동과 균형 훈련, 접질림 예방법 (밴드·한 발 서기)",
    summary:
      "발목 강화 운동과 균형 훈련으로 접질림을 예방하는 법 — 단계별 동작과 밴드·한 발 서기, 보호대·운동 재개 주의점을 정리했습니다.",
    category: "exercise",
    date: "2026-12-21",
    url: "/posts/ankle-strengthening.html",
    image: "",
  },
  {
    id: "low-gi-foods",
    title: "저GI 음식이란? 혈당지수 낮은 음식과 다이어트 활용 (GI·GL)",
    summary:
      "저GI(혈당지수 낮은) 음식의 개념과 GL(혈당부하)의 보완, GI만 믿으면 안 되는 이유와 다이어트에 똑똑하게 쓰는 법을 정리했습니다.",
    category: "diet",
    date: "2026-12-21",
    url: "/posts/low-gi-foods.html",
    image: "",
  },
  {
    id: "probiotics-guide",
    title: "유산균 고르는 법, 보장균수·균주 확인하기 (프로바이오틱스)",
    summary:
      "유산균(프로바이오틱스)을 고르는 법 — 보장균수(CFU)와 균주 구성, 인증 확인과 보관·복용 요령, 건강기능식품으로서의 한계를 정리했습니다.",
    category: "info",
    date: "2026-12-21",
    url: "/posts/probiotics-guide.html",
    image: "",
  },
  {
    id: "urinary-stones",
    title: "요로결석 증상과 예방법, 재발 막는 수분 관리 (옆구리 통증·혈뇨)",
    summary:
      "요로결석의 증상과 수분 부족 등 원인, 물·식습관으로 예방하는 법과 재발 관리, 치료 방향까지 과장 없이 정리했습니다.",
    category: "disease",
    date: "2026-12-20",
    url: "/posts/urinary-stones.html",
    image: "",
  },
  {
    id: "nonstick-pan-care",
    title: "프라이팬 코팅 오래 쓰는 법과 교체 시기 (불 세기·도구·세척)",
    summary:
      "코팅 프라이팬을 오래 쓰는 법 — 불 세기·도구·세척 습관과 산성 음식 주의, 새 팬 길들이기와 식약처 교체 기준까지 정리했습니다.",
    category: "life",
    date: "2026-12-20",
    url: "/posts/nonstick-pan-care.html",
    image: "",
  },
  {
    id: "garlic-benefits-storage",
    title: "마늘 효능과 보관법, 생마늘·다진 마늘 오래 쓰기 (알리신·싹·곰팡이)",
    summary:
      "마늘의 효능(알리신)과 생·익힌 마늘 차이, 통마늘·깐마늘·다진 마늘 보관법, 싹·변색·곰팡이 판단까지 과장 없이 정리했습니다.",
    category: "food",
    date: "2026-12-20",
    url: "/posts/garlic-benefits-storage.html",
    image: "",
  },
  {
    id: "exercise-frequency",
    title: "운동 빈도, 주 몇 번 얼마나 해야 할까 (WHO 유산소·근력 기준)",
    summary:
      "운동 빈도의 기준을 WHO 권장량(유산소 주 150~300분·근력 2회)으로 정리하고, 나눠 하기·휴식일·초보 시작법까지 담았습니다.",
    category: "exercise",
    date: "2026-12-20",
    url: "/posts/exercise-frequency.html",
    image: "",
  },
  {
    id: "diet-snacks",
    title: "다이어트 간식 추천과 고르는 법 (포만감·저칼로리·양 조절)",
    summary:
      "다이어트 간식을 포만감·저칼로리 기준으로 고르는 법과 주의할 간식, 양 조절 요령까지 과장 없이 정리했습니다.",
    category: "diet",
    date: "2026-12-20",
    url: "/posts/diet-snacks.html",
    image: "",
  },
  {
    id: "vitamin-d-deficiency",
    title: "비타민D 결핍, 겨울에 특히 조심 (증상·햇빛·음식·보충제)",
    summary:
      "비타민D 결핍이 겨울에 잘 생기는 이유와 비특이적 증상, 햇빛·음식·보충제로 채우는 법과 과잉 주의까지 과장 없이 정리했습니다.",
    category: "info",
    date: "2026-12-20",
    url: "/posts/vitamin-d-deficiency.html",
    image: "",
  },
  {
    id: "osteoporosis",
    title: "골다공증 원인과 골밀도 검사, 예방·관리법 (T점수·칼슘·낙상)",
    summary:
      "골다공증의 개념과 골밀도 T점수 기준, 폐경 등 위험인자, 칼슘·비타민D·운동과 겨울 낙상 예방까지 과장 없이 정리했습니다.",
    category: "disease",
    date: "2026-12-20",
    url: "/posts/osteoporosis.html",
    image: "",
  },
  {
    id: "car-windshield-frost",
    title: "자동차 성에 제거하는 법, 겨울 앞유리 빨리 녹이기 (히터·스크레이퍼)",
    summary:
      "자동차 앞유리 성에를 안전하게 제거하는 법 — 뜨거운 물 금지, 디프로스트·겨울용 워셔액·전용 스크레이퍼 활용과 커버 등 예방법을 정리했습니다.",
    category: "life",
    date: "2026-12-20",
    url: "/posts/car-windshield-frost.html",
    image: "",
  },
  {
    id: "avocado-ripening-storage",
    title: "아보카도 후숙과 고르는 법, 갈변 막는 보관까지 (사과·레몬즙)",
    summary:
      "아보카도를 고르고 후숙하고 보관하는 법 — 손으로 익음 확인, 상온 후숙과 사과·바나나 활용, 자른 뒤 갈변 막는 요령까지 정리했습니다.",
    category: "food",
    date: "2026-12-20",
    url: "/posts/avocado-ripening-storage.html",
    image: "",
  },
  {
    id: "knee-strengthening",
    title: "무릎 강화 운동, 통증 줄이는 저충격 동작 (대퇴사두근·벽 스쿼트)",
    summary:
      "무릎에 부담을 덜 주며 다리 힘을 기르는 무릎 강화 운동 — 대퇴사두근·둔근의 역할과 저충격 동작, 안전하게 하는 요령을 정리했습니다.",
    category: "exercise",
    date: "2026-12-19",
    url: "/posts/knee-strengthening.html",
    image: "",
  },
  {
    id: "diet-meal-plan",
    title: "다이어트 식단 짜는 법, 접시 하나로 끼니 구성하기 (단백질·채소·탄수)",
    summary:
      "복잡한 계산 없이 접시 하나로 다이어트 식단을 짜는 법 — 채소 절반·단백질·복합탄수 비율과 포만감 요령, 지속 가능한 식단의 조건을 정리했습니다.",
    category: "diet",
    date: "2026-12-19",
    url: "/posts/diet-meal-plan.html",
    image: "",
  },
  {
    id: "optimal-sleep-hours",
    title: "적정 수면 시간, 하루 몇 시간 자야 할까 (연령별·수면의 질)",
    summary:
      "적정 수면 시간을 연령별로 정리하고, 수면 부족·과다의 영향과 시간만큼 중요한 수면의 질을 높이는 방법까지 과장 없이 담았습니다.",
    category: "info",
    date: "2026-12-19",
    url: "/posts/optimal-sleep-hours.html",
    image: "",
  },
  {
    id: "prediabetes",
    title: "당뇨 전단계(공복혈당장애) 기준과 관리 (혈당 수치·생활습관)",
    summary:
      "당뇨 전단계(공복혈당장애·내당능장애)의 진단 기준 수치와 증상이 없는 특징, 체중·운동·식사 등 생활습관 관리를 과장 없이 정리했습니다.",
    category: "disease",
    date: "2026-12-19",
    url: "/posts/prediabetes.html",
    image: "",
  },
  {
    id: "clothing-stain-removal",
    title: "옷 얼룩 제거 방법, 종류별로 빼는 법 (커피·기름·김치·볼펜·핏)",
    summary:
      "옷 얼룩을 종류별로 빼는 법 — 커피·기름·김치국물·볼펜·핏자국 대처와 찬물·온수를 구분하는 이유, 주의할 점까지 과장 없이 정리했습니다.",
    category: "life",
    date: "2026-12-19",
    url: "/posts/clothing-stain-removal.html",
    image: "",
  },
  {
    id: "cabbage-benefits-storage",
    title: "양배추 효능과 보관법, 영양 살리는 손질·조리 (비타민·식이섬유)",
    summary:
      "양배추의 영양·효능과 영양 손실을 줄이는 손질·조리법, 심·겉잎을 활용한 보관법과 자른 양배추 관리까지 과장 없이 정리했습니다.",
    category: "food",
    date: "2026-12-19",
    url: "/posts/cabbage-benefits-storage.html",
    image: "",
  },
  {
    id: "fasted-cardio",
    title: "공복 유산소, 지방 더 빠질까 (효과·근손실·저혈당 주의)",
    summary:
      "공복 유산소가 정말 지방을 더 빼는지 근거로 따져보고, 근손실·저혈당 등 주의점과 안전하게 하는 법(30분·저강도)을 정리했습니다.",
    category: "exercise",
    date: "2026-12-19",
    url: "/posts/fasted-cardio.html",
    image: "",
  },
  {
    id: "low-carb-high-fat-diet",
    title: "저탄고지 다이어트란? 원리와 효과·부작용 (키토·주의할 점)",
    summary:
      "저탄고지(키토) 다이어트의 원리(케토시스)와 효과·한계, 키토 플루 등 부작용과 피해야 할 경우까지 과장 없이 균형 있게 정리했습니다.",
    category: "diet",
    date: "2026-12-19",
    url: "/posts/low-carb-high-fat-diet.html",
    image: "",
  },
  {
    id: "daily-water-intake",
    title: "하루 물 섭취량, 정말 2리터 마셔야 할까 (권장량·음식 수분·과다 주의)",
    summary:
      "하루 물 섭취량의 권장 기준(1.5~2L)과 음식 속 수분, 갈증·소변 색으로 내 몸에 맞게 조절하는 법, 과다 섭취 위험까지 과장 없이 정리했습니다.",
    category: "info",
    date: "2026-12-19",
    url: "/posts/daily-water-intake.html",
    image: "",
  },
  {
    id: "hypertension",
    title: "고혈압 진단 기준과 증상·생활 관리 (혈압 수치·저염·겨울 주의)",
    summary:
      "고혈압의 진단 기준(140/90)과 혈압 수치 분류표, 증상이 없는 특징과 겨울철 주의, 저염·운동 등 생활 관리를 과장 없이 정리했습니다.",
    category: "disease",
    date: "2026-12-19",
    url: "/posts/hypertension.html",
    image: "",
  },
  {
    id: "winter-heating-cost",
    title: "겨울 난방비 절약하는 법, 보일러 외출모드의 진실 (적정 온도·습도)",
    summary:
      "겨울 난방비를 줄이는 법 — 보일러 외출모드의 올바른 사용, 적정 실내 온도(18~20℃)·습도(40~60%), 에어캡 단열과 온수 온도 등 실전 팁을 정리했습니다.",
    category: "life",
    date: "2026-12-18",
    url: "/posts/winter-heating-cost.html",
    image: "",
  },
  {
    id: "green-onion-storage",
    title: "대파 보관법, 냉장·냉동으로 오래 먹는 법 (손질·소분)",
    summary:
      "대파를 오래 먹는 보관법 — 흰 대·파란 잎 손질, 냉장(키친타월·세워서 7~10일)과 냉동(소분·식용유·용도) 요령, 버릴지 판단하는 법까지 정리했습니다.",
    category: "food",
    date: "2026-12-18",
    url: "/posts/green-onion-storage.html",
    image: "",
  },
  {
    id: "post-exercise-soreness",
    title: "운동 후 근육통, 왜 생기고 어떻게 풀까 (지연성 근육통·DOMS)",
    summary:
      "운동 후 근육통(지연성 근육통·DOMS)의 원인과 회복에 도움이 되는 방법, 예방법과 진료가 필요한 위험 신호까지 근거 수준을 밝혀 정리했습니다.",
    category: "exercise",
    date: "2026-12-18",
    url: "/posts/post-exercise-soreness.html",
    image: "",
  },
  {
    id: "diet-calorie-calculation",
    title: "다이어트 칼로리 계산법, 하루 적정 섭취 칼로리 구하는 법 (BMR·TDEE)",
    summary:
      "하루 적정 섭취 칼로리를 구하는 법 — 기초대사량(BMR)과 TDEE 계산, 300~500kcal 적자로 감량 목표 잡기, 하한선과 재계산 요령까지 정리했습니다.",
    category: "diet",
    date: "2026-12-18",
    url: "/posts/diet-calorie-calculation.html",
    image: "",
  },
  {
    id: "daily-sugar-limit",
    title: "하루 당 섭취량 권장 기준과 줄이는 법 (WHO·첨가당)",
    summary:
      "하루 당 섭취량의 권장 기준(WHO 10%·5%)과 한국인 섭취 현황, 가당 음료 줄이기·라벨 확인 등 당을 줄이는 현실적인 방법을 정리했습니다.",
    category: "info",
    date: "2026-12-18",
    url: "/posts/daily-sugar-limit.html",
    image: "",
  },
  {
    id: "dyslipidemia",
    title: "고지혈증(이상지질혈증) 증상과 원인·관리 (콜레스테롤·중성지방)",
    summary:
      "고지혈증(이상지질혈증)의 개념과 증상, 원인과 검사·진단, 식사·운동 등 생활습관 관리와 스타틴 주의점까지 과장 없이 정리했습니다.",
    category: "disease",
    date: "2026-12-18",
    url: "/posts/dyslipidemia.html",
    image: "",
  },
  {
    id: "calf-stretches",
    title: "종아리 스트레칭, 뭉침·붓기 푸는 동작 (오래 서는 사람)",
    summary:
      "오래 서거나 걸어 뭉친 종아리를 푸는 종아리 스트레칭 동작(벽·계단·폼롤러·펌프)과 효과를 높이는 요령, 통증 시 주의점을 정리했습니다.",
    category: "exercise",
    date: "2026-12-18",
    url: "/posts/calf-stretches.html",
    image: "",
  },
  {
    id: "indoor-laundry-drying",
    title: "실내 빨래 빨리 말리는 법과 쉰내 예방 (겨울 건조·환기)",
    summary:
      "겨울 실내 빨래를 빨리 말리는 법 — 온도·습도·공기 순환 3요소, 환기·제습·선풍기 활용, 쉰내 예방과 히터 사용 주의점까지 정리했습니다.",
    category: "life",
    date: "2026-12-18",
    url: "/posts/indoor-laundry-drying.html",
    image: "",
  },
  {
    id: "diet-ramen",
    title: "다이어트 라면 덜 찌게 먹는 법 (국물·면 양·채소·두부)",
    summary:
      "다이어트 중 라면을 덜 찌게 먹는 법 — 국물 남기기, 면·스프 줄이기, 면 데치기, 채소·두부 더하기와 먹는 시간 요령까지 정리했습니다.",
    category: "diet",
    date: "2026-12-18",
    url: "/posts/diet-ramen.html",
    image: "",
  },
  {
    id: "sodium-daily-limit",
    title: "나트륨 하루 권장량과 저염 실천법 (WHO 2000mg·한국인 섭취)",
    summary:
      "하루 나트륨 권장량(WHO 2,000mg·국내 2,300mg)과 한국인 평균 섭취량, 국물·외식 줄이기 등 현실적인 저염 실천법, 소금과 나트륨 차이를 정리했습니다.",
    category: "info",
    date: "2026-12-18",
    url: "/posts/sodium-daily-limit.html",
    image: "",
  },
  {
    id: "insomnia-causes",
    title: "불면증 원인과 생활 관리 (수면위생·수면제 주의·병원 기준)",
    summary:
      "불면증으로 보는 기준과 원인, 수면위생 생활 습관, 인지행동치료·수면제 주의, 병원에 가야 할 신호까지 과장 없이 정리했습니다.",
    category: "disease",
    date: "2026-12-17",
    url: "/posts/insomnia-causes.html",
    image: "",
  },
  {
    id: "warmup-stretching",
    title: "운동 전 스트레칭, 동적·정적 언제 할까 (워밍업·부상 예방)",
    summary:
      "운동 전 스트레칭은 동적으로, 운동 후는 정적으로 나누는 이유와 정적 스트레칭의 운동 전 주의점, 워밍업과 부상 예방 요령을 정리했습니다.",
    category: "exercise",
    date: "2026-12-17",
    url: "/posts/warmup-stretching.html",
    image: "",
  },
  {
    id: "carrot-benefits",
    title: "당근 효능과 먹는 법 (생당근·익힌 당근·베타카로틴 흡수)",
    summary:
      "당근의 영양과 효능, 생당근과 익힌 당근의 베타카로틴 흡수 차이, 하루 적정량과 과다 주의(카로틴혈증), 고르기·먹는 요령까지 정리했습니다.",
    category: "food",
    date: "2026-12-17",
    url: "/posts/carrot-benefits.html",
    image: "",
  },
  {
    id: "sink-drain-odor",
    title: "싱크대 배수구 냄새 제거와 원인 (트랩·거름망·봉수)",
    summary:
      "설거지 후에도 나는 싱크대 배수구 냄새의 원인과 베이킹소다·과산화수소·트랩 청소 단계별 제거법, 재발 예방과 락스+산 혼합 주의점을 정리했습니다.",
    category: "life",
    date: "2026-12-17",
    url: "/posts/sink-drain-odor.html",
    image: "",
  },
  {
    id: "caffeine-daily-intake",
    title: "카페인 하루 섭취량 기준과 커피 몇 잔까지 (성인·임산부·청소년)",
    summary:
      "식약처 카페인 하루 섭취량 권고 기준(성인 400mg·임산부 300mg·청소년 2.5mg/kg)과 커피·에너지음료 환산, 과다 증상과 줄이는 법을 정리했습니다.",
    category: "info",
    date: "2026-12-17",
    url: "/posts/caffeine-daily-intake.html",
    image: "",
  },
  {
    id: "bppv-vertigo",
    title: "이석증 증상과 원인·치료 (자세 바꿀 때 핑 도는 어지럼)",
    summary:
      "자세를 바꿀 때 핑 도는 어지럼, 이석증(BPPV)의 증상과 원인, 에플리 등 정복술 치료와 자가 시행 주의점, 재발 예방과 진료 신호를 정리했습니다.",
    category: "disease",
    date: "2026-12-17",
    url: "/posts/bppv-vertigo.html",
    image: "",
  },
  {
    id: "shoulder-stretches-desk",
    title: "어깨 스트레칭, 사무실에서 뭉친 어깨 푸는 동작 (승모근·날개뼈)",
    summary:
      "사무직 어깨 뭉침·결림을 자리에서 푸는 어깨 스트레칭 동작과 자주·따뜻하게 하는 요령, 통증 시 주의점과 병원에 가야 할 신호를 정리했습니다.",
    category: "exercise",
    date: "2026-12-17",
    url: "/posts/shoulder-stretches-desk.html",
    image: "",
  },
  {
    id: "diet-fruit-guide",
    title: "다이어트 과일, 먹어도 될까 (적정량·당 낮은 과일·먹는 법)",
    summary:
      "다이어트 중 과일을 먹어도 되는지, 하루 적정량과 당이 낮은 과일·조심할 과일, 주스·말린 과일 등 똑똑하게 먹는 법을 정리했습니다.",
    category: "diet",
    date: "2026-12-17",
    url: "/posts/diet-fruit-guide.html",
    image: "",
  },
  {
    id: "microwave-cleaning",
    title: "전자레인지 청소, 힘 안 들이고 냄새·기름때 잡는 법 (레몬·식초 증기)",
    summary:
      "전자레인지 청소를 문지르지 않고 레몬·식초 증기로 불려 닦는 법과 회전판·문틈 부위별 요령, 냄새 제거와 금속 그릇 주의점까지 정리했습니다.",
    category: "life",
    date: "2026-12-17",
    url: "/posts/microwave-cleaning.html",
    image: "",
  },
  {
    id: "water-diet-weight-loss",
    title: "물 다이어트, 정말 효과 있을까 (식전 물·하루 권장량)",
    summary:
      "물 다이어트가 실제로 효과가 있는지, 식전 물의 포만감 근거와 하루 권장량·마시는 법, 과음 주의점까지 과장 없이 정리했습니다.",
    category: "diet",
    date: "2026-12-17",
    url: "/posts/water-diet-weight-loss.html",
    image: "",
  },
  {
    id: "apple-benefits-storage",
    title: "사과 효능과 하루 적정량·보관법 (껍질·갈변 막기)",
    summary:
      "사과의 영양과 효능, 껍질째 먹기와 세척, 하루 적정량, 깎은 사과 갈변 막기와 에틸렌 주의 보관법까지 정리했습니다.",
    category: "food",
    date: "2026-12-16",
    url: "/posts/apple-benefits-storage.html",
    image: "",
  },
  {
    id: "nail-ridges-causes",
    title: "손톱 세로줄 원인과 걱정해야 할 때 (노화·가로줄 구분)",
    summary:
      "손톱 세로줄이 생기는 원인과 노화·영양·건조와의 관계, 세로줄과 가로줄·검은 줄의 차이, 병원에 가야 할 신호를 정리했습니다.",
    category: "info",
    date: "2026-12-16",
    url: "/posts/nail-ridges-causes.html",
    image: "",
  },
  {
    id: "zero-calorie-drinks-diet",
    title: "제로칼로리 음료, 다이어트에 도움이 될까 (효과·주의점)",
    summary:
      "제로칼로리 음료가 다이어트에 도움이 되는지, 식욕 자극·감미료 논란 등 주의점과 물·무가당 차 대비 똑똑하게 활용하는 법을 균형 있게 정리했습니다.",
    category: "diet",
    date: "2026-12-16",
    url: "/posts/zero-calorie-drinks-diet.html",
    image: "",
  },
  {
    id: "gastritis-symptoms-guide",
    title: "위염 증상과 원인·관리 (급성·만성·헬리코박터)",
    summary:
      "명치 통증·속쓰림 등 위염 증상과 급성·만성 차이, 헬리코박터·진통제 등 원인, 생활·식이 관리와 병원에 가야 할 신호를 정리했습니다.",
    category: "disease",
    date: "2026-12-16",
    url: "/posts/gastritis-symptoms-guide.html",
    image: "",
  },
  {
    id: "hip-flexor-stretches-desk",
    title: "고관절 스트레칭, 오래 앉는 사람을 위한 동작과 요령",
    summary:
      "오래 앉아 뻣뻣해진 고관절을 푸는 스트레칭 동작과 30~60초 유지 요령, 둔근 함께 챙기기, 통증 주의점까지 정리했습니다.",
    category: "exercise",
    date: "2026-12-16",
    url: "/posts/hip-flexor-stretches-desk.html",
    image: "",
  },
  {
    id: "towel-odor-removal",
    title: "수건 쉰내 없애는 법과 원인 (식초·베이킹소다·건조)",
    summary:
      "빤 수건에서 쉰내가 나는 원인과 식초·베이킹소다 2단계 세탁법, 완전 건조 등 재발을 막는 습관, 섞으면 안 되는 주의점까지 정리했습니다.",
    category: "life",
    date: "2026-12-16",
    url: "/posts/towel-odor-removal.html",
    image: "",
  },
  {
    id: "sweet-potato-benefits-storage",
    title: "고구마 효능과 칼로리·보관법 (냉장 금지·찐/군 차이)",
    summary:
      "고구마의 영양과 효능, 생·찐·군고구마 칼로리 차이, 냉장하면 안 되는 이유와 올바른 보관법, 가스·당뇨 등 먹을 때 주의점을 정리했습니다.",
    category: "food",
    date: "2026-12-14",
    url: "/posts/sweet-potato-benefits-storage.html",
    image: "",
  },
  {
    id: "chapped-lips-care",
    title: "입술 트는 이유와 관리법 (겨울 건조·각질·립밤)",
    summary:
      "겨울에 입술이 트는 이유와 핥기·뜯기가 나쁜 이유, 립밤·각질 관리와 피해야 할 자극 성분, 병원에 가야 할 신호를 정리했습니다.",
    category: "info",
    date: "2026-12-14",
    url: "/posts/chapped-lips-care.html",
    image: "",
  },
  {
    id: "diet-hunger-control",
    title: "다이어트 배고픔 참는 법 (식욕 조절·포만감 식사)",
    summary:
      "다이어트 배고픔을 참기보다 덜 배고프게 먹는 법 — 단백질·식이섬유·물로 포만감 높이기, 수면·스트레스 관리, 가짜 배고픔 구분까지 정리했습니다.",
    category: "diet",
    date: "2026-12-14",
    url: "/posts/diet-hunger-control.html",
    image: "",
  },
  {
    id: "hypothyroidism-symptoms-guide",
    title: "갑상선기능저하증 증상과 원인·진단 (피로·추위·체중)",
    summary:
      "피로·추위 민감·체중 증가 등 갑상선기능저하증 증상과 하시모토 등 원인, 혈액검사 진단, 호르몬 보충 관리와 병원에 가야 할 신호를 정리했습니다.",
    category: "disease",
    date: "2026-12-14",
    url: "/posts/hypothyroidism-symptoms-guide.html",
    image: "",
  },
  {
    id: "wall-sit-form-beginner",
    title: "벽 스쿼트(월싯) 효과와 바른 자세 (무릎 부담 적은 하체 운동)",
    summary:
      "벽 스쿼트(월싯)의 효과와 무릎 90도 바른 자세, 초보가 버티는 시간, 허리 들뜸·무릎 정렬 같은 흔한 실수까지 정리했습니다.",
    category: "exercise",
    date: "2026-12-14",
    url: "/posts/wall-sit-form-beginner.html",
    image: "",
  },
  {
    id: "window-condensation-prevention",
    title: "겨울 창문 결로 없애는 법과 원인 (환기·습도·곰팡이)",
    summary:
      "겨울 창문 결로가 생기는 원인과 습도·환기로 줄이는 법, 에어캡 단열, 창틀 곰팡이를 안전하게 막고 지우는 법까지 정리했습니다.",
    category: "life",
    date: "2026-12-14",
    url: "/posts/window-condensation-prevention.html",
    image: "",
  },
  {
    id: "spinach-benefits-blanching",
    title: "시금치 효능과 데치는 이유·보관법 (옥살산·제철)",
    summary:
      "시금치의 영양과 효능, 데쳐 먹는 이유인 옥살산과 결석 걱정, 짧게 데치는 법과 생·익힘 차이, 냉장·냉동 보관법까지 정리했습니다.",
    category: "food",
    date: "2026-12-14",
    url: "/posts/spinach-benefits-blanching.html",
    image: "",
  },
  {
    id: "dry-eye-relief",
    title: "안구건조증 증상과 완화법 (인공눈물·습도·깜빡임)",
    summary:
      "눈이 뻑뻑한 안구건조증의 원인과 증상, 습도·깜빡임·화면 휴식 등 완화법과 인공눈물 사용 요령, 안과에 가야 할 신호를 정리했습니다.",
    category: "info",
    date: "2026-12-13",
    url: "/posts/dry-eye-relief.html",
    image: "",
  },
  {
    id: "healthy-weight-loss-rate",
    title: "건강한 다이어트 감량 속도 (한 달 몇 kg·주당 기준)",
    summary:
      "건강한 다이어트 감량 속도는 주당 0.5~1kg·월 2~4kg. 천천히 빼야 하는 이유와 하루 칼로리 적자 계산, 내 페이스 지키는 법을 정리했습니다.",
    category: "diet",
    date: "2026-12-13",
    url: "/posts/healthy-weight-loss-rate.html",
    image: "",
  },
  {
    id: "migraine-symptoms-vs-tension",
    title: "편두통 증상과 긴장성 두통 차이 (전조·유발요인·관리)",
    summary:
      "편두통 증상과 긴장성 두통의 차이, 전조(아우라), 스트레스·수면 등 유발요인과 두통 일기 관리, 바로 병원에 가야 할 신호를 정리했습니다.",
    category: "disease",
    date: "2026-12-13",
    url: "/posts/migraine-symptoms-vs-tension.html",
    image: "",
  },
  {
    id: "resistance-band-beginner-guide",
    title: "저항밴드 운동 초보 가이드 (밴드 고르기·전신 루틴·안전)",
    summary:
      "저항밴드 운동의 장점과 밴드 종류·강도 고르는 법, 초보 전신 루틴과 횟수·빈도, 밴드가 끊어지지 않게 안전하게 쓰는 법을 정리했습니다.",
    category: "exercise",
    date: "2026-12-13",
    url: "/posts/resistance-band-beginner-guide.html",
    image: "",
  },
  {
    id: "winter-static-electricity-prevention",
    title: "겨울 정전기 없애는 법과 원인 (습도·보습·열쇠 방전)",
    summary:
      "겨울에 정전기가 심한 원인과 실내 습도 50~60% 관리, 피부·머리카락 보습, 옷·금속 접촉 요령까지 정전기를 줄이는 법을 정리했습니다.",
    category: "life",
    date: "2026-12-13",
    url: "/posts/winter-static-electricity-prevention.html",
    image: "",
  },
  {
    id: "tangerine-benefits-storage",
    title: "귤 효능과 하루 적정량·보관법 (곰팡이 막고 오래 먹기)",
    summary:
      "귤의 영양과 효능, 하루 2~3개 적정량과 당뇨 주의, 곰팡이 없이 오래 보관하는 법, 곰팡이 핀 귤을 도려내면 안 되는 이유까지 정리했습니다.",
    category: "food",
    date: "2026-12-13",
    url: "/posts/tangerine-benefits-storage.html",
    image: "",
  },
  {
    id: "cold-hands-feet-causes",
    title: "수족냉증 원인과 손발 따뜻하게 하는 법 (겨울 손발 차가움)",
    summary:
      "손발이 유난히 차가운 수족냉증의 원인과 몸 전체를 데우는 보온법, 운동·금연 등 생활 습관, 레이노 등 병원에 가야 할 신호를 정리했습니다.",
    category: "info",
    date: "2026-12-13",
    url: "/posts/cold-hands-feet-causes.html",
    image: "",
  },
  {
    id: "diet-constipation-relief",
    title: "다이어트 중 변비 원인과 해결법 (식이섬유·물·식사량)",
    summary:
      "다이어트하면 변비가 생기는 이유와 식이섬유를 물과 함께 늘리는 법, 변비를 푸는 음식·운동 습관, 병원에 가야 할 신호를 정리했습니다.",
    category: "diet",
    date: "2026-12-13",
    url: "/posts/diet-constipation-relief.html",
    image: "",
  },
  {
    id: "frozen-shoulder-symptoms",
    title: "오십견(동결견) 증상과 스트레칭 (회전근개와 구별·경과)",
    summary:
      "오십견의 증상과 운동범위 제한, 회전근개 파열과 구별법, 펜듈럼 등 스트레칭과 관리, 경과와 병원에 가야 할 신호를 정리했습니다.",
    category: "disease",
    date: "2026-12-13",
    url: "/posts/frozen-shoulder-symptoms.html",
    image: "",
  },
  {
    id: "glute-bridge-form-beginner",
    title: "힙 브리지 효과와 바른 자세 (초보 엉덩이 운동·흔한 실수)",
    summary:
      "누워서 하는 힙 브리지의 효과와 바른 자세, 허리로 들기 같은 흔한 실수, 초보 횟수와 난도 올리는 법을 정리했습니다.",
    category: "exercise",
    date: "2026-12-13",
    url: "/posts/glute-bridge-form-beginner.html",
    image: "",
  },
  {
    id: "shoe-odor-removal",
    title: "신발 냄새 제거 방법과 원인 (말리기·베이킹소다·습관)",
    summary:
      "신발 냄새의 원인(세균·습기)과 완전히 말리는 법, 베이킹소다·알코올 탈취·살균, 번갈아 신기 등 재발을 막는 습관을 정리했습니다.",
    category: "life",
    date: "2026-12-12",
    url: "/posts/shoe-odor-removal.html",
    image: "",
  },
  {
    id: "broccoli-benefits-cooking",
    title: "브로콜리 효능과 영양 살리는 조리법 (찌기·데치기·보관)",
    summary:
      "브로콜리의 영양과 효능, 삶기보다 찌기가 좋은 이유, 꽃봉오리 세척과 줄기 손질, 냉장·냉동 보관법까지 정리했습니다.",
    category: "food",
    date: "2026-12-12",
    url: "/posts/broccoli-benefits-cooking.html",
    image: "",
  },
  {
    id: "nasal-congestion-relief",
    title: "코막힘 빨리 뚫는 법과 스프레이 주의 (식염수·약물성 비염)",
    summary:
      "막힌 코를 완화하는 식염수·증기·수분 방법과 혈관수축제 스프레이의 약물성 비염 주의, 병원에 가야 할 신호까지 정리했습니다.",
    category: "info",
    date: "2026-12-12",
    url: "/posts/nasal-congestion-relief.html",
    image: "",
  },
  {
    id: "boost-basal-metabolic-rate",
    title: "기초대사량 높이는 법과 오해 (극단적 다이어트가 낮추는 이유)",
    summary:
      "기초대사량의 뜻과 극단적 다이어트가 대사를 낮추는 이유, 근력운동·단백질 등 현실적으로 지키고 높이는 법, 과장 정보 거르는 법을 정리했습니다.",
    category: "diet",
    date: "2026-12-12",
    url: "/posts/boost-basal-metabolic-rate.html",
    image: "",
  },
  {
    id: "plantar-fasciitis-symptoms",
    title: "족저근막염 증상과 관리법 (아침 첫발 통증·스트레칭·신발)",
    summary:
      "아침 첫발 통증이 특징인 족저근막염의 증상과 원인, 발가락 당기기 스트레칭과 신발·얼음 관리, 병원에 가야 할 신호까지 정리했습니다.",
    category: "disease",
    date: "2026-12-12",
    url: "/posts/plantar-fasciitis-symptoms.html",
    image: "",
  },
  {
    id: "potato-storage-solanine",
    title: "감자 보관법과 싹·녹색 감자 판단법 (솔라닌 주의)",
    summary:
      "감자를 오래 보관하는 법과 냉장 주의, 싹·녹색으로 변한 감자의 솔라닌과 먹어도 되는지 판단 기준, 버려야 할 경우까지 정리했습니다.",
    category: "food",
    date: "2026-12-12",
    url: "/posts/potato-storage-solanine.html",
    image: "",
  },
  {
    id: "fridge-odor-removal",
    title: "냉장고 냄새 제거 방법과 원인 (청소·베이킹소다·밀폐)",
    summary:
      "냉장고 냄새의 원인과 탈취제보다 먼저 해야 할 청소, 베이킹소다·커피 찌꺼기를 제대로 쓰는 법, 밀폐 보관 등 재발을 막는 습관을 정리했습니다.",
    category: "life",
    date: "2026-12-12",
    url: "/posts/fridge-odor-removal.html",
    image: "",
  },
  {
    id: "nuts-daily-intake",
    title: "견과류 하루 적정량과 고르는 법 (한 줌·무염·열량)",
    summary:
      "견과류 하루 적정량(한 줌·약 28~30g)과 열량, 무염 제품 고르는 법과 덜어 먹는 요령, 알레르기·보관 주의점까지 정리했습니다.",
    category: "food",
    date: "2026-12-12",
    url: "/posts/nuts-daily-intake.html",
    image: "",
  },
  {
    id: "how-to-stop-hiccups",
    title: "딸꾹질 멈추는 법과 원인 (숨 참기·찬물·병원 기준)",
    summary:
      "딸꾹질이 나는 원인과 숨 참기·찬물 등 바로 해 볼 수 있는 방법, 자주 날 때 줄이는 법, 48시간 넘게 지속될 때 병원에 가야 하는 기준을 정리했습니다.",
    category: "info",
    date: "2026-12-12",
    url: "/posts/how-to-stop-hiccups.html",
    image: "",
  },
  {
    id: "washing-machine-tub-cleaning",
    title: "세탁기 통세척 방법과 주기 (곰팡이·냄새 잡기)",
    summary:
      "세탁기 통세척 주기와 과탄산소다·식초 등 방법, 고무패킹·세제통 관리, 락스 혼합 금지 안전 수칙과 곰팡이 재발을 막는 습관을 정리했습니다.",
    category: "life",
    date: "2026-12-12",
    url: "/posts/washing-machine-tub-cleaning.html",
    image: "",
  },
  {
    id: "carpal-tunnel-syndrome-symptoms",
    title: "손목터널증후군 증상과 자가진단·완화법 (밤 저림·정중신경)",
    summary:
      "손목터널증후군의 증상과 정중신경, 팔렌·티넬 자가 검사, 손목 보호와 생활관리 완화법, 병원에 가야 할 신호까지 정리했습니다.",
    category: "disease",
    date: "2026-12-12",
    url: "/posts/carpal-tunnel-syndrome-symptoms.html",
    image: "",
  },
  {
    id: "eggs-per-day-cholesterol",
    title: "계란 하루 몇 개 먹어도 될까? 콜레스테롤과 적정 섭취량",
    summary:
      "계란을 하루 몇 개까지 먹어도 되는지, 콜레스테롤 걱정이 사실인지, 고지혈증 등 조심할 사람과 건강하게 먹는 조리법까지 정리했습니다.",
    category: "food",
    date: "2026-12-11",
    url: "/posts/eggs-per-day-cholesterol.html",
    image: "",
  },
  {
    id: "squat-proper-form-beginner",
    title: "스쿼트 바른 자세와 무릎 안 아프게 하는 법 (초보 하체 운동)",
    summary:
      "스쿼트에서 무릎이 아픈 흔한 실수와 바로잡는 자세(엉덩이·무릎 방향·뒤꿈치), 안전한 깊이와 허리 말림 방지, 초보 시작 단계와 횟수를 정리했습니다.",
    category: "exercise",
    date: "2026-12-11",
    url: "/posts/squat-proper-form-beginner.html",
    image: "",
  },
  {
    id: "eye-twitching-causes",
    title: "눈 떨림 원인과 줄이는 법 (피로·카페인·마그네슘·병원 신호)",
    summary:
      "눈꺼풀이 떨리는 흔한 원인(피로·카페인·스트레스)과 마그네슘 효과 논란, 떨림을 줄이는 법, 병원에 가야 할 신호까지 정리했습니다.",
    category: "info",
    date: "2026-12-11",
    url: "/posts/eye-twitching-causes.html",
    image: "",
  },
  {
    id: "electric-blanket-low-temp-burn",
    title: "전기장판 저온화상 예방과 안전하게 쓰는 법 (온도·시간·보관)",
    summary:
      "전기장판 저온화상이 생기는 이유와 온도·사용 시간, 열을 가두지 않는 법, 당뇨·어르신 주의, 보관·점검과 화상 대처까지 안전하게 쓰는 법을 정리했습니다.",
    category: "life",
    date: "2026-12-11",
    url: "/posts/electric-blanket-low-temp-burn.html",
    image: "",
  },
  {
    id: "diet-plateau-breakthrough",
    title: "다이어트 정체기 원인과 극복법 (대사 적응·숨은 칼로리·다이어트 브레이크)",
    summary:
      "똑같이 먹고 운동해도 체중이 멈추는 다이어트 정체기의 원인(대사 적응·숨은 칼로리)과 활동량·근력·다이어트 브레이크 등 깨는 방법을 정리했습니다.",
    category: "diet",
    date: "2026-12-11",
    url: "/posts/diet-plateau-breakthrough.html",
    image: "",
  },
  {
    id: "pushup-proper-form-beginner",
    title: "팔굽혀펴기(푸시업) 바른 자세와 초보 단계 (벽·무릎부터)",
    summary:
      "푸시업의 바른 자세와 허리 처짐 같은 흔한 실수, 초보가 벽·무릎 푸시업으로 시작하는 단계, 손목 통증과 횟수 조절법을 정리했습니다.",
    category: "exercise",
    date: "2026-12-11",
    url: "/posts/pushup-proper-form-beginner.html",
    image: "",
  },
  {
    id: "fatty-liver-causes-management",
    title: "지방간 원인과 관리법 (술 안 마셔도 생기는 비알코올성)",
    summary:
      "술을 안 마셔도 생기는 비알코올성 지방간의 원인과 위험 요인(과당·대사), 증상, 체중·식습관·운동 중심의 관리법과 병원 진료가 필요한 경우를 정리했습니다.",
    category: "disease",
    date: "2026-12-11",
    url: "/posts/fatty-liver-causes-management.html",
    image: "",
  },
  {
    id: "onion-storage-and-prep",
    title: "양파 보관법과 눈물 없이 손질하는 법 (통양파·자른 양파·냉동)",
    summary:
      "통양파 실온 보관과 자른 양파 냉장·냉동법, 눈물을 줄이는 손질 요령, 냄새·싹 관리까지 양파를 오래 신선하게 쓰는 법을 정리했습니다.",
    category: "food",
    date: "2026-12-11",
    url: "/posts/onion-storage-and-prep.html",
    image: "",
  },
  {
    id: "bad-breath-causes-remedies",
    title: "입냄새 원인과 없애는 법 (혀 백태·구강 건조·편도결석)",
    summary:
      "양치를 해도 나는 입냄새의 흔한 원인(혀 백태·구강 건조·편도결석·잇몸병)과 집에서 줄이는 법, 가글의 한계, 치과·이비인후과 진료 시점을 정리했습니다.",
    category: "info",
    date: "2026-12-11",
    url: "/posts/bad-breath-causes-remedies.html",
    image: "",
  },
  {
    id: "bathroom-mold-removal-prevention",
    title: "욕실 곰팡이 제거와 예방법 (환기·물기·락스 주의)",
    summary:
      "락스로 지워도 재발하는 욕실 곰팡이를 물기·환기로 예방하는 법, 제거 재료 선택과 락스 혼합 금지 안전 수칙, 실리콘 재시공까지 정리했습니다.",
    category: "life",
    date: "2026-12-10",
    url: "/posts/bathroom-mold-removal-prevention.html",
    image: "",
  },
  {
    id: "gout-early-symptoms-foods",
    title: "통풍 초기 증상과 조심해야 할 음식 (엄지발가락 통증·요산)",
    summary:
      "통풍의 초기 증상과 엄지발가락 통증의 특징, 퓨린이 많아 조심해야 할 음식과 술, 요산 관리와 병원 진료가 필요한 이유를 정리했습니다.",
    category: "disease",
    date: "2026-12-10",
    url: "/posts/gout-early-symptoms-foods.html",
    image: "",
  },
  {
    id: "banana-storage-ripening",
    title: "바나나 오래 보관하는 법과 갈변 막기 (꼭지 감싸기·냉장·냉동)",
    summary:
      "바나나가 빨리 무르고 갈변하는 이유와 오래 보관하는 법, 냉장은 언제 넣어야 하는지, 냉동 보관과 초파리 줄이는 요령을 정리했습니다.",
    category: "food",
    date: "2026-12-10",
    url: "/posts/banana-storage-ripening.html",
    image: "",
  },
  {
    id: "prevent-yoyo-weight-maintenance",
    title: "다이어트 요요 막는 법, 뺀 살 유지하는 유지어트 요령",
    summary:
      "힘들게 뺀 살이 다시 찌는 이유와 요요를 막는 법, 급격한 감량을 피하고 근육을 지키며 목표 후 서서히 조절하는 유지어트 요령을 정리했습니다.",
    category: "diet",
    date: "2026-12-10",
    url: "/posts/prevent-yoyo-weight-maintenance.html",
    image: "",
  },
  {
    id: "lunge-proper-form-beginner",
    title: "런지 바른 자세와 무릎 안 아프게 하는 법 (초보 하체 운동)",
    summary:
      "런지에서 무릎이 아픈 흔한 원인과 바로잡는 자세(무릎 방향·보폭·상체 각도), 초보용 리버스 런지, 안전한 횟수와 주의점을 정리했습니다.",
    category: "exercise",
    date: "2026-12-10",
    url: "/posts/lunge-proper-form-beginner.html",
    image: "",
  },
  {
    id: "how-to-stop-nosebleed",
    title: "코피 자주 날 때 멈추는 법과 올바른 자세 (고개 숙이기·콧방울 압박)",
    summary:
      "코피가 날 때 고개를 앞으로 숙이고 콧방울을 누르는 올바른 지혈 방법, 자주 나는 이유와 예방법, 병원에 가야 할 경고 신호를 정리했습니다.",
    category: "info",
    date: "2026-12-10",
    url: "/posts/how-to-stop-nosebleed.html",
    image: "",
  },
  {
    id: "use-by-vs-sell-by-date",
    title: "유통기한 지난 음식 먹어도 될까? 소비기한과 차이 (우유·달걀·식빵)",
    summary:
      "유통기한과 소비기한의 차이, 우유·달걀·식빵 등 품목별 기한 예시, 날짜가 지났을 때 먹어도 되는지 판단하는 기준과 개봉 후 확인법을 정리했습니다.",
    category: "life",
    date: "2026-12-10",
    url: "/posts/use-by-vs-sell-by-date.html",
    image: "",
  },
  {
    id: "cheat-day-diet-guide",
    title: "다이어트 치팅데이 제대로 하는 법 (주기·양·다음 날 관리)",
    summary:
      "다이어트 치팅데이의 효과 논쟁, 폭식으로 번지지 않게 하는 주기와 양, 다음 날 늘어난 체중(수분·글리코겐)의 정체와 대처법을 정리했습니다.",
    category: "diet",
    date: "2026-12-10",
    url: "/posts/cheat-day-diet-guide.html",
    image: "",
  },
  {
    id: "foam-roller-how-to-use",
    title: "폼롤러 사용법, 종아리·허벅지·등 부위별 푸는 법과 주의점",
    summary:
      "폼롤러로 종아리·허벅지·등을 부위별로 푸는 방법과 시간·강도 기준, 허리·관절처럼 피해야 할 부위와 주의할 점을 초보도 따라 하기 쉽게 정리했습니다.",
    category: "exercise",
    date: "2026-12-10",
    url: "/posts/foam-roller-how-to-use.html",
    image: "",
  },
  {
    id: "ibs-symptoms-lifestyle-management",
    title: "과민성 대장 증후군 증상과 생활관리 (설사·변비·복통)",
    summary:
      "과민성 대장 증후군(IBS)의 증상과 설사형·변비형 등 유형, 증상을 부추기는 요인, 집에서 하는 생활관리와 저포드맵 주의점, 병원에 가야 할 경고 신호를 정리했습니다.",
    category: "disease",
    date: "2026-12-10",
    url: "/posts/ibs-symptoms-lifestyle-management.html",
    image: "",
  },
  {
    id: "boiled-egg-timing-peeling",
    title: "삶은 달걀 반숙·완숙 삶는 시간과 껍질 잘 까지는 법",
    summary:
      "반숙·완숙 삶는 시간을 끓는 물 기준으로 정리하고, 껍질이 깨지지 않게 삶는 법과 잘 까지는 요령, 삶은 달걀 보관 기간까지 한 번에 알려드립니다.",
    category: "food",
    date: "2026-12-09",
    url: "/posts/boiled-egg-timing-peeling.html",
    image: "",
  },
  {
    id: "snoring-causes-side-sleeping",
    title: "코골이 원인과 옆으로 자면 나아질까 (수면무호흡 의심 신호)",
    summary:
      "코골이가 왜 생기는지, 옆으로 자기·체중·금주 같은 생활 교정이 얼마나 도움이 되는지, 그리고 병원에 가 봐야 하는 수면무호흡 신호를 정리했습니다.",
    category: "info",
    date: "2026-12-09",
    url: "/posts/snoring-causes-side-sleeping.html",
    image: "",
  },
  {
    id: "proper-handwashing-6-steps",
    title: "올바른 손 씻기 6단계와 30초 방법 (감염 예방 기본 위생)",
    summary:
      "감기와 장염 같은 감염을 줄이는 가장 기본인 손 씻기. 비누로 30초 씻는 6단계 순서와 손을 씻어야 하는 때, 손소독제를 쓰는 요령을 아이에게 가르칠 수 있게 정리했습니다.",
    category: "life",
    date: "2026-12-09",
    url: "/posts/proper-handwashing-6-steps.html",
    image: "",
  },
  {
    id: "oatmeal-types-easy-breakfast",
    title: "오트밀 종류와 간단한 아침 조리법 (물·우유 비율, 롤드·스틸컷 차이)",
    summary:
      "아침을 자주 거르던 사람이 오트밀로 바꾸며 알게 된 종류별 차이, 전자레인지·오버나이트 조리법, 물과 우유 비율, 토핑 요령을 정리했습니다.",
    category: "food",
    date: "2026-12-09",
    url: "/posts/oatmeal-types-easy-breakfast.html",
    image: "",
  },
  {
    id: "iron-deficiency-anemia-foods",
    title: "빈혈 증상과 철분 많은 음식, 영양제 먹을 때 주의할 점",
    summary:
      "자주 어지럽고 쉽게 피곤한 가족을 보며 정리한 철분 부족(빈혈)의 흔한 증상, 철분이 많은 음식과 흡수를 돕는 법, 영양제를 먹을 때 알아 둘 점입니다.",
    category: "disease",
    date: "2026-12-09",
    url: "/posts/iron-deficiency-anemia-foods.html",
    image: "",
  },
  {
    id: "humidifier-use-and-cleaning",
    title: "가습기 올바른 사용법과 청소 주기 (겨울 실내 습도 관리)",
    summary:
      "겨울철 건조함 때문에 가습기를 쓰는 집을 위해, 적정 습도와 가습기 종류별 차이, 매일 물 갈기·주기적 세척 같은 위생 관리법과 과습 주의점을 정리했습니다.",
    category: "life",
    date: "2026-12-09",
    url: "/posts/humidifier-use-and-cleaning.html",
    image: "",
  },
  {
    id: "health-checkup-fasting-guide",
    title: "건강검진 전날 주의사항과 공복 시간 (물·커피·약은 되나)",
    summary:
      "첫 직장 건강검진을 앞두고 헷갈리는 공복 시간, 물·커피·약·흡연을 해도 되는지, 전날 피해야 할 음식과 운동을 검진기관 안내 기준으로 정리했습니다.",
    category: "info",
    date: "2026-12-09",
    url: "/posts/health-checkup-fasting-guide.html",
    image: "",
  },
  {
    id: "forward-head-neck-stretch-office",
    title: "거북목 완화 스트레칭, 목·어깨 뭉침 푸는 5분 루틴 (사무직)",
    summary:
      "재택·사무로 하루 종일 모니터를 보는 사람이 목과 어깨가 뻐근할 때 자리에서 바로 하는 5분 스트레칭과 자세·환경 교정 포인트를 정리했습니다.",
    category: "exercise",
    date: "2026-12-09",
    url: "/posts/forward-head-neck-stretch-office.html",
    image: "",
  },
  {
    id: "diet-lunch-eating-out-choices",
    title: "다이어트 중 점심 외식 메뉴 고르는 법 (한식·분식·면류 요령)",
    summary:
      "매일 점심을 밖에서 사 먹는 직장인이 다이어트 중 메뉴를 고를 때 쓰는 기준과, 한식·분식·면류·고깃집별 현실적인 선택 요령, 덜어 먹는 법을 정리했습니다.",
    category: "diet",
    date: "2026-12-09",
    url: "/posts/diet-lunch-eating-out-choices.html",
    image: "",
  },
  {
    id: "daily-protein-intake-per-weight",
    title: "단백질 하루 얼마나? 체중별 권장량과 끼니 나눠 먹기",
    summary:
      "운동을 시작하며 단백질을 챙기려는 사람을 위해, 체중을 기준으로 하루 단백질 양을 가늠하는 법과 끼니에 나눠 먹는 요령, 식품별 대략치, 흔한 오해를 정리했습니다.",
    category: "diet",
    date: "2026-12-08",
    url: "/posts/daily-protein-intake-per-weight.html",
    image: "",
  },
  {
    id: "beginner-core-deadbug-birddog",
    title: "허리 안 아픈 코어 운동 초보 루틴, 데드버그·버드독 바른 자세",
    summary:
      "윗몸일으키기로 허리만 아팠던 사람을 위해, 허리에 무리가 덜 가는 코어 운동 데드버그·버드독·플랭크의 바른 자세와 초보 횟수, 주의점을 정리했습니다.",
    category: "exercise",
    date: "2026-12-08",
    url: "/posts/beginner-core-deadbug-birddog.html",
    image: "",
  },
  {
    id: "acid-reflux-symptoms-lifestyle",
    title: "역류성 식도염 증상과 생활습관 교정 (눕기 전 음식·자세)",
    summary:
      "야근과 야식이 잦아 속쓰림을 달고 사는 사람을 위해, 역류성 식도염의 흔한 증상과 식사·수면 자세 교정법, 그리고 병원에 가 봐야 하는 경고 신호를 정리했습니다.",
    category: "disease",
    date: "2026-12-08",
    url: "/posts/acid-reflux-symptoms-lifestyle.html",
    image: "",
  },
  {
    id: "tofu-storage-after-opening",
    title: "두부 개봉 후 보관법과 상한 두부 구별법 (물에 담가 며칠까지)",
    summary:
      "두부를 한 모 다 못 쓰고 남겼을 때 물에 담가 보관하는 법, 냉동 두부 활용, 상했는지 냄새·촉감으로 구별하는 법을 자취 기준으로 정리했습니다.",
    category: "food",
    date: "2026-12-08",
    url: "/posts/tofu-storage-after-opening.html",
    image: "",
  },
  {
    id: "christmas-cake-nutrition-label",
    title: "크리스마스 케이크 칼로리·당류, 한 조각 영양성분표로 계산하는 법 (생크림·초코)",
    summary:
      "케이크를 미리 예약하는 직장인이 영양성분표로 한 조각 열량·당류를 계산하는 순서와 케이크 종류별로 먼저 볼 칸을 정리했어요.",
    category: "food",
    date: "2026-12-07",
    url: "/posts/christmas-cake-nutrition-label.html",
    image: "/img/christmas-cake-nutrition-label-1.jpg",
  },
  {
    id: "christmas-tree-allergy",
    title: "크리스마스 트리 알레르기 줄이는 법 (생나무 곰팡이·장식 먼지 체크리스트)",
    summary:
      "트리 알레르기는 나무보다 곰팡이와 먼지 탓인 경우가 많아요. 비염 아이를 키우는 아빠가 생나무·조화 트리 관리법을 체크리스트로 정리했습니다.",
    category: "info",
    date: "2026-12-07",
    url: "/posts/christmas-tree-allergy.html",
    image: "/img/christmas-tree-allergy-1.jpg",
  },
  {
    id: "leg-stretch-before-long-walk",
    title: "크리스마스 마켓 가기 전 5분 하체 스트레칭 (오래 걷고 서 있는 날)",
    summary:
      "오래 걷는 날 나가기 전엔 움직이며 데우는 5분 동작, 다녀와선 30초 스트레칭. 주말마다 마켓 다니는 커플의 하체 루틴입니다.",
    category: "exercise",
    date: "2026-12-07",
    url: "/posts/leg-stretch-before-long-walk.html",
    image: "/img/leg-stretch-before-long-walk-1.jpg",
  },
  {
    id: "frostbite-chilblains-first-aid",
    title: "동상과 동창 구별법, 겨울 산행·캠핑에서 손발이 얼었을 때 응급 처치",
    summary:
      "겨울 산행·캠핑 동호회에서 실제로 쓰는 기준으로 동상과 동창의 차이, 손발이 얼었을 때 처치 순서를 정리했습니다.",
    category: "disease",
    date: "2026-12-07",
    url: "/posts/frostbite-chilblains-first-aid.html",
    image: "/img/frostbite-chilblains-first-aid-1.jpg",
  },
  {
    id: "water-weight-after-binge",
    title: "폭식 다음 날 체중 2kg 증가, 지방일까 수분일까 (연휴 뒤 3일 관리법)",
    summary:
      "체중계 숫자에 예민한 직장인이 폭식 다음 날 늘어난 2kg의 정체를 따져 보고, 연휴 뒤 3일 동안 지킨 식사·물·걷기 순서와 병원에 가야 할 붓기 신호를 정리했습니다.",
    category: "diet",
    date: "2026-12-07",
    url: "/posts/water-weight-after-binge.html",
    image: "/img/water-weight-after-binge-1.jpg",
  },
  {
    id: "christmas-lights-fire-safety",
    title: "트리 전구 화재 예방 체크리스트: 멀티탭 용량·전선 발열 점검법",
    summary:
      "해마다 큰 트리를 꾸미는 집에서 쓰는 전구·멀티탭 점검 체크리스트. 용량 계산법과 전선 관리, 끄는 습관까지 담았어요.",
    category: "life",
    date: "2026-12-07",
    url: "/posts/christmas-lights-fire-safety.html",
    image: "/img/christmas-lights-fire-safety-1.jpg",
  },
  {
    id: "strawberry-cream-cake-storage",
    title: "딸기 생크림 케이크 보관법, 냉장 며칠까지 괜찮을까 (남은 케이크·딸기 세척)",
    summary:
      "해마다 케이크를 반쯤 남기는 네 식구 엄마가 받은 날·다음 날·셋째 날에 하는 보관 순서와 딸기 세척법을 적었어요.",
    category: "food",
    date: "2026-12-07",
    url: "/posts/strawberry-cream-cake-storage.html",
    image: "/img/strawberry-cream-cake-storage-1.jpg",
  },
  {
    id: "holiday-open-hospital-pharmacy",
    title: "크리스마스 연휴 문 연 병원·약국 찾는 법 (응급의료포털·휴일지킴이약국)",
    summary:
      "연휴 밤 아이 열 때문에 헤매 본 엄마가 정리한 문 연 병원·약국 찾는 순서. 119가 먼저인 신호부터 약만 필요할 때까지 단계별로 담았어요.",
    category: "info",
    date: "2026-12-07",
    url: "/posts/holiday-open-hospital-pharmacy.html",
    image: "/img/holiday-open-hospital-pharmacy-1.jpg",
  },
  {
    id: "icy-road-walking-balance",
    title: "빙판길 안 넘어지게 걷는 법과 집에서 하는 균형 운동 3가지",
    summary:
      "보폭 줄이기, 주머니에서 손 빼기, 펭귄 걸음. 출근길에 넘어져 본 직장인이 정리한 빙판길 체크리스트와 집에서 하는 균형 운동 3가지.",
    category: "exercise",
    date: "2026-12-07",
    url: "/posts/icy-road-walking-balance.html",
    image: "/img/icy-road-walking-balance-1.jpg",
  },
  {
    id: "chest-pain-after-overeating",
    title: "과식 뒤 가슴 통증, 체한 걸까 심장일까 (119 불러야 할 신호)",
    summary:
      "체한 것 같은 가슴 통증이 심장 신호일 수 있는 경우와 119를 불러야 하는 기준을, 아버지를 모시는 딸의 경험으로 정리했습니다.",
    category: "disease",
    date: "2026-12-07",
    url: "/posts/chest-pain-after-overeating.html",
    image: "/img/chest-pain-after-overeating-1.jpg",
  },
  {
    id: "buffet-plate-order",
    title: "뷔페 덜 먹는 접시 순서, 연말 호텔 뷔페 1~4접시 담는 법",
    summary:
      "가족 행사로 뷔페를 자주 가는 40대가 정착한 접시 순서. 한 바퀴 둘러보기부터 1~4접시 담는 법, 디저트 고르는 요령, 위생 체크를 표로 정리했습니다.",
    category: "diet",
    date: "2026-12-07",
    url: "/posts/buffet-plate-order.html",
    image: "/img/buffet-plate-order-1.jpg",
  },
  {
    id: "christmas-market-winter-outfit",
    title: "크리스마스 마켓 옷차림 준비물 체크리스트: 겹쳐 입기·발 시림 줄이는 법",
    summary:
      "지방 크리스마스 마켓에서 발 시려 고생한 뒤 다시 짠 방한 옷차림과 준비물 체크리스트예요. 3겹 입기와 신발·양말 고르는 법을 담았어요.",
    category: "life",
    date: "2026-12-07",
    url: "/posts/christmas-market-winter-outfit.html",
    image: "/img/christmas-market-winter-outfit-1.jpg",
  },
  {
    id: "mulled-wine-alcohol",
    title: "뱅쇼 알코올, 끓이면 다 날아갈까? 아이·운전 전에 마시면 안 되는 이유",
    summary:
      "연말 모임마다 뱅쇼를 끓이는 30대가 끓이는 시간별로 남는 알코올과, 아이·운전자·임신부를 위해 냄비를 따로 쓰는 이유를 정리했어요.",
    category: "food",
    date: "2026-12-07",
    url: "/posts/mulled-wine-alcohol.html",
    image: "/img/mulled-wine-alcohol-1.jpg",
  },
  {
    id: "toy-safety-button-battery",
    title: "아이 장난감 선물 안전 확인법 (KC마크·단추형 건전지·자석 체크리스트)",
    summary:
      "조카 선물을 고르며 만든 장난감 안전 체크리스트. KC마크 조회, 단추형 건전지 덮개, 자석 장난감, 삼켰을 때 대처까지 담았어요.",
    category: "info",
    date: "2026-12-07",
    url: "/posts/toy-safety-button-battery.html",
    image: "/img/toy-safety-button-battery-1.jpg",
  },
  {
    id: "holiday-home-workout-20min",
    title: "연휴 집콕 홈트 20분 루틴 (층간소음 없는 맨몸 운동 시간표)",
    summary:
      "점프 없이 스쿼트·벽 팔굽혀펴기·엉덩이 들기·플랭크를 3바퀴. 연휴에 헬스장이 쉬어 집에서 운동한 사람의 20분 시간표입니다.",
    category: "exercise",
    date: "2026-12-07",
    url: "/posts/holiday-home-workout-20min.html",
    image: "/img/holiday-home-workout-20min-1.jpg",
  },
  {
    id: "holiday-heart-syndrome",
    title: "홀리데이 하트 증후군, 연말 과음 뒤 가슴 두근거림이 위험한 경우",
    summary:
      "회식 다음 날 두근거림이 숙취인지 부정맥 신호인지, 영업직 40대가 겪은 일과 함께 응급 신호와 진료 시점을 문답으로 정리했습니다.",
    category: "disease",
    date: "2026-12-07",
    url: "/posts/holiday-heart-syndrome.html",
    image: "/img/holiday-heart-syndrome-1.jpg",
  },
  {
    id: "lighter-christmas-party-menu",
    title: "크리스마스 홈파티 열량 줄이는 대체 재료 (생크림 대신 그릭요거트)",
    summary:
      "첫 홈파티를 연 신혼부부가 생크림·마요네즈·기름을 절반만 바꿔 본 기록. 원래 재료와 대체 재료의 열량 비교표, 메뉴별 요령, 상차림 안전 수칙을 정리했습니다.",
    category: "diet",
    date: "2026-12-07",
    url: "/posts/lighter-christmas-party-menu.html",
    image: "/img/lighter-christmas-party-menu-1.jpg",
  },
  {
    id: "holiday-leftovers-storage",
    title: "남은 파티 음식 보관 기간 표: 냉장 며칠·냉동 몇 달, 다시 데우는 법",
    summary:
      "파티 다음 날 냉장고 앞에서 고민될 때 보는 음식별 냉장·냉동 보관 기간 표와 다시 데우는 요령, 버려야 할 기준이에요.",
    category: "life",
    date: "2026-12-07",
    url: "/posts/holiday-leftovers-storage.html",
    image: "/img/holiday-leftovers-storage-1.jpg",
  },
  {
    id: "stollen-panettone-portion",
    title: "슈톨렌·파네토네 한 조각 적당한 양과 보관법 (두께 대신 무게로 보기)",
    summary:
      "홈베이킹 5년 차가 슈톨렌과 파네토네의 차이, 한 조각을 무게로 가늠하는 법, 빵별로 다른 보관 요령을 정리했어요.",
    category: "food",
    date: "2026-12-07",
    url: "/posts/stollen-panettone-portion.html",
    image: "/img/stollen-panettone-portion-1.jpg",
  },
  {
    id: "food-allergen-label-check",
    title: "알레르기 유발물질 표시 읽는 법, 케이크·과자 22종 확인표 (아이 파티 간식)",
    summary:
      "어린이집 파티 간식 담당이 정리한 알레르기 표시 읽는 법. 표시 대상 22종 표와 포장 없는 케이크 확인 요령, 응급 신호까지 담았어요.",
    category: "info",
    date: "2026-12-07",
    url: "/posts/food-allergen-label-check.html",
    image: "/img/food-allergen-label-check-1.jpg",
  },
  {
    id: "gaming-thumb-wrist-stretch",
    title: "게임기 오래 잡은 날 엄지·손목 스트레칭 (쉬는 간격까지)",
    summary:
      "1시간마다 손 놓기, 2시간마다 일어나기. 새 게임기를 선물 받고 엄지가 시큰했던 30대의 쉬는 간격과 5단계 손 스트레칭.",
    category: "exercise",
    date: "2026-12-07",
    url: "/posts/gaming-thumb-wrist-stretch.html",
    image: "/img/gaming-thumb-wrist-stretch-1.jpg",
  },
  {
    id: "vasovagal-syncope-standing",
    title: "오래 서 있다 핑 도는 어지럼, 미주신경성 실신 전조와 대처 (줄 서기·공연장)",
    summary:
      "크리스마스 마켓 줄에서 쓰러질 뻔한 20대의 경험으로, 미주신경성 실신 전조 신호와 쓰러지기 전 1분 대처를 단계별로 정리했습니다.",
    category: "disease",
    date: "2026-12-07",
    url: "/posts/vasovagal-syncope-standing.html",
    image: "/img/vasovagal-syncope-standing-1.jpg",
  },
  {
    id: "homemade-low-sodium-sauce",
    title: "저염 스테이크 소스·파스타 소스 만들기 (자취생 1인분 배합표)",
    summary:
      "1인 가구 자취생이 시판 소스 대신 정착한 저염 소스 배합. 스테이크·토마토·오일·요거트 소스 1인분 배합표와 라벨 읽는 법, 보관 주의점을 담았습니다.",
    category: "diet",
    date: "2026-12-07",
    url: "/posts/homemade-low-sodium-sauce.html",
    image: "/img/homemade-low-sodium-sauce-1.jpg",
  },
  {
    id: "gift-wrapping-recycling",
    title: "선물 포장재 분리배출 표: 반짝이 포장지·리본·아이스팩·스티로폼 버리는 법",
    summary:
      "크리스마스 다음 날 쌓인 포장지·리본·아이스팩·스티로폼을 품목별로 어디에 버리는지 표로 정리했어요. 분리수거 당번의 실전 기록이에요.",
    category: "life",
    date: "2026-12-07",
    url: "/posts/gift-wrapping-recycling.html",
    image: "/img/gift-wrapping-recycling-1.jpg",
  },
  {
    id: "steak-doneness-safe-thawing",
    title: "스테이크 굽기 정도별 속 온도와 냉동 소고기 안전 해동법 (처음 굽는 사람용)",
    summary:
      "자취 7년 차가 처음 스테이크를 구우며 정리한 냉동 소고기 해동 순서, 굽기 정도별 속 온도표, 레스팅과 남은 고기 정리법이에요.",
    category: "food",
    date: "2026-12-07",
    url: "/posts/steak-doneness-safe-thawing.html",
    image: "/img/steak-doneness-safe-thawing-1.jpg",
  },
  {
    id: "smartwatch-health-features",
    title: "스마트워치 건강 기능 활용법, 부모님 심박·수면·심전도 볼 때 주의할 점",
    summary:
      "부모님께 워치를 선물한 아들이 받은 질문들. 심박·수면·심전도 기능을 어디까지 믿을지, 처음 설정과 알림 대처를 FAQ로 묶었어요.",
    category: "info",
    date: "2026-12-07",
    url: "/posts/smartwatch-health-features.html",
    image: "/img/smartwatch-health-features-1.jpg",
  },
  {
    id: "after-long-sitting-hip-stretch",
    title: "허리·골반 스트레칭, 공연·영화 2시간 관람 뒤 푸는 5단계 (로비·집)",
    summary:
      "인터미션엔 일어나 걷고, 로비에서 2가지, 집에서 3가지. 연말 뮤지컬을 챙겨 보는 50대가 정리한 허리·골반 푸는 순서입니다.",
    category: "exercise",
    date: "2026-12-07",
    url: "/posts/after-long-sitting-hip-stretch.html",
    image: "/img/after-long-sitting-hip-stretch-1.jpg",
  },
  {
    id: "acute-pancreatitis-signs",
    title: "급성 췌장염 증상, 과음·기름진 음식 뒤 윗배 통증이 등까지 갈 때",
    summary:
      "송년회 다음 날 윗배 통증으로 웅크린 남편을 보며 정리한, 급성 췌장염 의심 신호와 응급실 기준 체크리스트입니다.",
    category: "disease",
    date: "2026-12-07",
    url: "/posts/acute-pancreatitis-signs.html",
    image: "/img/acute-pancreatitis-signs-1.jpg",
  },
  {
    id: "low-sugar-christmas-cookies",
    title: "크리스마스 쿠키 설탕 줄여 굽는 법 (퍼석하지 않게 식감 살리는 요령)",
    summary:
      "아이와 쿠키를 굽는 아빠가 설탕을 반으로 줄였다 실패한 뒤 찾은 방법. 줄여도 되는 비율, 설탕의 역할, 실패별 수정표와 반죽 전 체크리스트를 담았습니다.",
    category: "diet",
    date: "2026-12-07",
    url: "/posts/low-sugar-christmas-cookies.html",
    image: "/img/low-sugar-christmas-cookies-1.jpg",
  },
  {
    id: "holiday-drowsy-driving",
    title: "장거리 운전 졸음 막는 법: 크리스마스 가족 여행 출발 전부터 쉼터까지",
    summary:
      "가족 여행 운전대를 잡는 아빠가 정리한 장거리 졸음운전 예방법. 출발 전, 달리는 동안, 쉼터에서 할 일을 단계별로 담았어요.",
    category: "life",
    date: "2026-12-07",
    url: "/posts/holiday-drowsy-driving.html",
    image: "/img/holiday-drowsy-driving-1.jpg",
  },
  {
    id: "shingles-early-symptoms",
    title: "대상포진 초기 증상과 예방접종 정보 (발진 전에 오는 통증 신호)",
    summary:
      "아버지의 대상포진을 곁에서 지켜본 자녀가 초기 신호를 놓친 경험, 간병하며 챙긴 것들, 예방접종 전에 알아 둘 내용을 담았습니다.",
    category: "disease",
    date: "2026-11-25",
    url: "/posts/shingles-early-symptoms.html",
    image: "/img/shingles-early-symptoms-1.jpg",
  },
  {
    id: "radish-mu-benefits",
    title: "겨울 무 효능과 무청·시래기 알뜰 활용법 (부위별 맛과 보관법)",
    summary:
      "무 한 개를 윗동부터 무청까지 버리는 곳 없이 쓰는 살림 요령. 생으로 먹을 때와 익혀 먹을 때의 차이, 시래기 만들기, 보관법을 담았습니다.",
    category: "food",
    date: "2026-11-25",
    url: "/posts/radish-mu-benefits.html",
    image: "/img/radish-mu-benefits-1.jpg",
  },
  {
    id: "year-end-party-weight",
    title: "연말 모임 많을 때 체중 관리법 (송년회 술·안주 고르는 요령)",
    summary:
      "송년회 일정이 줄줄이 잡힌 직장인이 모임은 다 가면서도 1월 체중계 앞에서 덜 놀라기 위해 쓰는 방법들입니다.",
    category: "diet",
    date: "2026-11-25",
    url: "/posts/year-end-party-weight.html",
    image: "/img/year-end-party-weight-1.jpg",
  },
  {
    id: "carbon-monoxide-safety",
    title: "겨울 캠핑 일산화탄소 중독 예방과 초기 증상 (텐트 난로 주의)",
    summary:
      "겨울 캠핑을 다니는 동호회 선배가 후배들에게 꼭 전하고 싶은 일산화탄소 안전 수칙과 이상할 때 대처하는 순서입니다.",
    category: "life",
    date: "2026-11-25",
    url: "/posts/carbon-monoxide-safety.html",
    image: "/img/carbon-monoxide-safety-1.jpg",
  },
  {
    id: "daily-steps-walking",
    title: "하루 걷기 몇 보가 적당할까? 만 보의 유래와 현실적인 목표 세우기",
    summary:
      "운동을 계속 미루다 걷기부터 시작한 40대의 기록. 만 보 강박을 내려놓고 내 걸음 수에서 조금씩 늘려 간 방법과 자세 점검법을 담았습니다.",
    category: "exercise",
    date: "2026-11-25",
    url: "/posts/daily-steps-walking.html",
    image: "/img/daily-steps-walking-1.jpg",
  },
  {
    id: "angular-cheilitis-care",
    title: "입꼬리 갈라짐 원인과 빨리 낫게 관리하는 법 (구각염 병원 갈 때)",
    summary:
      "해마다 입꼬리 갈라짐으로 고생한 30대가 원인을 하나씩 따져 보며 바꾼 생활 습관과, 결국 피부과에서 알게 된 것들을 적었습니다.",
    category: "info",
    date: "2026-11-25",
    url: "/posts/angular-cheilitis-care.html",
    image: "/img/angular-cheilitis-care-1.jpg",
  },
  {
    id: "yuja-tea-benefits",
    title: "유자차 효능과 당 걱정 줄이는 법 (유자청 한 잔 양 조절)",
    summary:
      "부모님께 유자차를 챙기는 딸이 설탕 걱정을 덜며 유자 향을 즐기는 방법, 한 잔 양 조절과 껍질 세척법을 적었습니다.",
    category: "food",
    date: "2026-11-25",
    url: "/posts/yuja-tea-benefits.html",
    image: "/img/yuja-tea-benefits-1.jpg",
  },
  {
    id: "bells-palsy-vs-stroke",
    title: "안면마비(구안와사) 초기 증상, 뇌졸중과 구별해야 하는 이유",
    summary:
      "아버지가 갑자기 안면마비를 겪어 응급실에 갔던 날을 돌아보며, 구안와사와 뇌졸중을 집에서 판단하면 안 되는 이유를 정리했습니다.",
    category: "disease",
    date: "2026-11-25",
    url: "/posts/bells-palsy-vs-stroke.html",
    image: "/img/bells-palsy-vs-stroke-1.jpg",
  },
  {
    id: "winter-ventilation-guide",
    title: "겨울철 환기 하루 몇 번, 몇 분이 좋을까? 실내 공기 관리법",
    summary:
      "어린아이 키우는 아빠가 겨울마다 고민하던 환기 횟수와 시간, 요리 후와 미세먼지 심한 날, 난방기기 쓸 때의 실내 공기 관리법을 적었어요.",
    category: "life",
    date: "2026-11-25",
    url: "/posts/winter-ventilation-guide.html",
    image: "/img/winter-ventilation-guide-1.jpg",
  },
  {
    id: "intermittent-fasting-16-8",
    title: "간헐적 단식 16:8 하는 법과 하면 안 되는 사람 (3주 실천 후기)",
    summary:
      "16:8 간헐적 단식을 3주간 해 보며 겪은 배고픔, 회식, 폭식 반동까지 숨김없이 적고, 시작 전에 꼭 확인해야 할 주의 대상을 담았습니다.",
    category: "diet",
    date: "2026-11-25",
    url: "/posts/intermittent-fasting-16-8.html",
    image: "/img/intermittent-fasting-16-8-1.jpg",
  },
  {
    id: "stair-climbing-exercise",
    title: "계단 오르기 운동 효과와 무릎 덜 아프게 오르는 법 (15층 계단 도전기)",
    summary:
      "아파트 15층에 사는 40대 직장인이 퇴근길 엘리베이터 대신 계단을 택하며 알게 된 운동 효과와 무릎 부담 줄이는 요령이에요.",
    category: "exercise",
    date: "2026-11-25",
    url: "/posts/stair-climbing-exercise.html",
    image: "/img/stair-climbing-exercise-1.jpg",
  },
  {
    id: "night-leg-cramps",
    title: "자다가 다리에 쥐 나는 이유와 바로 푸는 법 (종아리 경련)",
    summary:
      "새벽마다 종아리 쥐로 깨던 어머니 곁에서 익힌 바로 푸는 동작과 자기 전 예방 습관, 병원에 가야 할 때를 적었어요.",
    category: "info",
    date: "2026-11-25",
    url: "/posts/night-leg-cramps.html",
    image: "/img/night-leg-cramps-1.jpg",
  },
  {
    id: "sweet-pumpkin-benefits",
    title: "단호박 효능과 칼로리, 전자레인지로 쉽게 손질하는 법 (껍질째 먹기)",
    summary:
      "다이어트 도시락에 단호박을 넣기 시작하며 알게 된 영양 성분과 밥·고구마 칼로리 비교, 전자레인지 손질 순서를 담았어요.",
    category: "food",
    date: "2026-11-25",
    url: "/posts/sweet-pumpkin-benefits.html",
    image: "/img/sweet-pumpkin-benefits-1.jpg",
  },
  {
    id: "cystitis-recurrence-prevention",
    title: "방광염 증상과 재발 막는 생활습관 (세 번 재발해 보고 바꾼 것)",
    summary:
      "방광염이 1년에 세 번 찾아와 고생한 30대 여성이 증상 알아차리는 법, 재발을 줄이려고 바꾼 습관, 바로 병원에 가야 할 신호를 적었어요.",
    category: "disease",
    date: "2026-11-25",
    url: "/posts/cystitis-recurrence-prevention.html",
    image: "/img/cystitis-recurrence-prevention-1.jpg",
  },
  {
    id: "bedding-wash-dust-mites",
    title: "이불 빨래 주기와 집먼지진드기 줄이는 법 (비염 아이 침구 관리)",
    summary:
      "아이 비염 때문에 시작한 이불 빨래 루틴. 품목별 세탁 주기와 온수 세탁, 건조, 매트리스 관리까지 우리 집에서 해 본 방법을 담았습니다.",
    category: "life",
    date: "2026-11-25",
    url: "/posts/bedding-wash-dust-mites.html",
    image: "/img/bedding-wash-dust-mites-1.jpg",
  },
  {
    id: "weight-loss-plateau",
    title: "다이어트 정체기 이유와 넘기는 방법 (3주 멈춘 체중계 앞에서)",
    summary:
      "체중계 숫자가 3주 동안 꿈쩍 않던 시기를 지나 본 사람이, 정체기가 오는 이유와 조급해지지 않고 넘기는 방법을 차분히 적었어요.",
    category: "diet",
    date: "2026-11-25",
    url: "/posts/weight-loss-plateau.html",
    image: "/img/weight-loss-plateau-1.jpg",
  },
  {
    id: "squat-correct-form",
    title: "스쿼트 바른 자세, 무릎이 발끝을 넘어가도 될까? (초보 체크포인트)",
    summary:
      "헬스 1년 차가 처음에 틀렸던 스쿼트 자세를 고친 과정과, 무릎이 발끝을 넘는 문제를 어떻게 봐야 하는지 적었습니다.",
    category: "exercise",
    date: "2026-11-25",
    url: "/posts/squat-correct-form.html",
    image: "/img/squat-correct-form-1.jpg",
  },
  {
    id: "tinnitus-ringing-ears",
    title: "귀에서 삐 소리, 이명 원인과 병원 가야 할 때 (돌발성 난청 구별)",
    summary:
      "이명이 생겼을 때 지켜봐도 되는 경우와 서둘러 진료받아야 하는 경우를 자주 묻는 질문 순서대로 정리했습니다.",
    category: "info",
    date: "2026-11-25",
    url: "/posts/tinnitus-ringing-ears.html",
    image: "/img/tinnitus-ringing-ears-1.jpg",
  },
  {
    id: "lotus-root-benefits",
    title: "연근 효능과 손질법, 갈변 막는 법 (자취생 첫 연근 요리)",
    summary:
      "처음 연근을 사 본 자취생이 손질하며 겪은 시행착오와 갈변 막는 식초물, 조림·전·칩 활용법, 보관 요령을 적었습니다.",
    category: "food",
    date: "2026-11-25",
    url: "/posts/lotus-root-benefits.html",
    image: "/img/lotus-root-benefits-1.jpg",
  },
  {
    id: "varicose-veins-early-signs",
    title: "하지정맥류 초기 증상과 관리법 (오래 서서 일하는 분이라면)",
    summary:
      "매장과 미용실에서 하루 종일 서 있는 사람들이 알아 둘 하지정맥류 초기 증상과 근무 중·퇴근 후 관리법이에요.",
    category: "disease",
    date: "2026-11-25",
    url: "/posts/varicose-veins-early-signs.html",
    image: "/img/varicose-veins-early-signs-1.jpg",
  },
  {
    id: "toothbrush-replacement",
    title: "칫솔 교체 주기와 위생적인 보관법 (전동칫솔 헤드까지)",
    summary:
      "칫솔 교체 날짜를 잊지 않는 요령과 젖은 칫솔을 위생적으로 말리고 보관하는 방법, 전동칫솔 헤드 관리까지 간단히 정리했어요.",
    category: "life",
    date: "2026-11-25",
    url: "/posts/toothbrush-replacement.html",
    image: "/img/toothbrush-replacement-1.jpg",
  },
  {
    id: "stop-late-night-snacking",
    title: "야식 끊는 법, 밤에 배고플 때 대처하는 현실적인 방법",
    summary:
      "저녁을 굶다 밤마다 배달앱 앞에서 무너지던 자취 직장인이 야식을 줄이면서 효과를 본 현실적인 습관들을 정리했어요.",
    category: "diet",
    date: "2026-11-25",
    url: "/posts/stop-late-night-snacking.html",
    image: "/img/stop-late-night-snacking-1.jpg",
  },
  {
    id: "plank-correct-form",
    title: "플랭크 올바른 자세와 초보 목표 시간 (무릎 플랭크부터)",
    summary:
      "버티는 시간보다 자세가 먼저인 이유와 흔한 실수 고치는 법, 초보용 세트 구성과 무릎 플랭크를 친구에게 설명하듯 담았어요.",
    category: "exercise",
    date: "2026-11-25",
    url: "/posts/plank-correct-form.html",
    image: "/img/plank-correct-form-1.jpg",
  },
  {
    id: "eyelid-twitching-causes",
    title: "눈 떨림 원인과 멈추는 방법, 마그네슘 부족 때문일까?",
    summary:
      "마감 주간 새벽에 눈꺼풀이 파르르 떨린 경험에서 출발해 흔한 원인, 마그네슘 이야기의 실제 근거, 병원에 가 봐야 할 때를 담았어요.",
    category: "info",
    date: "2026-11-25",
    url: "/posts/eyelid-twitching-causes.html",
    image: "/img/eyelid-twitching-causes-1.jpg",
  },
];

/* 전역 노출 */
window.CATEGORIES = CATEGORIES;
window.NAV_ORDER = NAV_ORDER;
window.POSTS = POSTS;
