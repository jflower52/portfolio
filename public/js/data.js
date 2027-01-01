/* ==========================================
   [DATA] 포트폴리오 프로젝트 데이터 목록
   ------------------------------------------
   - id         : 프로젝트 고유 식별 번호
   - title      : 프로젝트 명칭
   - desc       : 카드 오버레이용 한 줄 요약 설명
   - summary    : 상세 모달용 프로젝트 소개 (\n으로 줄바꿈, 생략 시 숨김)
   - highlights : 상세 모달용 주요 작업 목록 (summary와 함께 사용)
   - type       : 분류 기준 ("team": 팀 프로젝트 | "single": 개인 프로젝트)
   - duration   : 제작 기간
   - role       : 담당 역할
   - tags       : 사용 기술 스택 배열
   - github     : GitHub 저장소 URL
   - deploy     : 배포 사이트 URL (없을 시 빈 문자열)
   - download   : 설치 파일(APK 등) 다운로드 URL
   - thumbVideo : 목록 카드 전용 자동재생 영상 경로 (생략 시 이미지 사용)
   - thumbImage : 목록 카드 전용 썸네일 경로 (생략 시 image 사용)
   - image      : 대표 이미지 경로 (모달 및 기본 썸네일)
   - video      : 시연 영상 경로 (존재 시 모달에서 최우선 자동재생)
   - report     : 결과 보고서/발표자료 경로 (단일 문자열 또는 다중 객체 배열)
   - color      : 카드 테마 그라데이션 색상 배열
========================================== */
export const PROJECTS = [
  // 1. ESSAINE (2026.12.14 ~ 2026.12.31)
  {
    id: 10,
    title: "ESSAINE",
    desc: "주문부터 관리자 화면까지 동작하는 여성복 쇼핑몰 데모",
    summary:
      "장바구니부터 주문, 관리자 화면까지 동작하는 여성복 쇼핑몰입니다.\n관리자가 바꾼 내용은 쇼핑몰 화면에 바로 반영됩니다.",
    highlights: [
      "결제 버튼을 빠르게 두 번 누르면 주문이 중복되고 적립금이 마이너스가 되던 버그를 고치고, 재발을 막는 테스트를 추가했습니다.",
      "상품 링크를 메신저에 공유할 때 미리보기가 뜨도록, 빌드할 때 주소 50개의 HTML을 미리 만들었습니다.",
      "휴대폰에서 화면이 밀리는 정도(CLS)를 0.14~0.18에서 0.01 이하로 줄였습니다.",
      "자동 테스트 45개를 모두 통과해야 배포되도록 구성했습니다.",
    ],
    type: "single",
    duration: "2026.12.14 ~ 2026.12.31",
    role: "개인 프로젝트 (전체 개발)",
    tags: ["React", "TypeScript", "React Router", "Vite", "Vitest", "CSS"],
    github: "https://github.com/jflower52/essaine",
    deploy: "https://jflower52.github.io/essaine/",
    download: "",
    image: "img/essaine.jpg",
    video: "",
    report: "",
    color: ["#fff2e6", "#fff8f0"],
  },
  // 2. 던데이 (2026.09.24 ~ 2026.09.26)
  {
    id: 4,
    title: "던데이",
    desc: "일정 관리 프로그램",
    summary:
      "할 일과 일정을 달력으로 관리하는 앱입니다.\n웹과 Android 앱에서 같은 일정을 볼 수 있습니다.",
    highlights: [
      "Google 로그인과 Firestore를 연결해 기기 간에 일정이 실시간으로 동기화되도록 했습니다.",
      "Capacitor로 웹을 Android 앱으로 만들고 APK로 배포했습니다.",
      "오늘 할 일을 보여주는 Android 홈 화면 위젯을 만들었습니다.",
      "달력, D-Day, 분류, 검색, 다크 모드를 React와 Zustand로 구현했습니다.",
    ],
    type: "single",
    duration: "2026.09.24 ~ 2026.09.26",
    role: "개인 프로젝트 (전체 개발)",
    tags: [
      "React",
      "CSS",
      "JavaScript",
      "Node.js",
      "Visual Studio Code",
      "Android Studio",
    ],
    github: "https://github.com/jflower52/todolist",
    deploy: "https://todolist-ohj.web.app",
    download:
      "https://github.com/jflower52/DoneDay_APK/releases/download/v1.0.0/doneday.apk",
    thumbImage: "img/doneday1.png",
    image: "img/doneday2.png",
    video: "",
    report: "",
    color: ["#fff2e6", "#fff8f0"],
  },
  // 3. 오늘 한 빵 (2025.07.01 ~ 2025.07.25)
  {
    id: 2,
    title: "오늘 한 빵",
    desc: "빵집 탐방 스탬프 투어 앱",
    summary:
      "동네 빵집을 찾아다니며 스탬프를 모으는 앱입니다.\nGPS와 바코드로 방문을 인증하면 스탬프와 포인트가 쌓입니다.",
    highlights: [
      "3인 팀의 팀장으로 디자인과 프론트엔드를 맡았습니다.",
      "메인, 빵집 검색, 공지사항, 더보기 화면을 EJS와 CSS로 구현했습니다.",
      "마이페이지, 로그인, 포인트, 리뷰 화면의 스타일을 작성해 앱 전체의 디자인을 맞췄습니다.",
      "팀원과 함께 Figma로 스타일 가이드와 와이어프레임, 프로토타입을 만들었습니다.",
    ],
    type: "team",
    duration: "2025.07.01 ~ 2025.07.25",
    role: "디자인, 프론트엔드",
    tags: [
      "Figma",
      "Photoshop",
      "Visual Studio Code",
      "Android Studio",
      "Kotlin",
      "EJS",
      "Node.js",
      "MySQL",
    ],
    github: "https://github.com/orgs/TodayHanBbang/repositories",
    deploy: "https://todayhanbbang.onrender.com/",
    download: "",
    image: "img/todayhanbbang.png",
    video: "video/todayhanbbang.mp4",
    report: "report/todayhanbbang.pptx",
    color: ["#ffeaf6", "#fff2fb"],
  },
  // 4. Good-Ping (2025.06.16 ~ 2025.06.27)
  {
    id: 1,
    title: "Good-Ping",
    desc: "네이버 웹툰 굿즈 리뉴얼 사이트",
    summary:
      "좋아하는 웹툰의 굿즈 소식을 바로 알고 싶어 만든 사이트입니다.\n새 소식을 카카오 알림톡으로 받아볼 수 있습니다.",
    highlights: [
      "3인 팀의 팀장으로 디자인과 프론트엔드를 맡았습니다.",
      "기존 굿즈 사이트를 벤치마킹하고, 팀원과 함께 Figma로 PC·태블릿·모바일 화면을 설계했습니다.",
      "팀원과 함께 React로 화면 크기에 따라 배치가 바뀌는 반응형 화면을 구현했습니다.",
      "기획부터 디자인, 개발, 알림톡 API 연동까지 2주 안에 팀 프로젝트를 완성했습니다.",
    ],
    type: "team",
    duration: "2025.06.16 ~ 2025.06.27",
    role: "프론트엔드, UI 디자인 및 구현",
    tags: ["Figma", "React", "JS", "Node.js", "PostgreSQL"],
    github: "https://github.com/movieStudioTalk/project",
    deploy: "https://good-ping.onrender.com",
    download: "",
    image: "img/goodping.webp",
    video: "video/goodping.mp4",
    report: "report/goodping.pdf",
    color: ["#e3efff", "#f0f5ff"],
  },
  // 5. i-Mon (2025.04.29 ~ 2025.06.11)
  {
    id: 3,
    title: "i-Mon",
    desc: "보안 프로그램 파일 암호화 및 통합 관리자 서버 개발",
    summary:
      "회사 문서를 암호화하고 외부 반출을 관리하는 보안 시스템입니다.\n관리자가 승인한 파일만 암호를 풀어 반출할 수 있습니다.",
    highlights: [
      "4인 팀에서 관리자 페이지의 디자인과 프론트엔드를 맡았습니다.",
      "예약 작업, 부서, 외부 반출, 암호화 환경을 관리하는 화면을 PHP와 CSS로 구현했습니다.",
      "대시보드 화면을 구성하고, 현황을 보여주는 막대 그래프를 다듬었습니다.",
      "팀원과 함께 스타일 가이드와 와이어프레임, 프로토타입을 만들었습니다.",
    ],
    type: "team",
    duration: "2025.04.29 ~ 2025.06.11",
    role: "디자인, 프론트엔드",
    tags: [
      "Figma",
      "PhotoShop",
      "Illustrator",
      "HTML",
      "CSS",
      "JavaScript",
      "PHP",
      "Laravel",
      "MariaDB",
      "C#",
    ],
    github: "https://github.com/CodeNation04/CodeNation",
    deploy: "",
    download: "",
    image: "img/imon.webp",
    video: "video/imon.mp4",
    report: "report/imon.pdf",
    color: ["#e6fff4", "#effff8"],
  },
  // 6. 포켓몬 도감 (2025.04.17 ~ 2025.04.25)
  {
    id: 5,
    title: "포켓몬 도감",
    desc: "포켓몬 도감",
    summary:
      "포켓몬 1,025마리를 한글과 영어로 볼 수 있는 도감입니다.\n카드를 누르면 설명과 키, 몸무게, 타입이 나옵니다.",
    highlights: [
      "PokeAPI에서 30마리씩 불러오는 무한 스크롤을 구현했습니다.",
      "방향키로 고를 수 있는 검색어 자동완성을 만들었습니다.",
      "버튼 하나로 이름과 타입, 설명이 한글과 영어로 바뀌도록 했습니다.",
      "Firebase로 이메일 회원가입과 로그인을 구현했습니다.",
    ],
    type: "single",
    duration: "2025.04.17 ~ 2025.04.25",
    role: "개인 프로젝트 (전체 개발)",
    tags: ["React", "Tailwindcss", "Firebase"],
    github: "https://github.com/jflower52/pokemon",
    deploy: "https://pokemon-d5bca.web.app/",
    download: "",
    image: "img/pokemon.webp",
    video: "",
    report: "",
    color: ["#f2ebff", "#f8f5ff"],
  },
  // 7. ArtB (2025.03.19 ~ 2025.04.02)
  {
    id: 6,
    title: "ArtB",
    desc: "작가님들 커미션, 외주 등 통합 플랫폼",
    summary:
      "웹툰 작가와 의뢰인을 연결하는 커미션 플랫폼의 메인 페이지입니다.\nPC, 태블릿, 모바일 화면에 맞춰 배치가 바뀝니다.",
    highlights: [
      "HTML, CSS, JavaScript로 메인 페이지를 반응형으로 구현했습니다.",
      "Swiper로 자동으로 넘어가는 배너를 만들고, 화면 너비에 따라 보이는 장수를 바꿨습니다.",
      "작은 화면에서는 메뉴가 햄버거 버튼으로 바뀌도록 했습니다.",
    ],
    type: "single",
    duration: "2025.03.19 ~ 2025.04.02",
    role: "개인 프로젝트 (전체 개발)",
    tags: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/jflower52/ArtB",
    deploy: "https://jflower52.github.io/ArtB/",
    download: "",
    thumbImage: "img/artb1.webp",
    image: "img/artb2.png",
    video: "",
    report: "",
    color: ["#e3efff", "#f0f5ff"],
  },
  // 8. 카페 키오스크 (해커톤) (2024.08.21 ~ 2024.08.23)
  {
    id: 7,
    title: "카페 키오스크 (해커톤)",
    desc: "AI챗봇을 이용한 키오스크 개발",
    summary:
      "문장으로 입력한 카페 주문을 알아듣는 AI 주문 챗봇입니다.\n키오스크 주문을 더 쉽게 만들고자 3일간의 해커톤에서 개발했습니다.",
    highlights: [
      "전남대학교 사업단이 주관한 산학연계 해커톤에 4인 팀의 팀원으로 참가해 장려상을 받았습니다.",
      "팀원과 함께 Rasa로 메뉴와 수량을 알아듣고 주문 내역을 정리해 답하는 대화를 구현했습니다.",
      "현장 멘토, 팀원과 긴밀히 소통하고 AI 도구로 디버깅해 짧은 기간 안에 오류를 해결했습니다.",
    ],
    type: "team",
    duration: "2024.08.21 ~ 2024.08.23",
    role: "챗봇 개발",
    tags: ["Visual Studio Code", "Microsoft Visual C++", "Anaconda", "Rasa"],
    github: "",
    deploy: "",
    download: "",
    image: "img/kiosk.png",
    video: "",
    report: "report/kiosk.pptx",
    color: ["#e6fff4", "#effff8"],
  },
  // 9. Emodiary (2024.03.02 ~ 2024.08.20)
  {
    id: 9,
    title: "Emodiary",
    desc: "AI 다이어리 웹 플랫폼 개발",
    summary:
      "일기를 쓰면 AI가 읽고 위로와 피드백을 주는 웹 서비스입니다.\nAI에게 채팅으로 요청해 원하는 페이지로 이동할 수도 있습니다.",
    highlights: [
      "5인 팀의 팀장으로 6개월 동안 졸업 프로젝트를 이끌었습니다.",
      "팀원과 함께 Spring Boot와 JPA, Oracle로 일기 작성, 태그 검색, 캘린더 기능을 만들었습니다.",
      "팀원과 함께 일기를 쓰는 중에도 대화할 수 있는 AI 도우미를 ChatGPT API로 구현했습니다.",
      "팀원과 함께 AWS EC2와 RDS로 서비스를 배포했습니다.",
    ],
    type: "team",
    duration: "2024.03.02 ~ 2024.08.20",
    role: "프론트엔드, 백엔드",
    tags: [
      "HTML",
      "CSS",
      "JS",
      "SpringBoot",
      "Spring Data JPA",
      "ORACLE",
      "Gradle",
      "AWS",
      "ChatGPT",
    ],
    github: "",
    deploy: "",
    download: "",
    thumbVideo: "video/emodiary_thumb.mp4",
    image: "",
    video: "video/emodiary.mp4",
    report: [
      {
        label: "기획서 PPT 보기 및 다운로드",
        file: "report/emodiary_plan.pptx",
      },
      {
        label: "최종발표 PPT 보기 및 다운로드",
        file: "report/emodiary_final.pptx",
      },
      {
        label: "결과보고서 (HWP) 다운로드",
        file: "report/emodiary_report.hwpx",
      },
    ],
    color: ["#f2ebff", "#f8f5ff"],
  },
  // 10. 펫노프 (2023.11.07 ~ 2023.12.04)
  {
    id: 8,
    title: "펫노프",
    desc: "강아지 코 비문(지문)을 활용한 반려견 등록 프로그램",
    summary:
      "강아지 코 무늬(비문)를 활용한 반려견 등록 프로그램입니다.\n칩을 넣지 않는 안전한 등록 방식을 제안합니다.",
    highlights: [
      "5인 팀의 팀장으로 Java 데스크톱 프로그램을 만들어 은상을 받았습니다.",
      "팀원과 함께 로그인, 반려견 등록과 수정, 목격 신고 화면을 데이터베이스와 연결했습니다.",
      "팀원과 함께 OpenCV로 카메라 화면에서 강아지를 찾아 네모 상자로 표시했습니다.",
      "비문 촬영부터 등록, 검색까지 이어지는 서비스 흐름을 기획하고 시연했습니다.",
    ],
    type: "team",
    duration: "2023.11.07 ~ 2023.12.04",
    role: "프론트엔드, 백엔드",
    tags: ["Java Eclipse", "OpenCV", "MariaDB", "MySQL"],
    github: "",
    deploy: "",
    download: "",
    thumbImage: "img/petnof1.png",
    image: "img/petnof2.png",
    video: "",
    report: [
      { label: "PPT (처음) 보기 및 다운로드", file: "report/petnof1.pptx" },
      { label: "PPT (중간) 보기 및 다운로드", file: "report/petnof2.pptx" },
      { label: "PPT (마무리) 보기 및 다운로드", file: "report/petnof3.pptx" },
    ],
    color: ["#fff2e6", "#fff8f0"],
  },
];
