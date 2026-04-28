import { PortfolioData } from './types';

export const INITIAL_DATA: PortfolioData = {
  name: "KWAK JUNGEUN",
  jobTitle: "Multidisciplinary Designer",
  oneLiner: "빠르게 이해하고,\n브랜드와 사용자의 접점을 설계합니다.",
  heroImageUrl: "https://images.unsplash.com/photo-1557683316-973673baf926?q=80&w=2029&auto=format&fit=crop",
  projects: [
    {
      id: "caffeine-gardener",
      title: "Caffeine Gardener",
      subtitle: "카페인 섭취 습관 개선을 위한 공공 브랜딩 프로젝트",
      description: "카페인 과다 섭취 문제를 해결하기 위한 공공 캠페인 브랜딩 및 UX 기획",
      role: "Branding / UX Planning",
      tags: ["Public Branding", "Campaign"],
      images: [
        "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=2070&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1497933322477-941fb439744e?q=80&w=2070&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1442512595331-e89e73853f31?q=80&w=2070&auto=format&fit=crop"
      ],
      category: "impactful",
      order: 1,
      isTeam: true,
      theme: 'light',
      details: {
        overview: "카페인 섭취 습관을 시각화하고 건강한 섭취 문화를 조성하기 위한 공공 디자인 프로젝트입니다.",
        problem: "현대인의 카페인 과다 섭취로 인한 수면 장애 및 불안 증세 증가.",
        approach: "식물 키우기 컨셉을 도입하여 카페인 섭취량을 수분 공급으로 치환.",
        design: "차분한 그린 톤의 컬러 팔레트와 자연 친화적인 모티프 활용.",
        outcome: "사용자 테스트 결과 카페인 인식도 40% 향상.",
        period: "2024.01 - 2024.03"
      }
    },
    {
      id: "fintech-app",
      title: "Swift Pay",
      subtitle: "복잡한 금융 정보를 한눈에 관리하는 핀테크 앱",
      description: "사용자 중심의 직관적인 인터페이스와 효율적인 자산 관리",
      role: "UI/UX Design",
      tags: ["Fintech", "App Design"],
      images: [
        "https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=2070&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop"
      ],
      category: "real-world",
      order: 2,
      isTeam: false,
      theme: 'light',
      details: {
        overview: "초기 사용자도 쉽게 사용할 수 있는 금융 관리 플랫폼입니다.",
        problem: "기존 뱅킹 앱의 복잡한 뎁스와 과도한 정보 노출.",
        approach: "모듈 데이터 시각화와 탭 구조 간소화로 접근성 개선.",
        design: "신뢰감을 주는 딥 블루와 가독성 높은 타이포그래피.",
        outcome: "앱 스토어 평점 4.8 기록, WAU 25% 증가.",
        period: "2023.09 - 2023.12"
      }
    },
    {
      id: "urban-mobility",
      title: "Flow",
      subtitle: "도시 이동 경험을 혁신하는 모빌리티 서비스",
      description: "다양한 이동 수단을 통합하고 최적의 경로를 제안하는 서비스",
      role: "Product Design",
      tags: ["Mobility", "Platform"],
      images: [
        "https://images.unsplash.com/photo-1549490159-8664402b11ac?q=80&w=2070&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=2070&auto=format&fit=crop"
      ],
      category: "ux-ui",
      order: 3,
      isTeam: true,
      theme: 'dark',
      details: {
        overview: "복잡한 도시 이동을 하나의 흐름으로 연결하는 모빌리티 앱입니다.",
        problem: "수단별 파편화된 예약 시스템과 비효율적인 환승 대기 시간.",
        approach: "실시간 데이터를 기반으로 한 결합 결제 및 실시간 경로 최적화.",
        design: "역동적인 옐로우 아카이브와 속도감이 느껴지는 그리드 레이아웃.",
        outcome: "이동 시간 평균 15% 단축, 서비스 만족도 92% 달성.",
        period: "2023.05 - 2023.08"
      }
    },
    {
      id: "eco-packaging",
      title: "Green Wrap",
      subtitle: "지속 가능한 미래를 위한 친환경 패키지 디자인",
      description: "플라스틱 사용을 최소화하고 생분해 소재를 활용한 패키징 솔루션",
      role: "Packaging / Branding",
      tags: ["Branding", "Eco-friendly"],
      images: [
        "https://images.unsplash.com/photo-1589156191108-c762ff4b96ab?q=80&w=1972&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1510017803434-a899398421b3?q=80&w=2070&auto=format&fit=crop"
      ],
      category: "branding",
      order: 4,
      isTeam: false,
      theme: 'dark',
      details: {
        overview: "환경 보호와 심미성을 동시에 만족시키는 리테일 패키지 프로젝트입니다.",
        problem: "과도한 포장재로 인한 환경 오염 및 브랜드의 부정적 이미지 전이.",
        approach: "종이 접기 구조를 활용한 접착제 없는 조립형 패키징 설계.",
        design: "무염소 표백지 느낌의 텍스처와 미니멀한 흑백 타이포그래피.",
        outcome: "기존 대비 패키징 제작 비용 20% 절감, 친환경 브랜드 이미지 제고.",
        period: "2023.01 - 2023.04"
      }
    },
    {
      id: "interactive-archive",
      title: "Motion Lab",
      subtitle: "코드로 구현한 인터랙티브 그래픽 아카이브",
      description: "디지털 환경에서 브랜드가 가지는 리듬과 움직임을 탐구하는 프로젝트",
      role: "Creative Coding",
      tags: ["Experimental", "Web"],
      images: [
        "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2070&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2070&auto=format&fit=crop"
      ],
      category: "experimental",
      order: 5,
      isTeam: false,
      theme: 'light',
      details: {
        overview: "기술과 디자인의 접점에서 새로운 시각 언어를 실험한 프로젝트입니다.",
        problem: "정적인 웹 디자인의 한계를 넘어서는 몰입감 있는 사용자 경험 부족.",
        approach: "물리 엔진을 활용한 사용자 입력 기반의 유동적 그래픽 생성.",
        design: "네온 블루와 딥 블랙의 대비, 소리에 반응하는 동적 쉐이프.",
        outcome: "국제 디지털 어워드 실험 부문 노미네이트.",
        period: "2022.10 - 2022.12"
      }
    },
    {
      id: "daily-habit",
      title: "Loop",
      subtitle: "소소한 성취를 기록하는 습관 형성 앱",
      description: "압박감 없이 지속 가능한 일상을 만드는 가벼운 기록 툴",
      role: "UI/UX Design",
      tags: ["Lightweight", "Mobile"],
      images: [
        "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?q=80&w=2072&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1554415707-6e8cfc93fe23?q=80&w=2070&auto=format&fit=crop"
      ],
      category: "lightweight",
      order: 6,
      isTeam: true,
      theme: 'dark',
      details: {
        overview: "매일의 작은 행동을 긍정적인 루프로 연결하는 습관 관리 앱입니다.",
        problem: "완벽주의로 인해 습관 기록을 중단하게 되는 높은 문턱.",
        approach: "단순 체크 대신 감각적인 모션 피드백을 통한 보상 체계 구축.",
        design: "파스텔 톤의 친근한 컬러와 둥근 모서리의 컴포넌트 디자인.",
        outcome: "사용자 유지율(Retention) 첫 달 60% 상회.",
        period: "2022.06 - 2022.09"
      }
    }
  ],
  about: {
    intro: "빠른 실행력과 사용자 중심 사고를 바탕으로 결과까지 만드는 집요함을 가진 디자이너입니다.",
    imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1974&auto=format&fit=crop",
    strengths: [
      {
        title: "빠른 실행력",
        description: "아이디어를 즉시 시각화하고 실제 환경에서 테스트하며 빠르게 개선합니다.",
        evidence: "실무 프로젝트에서 기획부터 프로토타입 제작까지의 시간을 50% 단축한 경험이 있습니다."
      },
      {
        title: "사용자 중심 사고",
        description: "사용자의 불편함을 데이터와 인터뷰를 통해 정의하고 이를 해결하는 최적의 경로를 설계합니다.",
        evidence: "UX 분석 툴을 활용해 이탈률이 높은 지점을 발견하고, 개선을 통해 전환율을 15% 높였습니다."
      }
    ],
    workExperience: [
      {
        period: "2022 - Present",
        company: "Creative Studio X",
        role: "Senior Graphic Designer",
        description: "브랜딩 전략 수립 및 대규모 캠페인 비주얼 총괄."
      }
    ],
    otherExperience: [
      {
        period: "2021",
        company: "Design Conference 2021",
        role: "Speaker",
        description: "디자인 트렌드와 미래 기술에 대한 강연 진행."
      }
    ],
    education: [
      {
        school: "Hongik University",
        department: "Visual Communication Design",
        startDate: "2017-03-01",
        endDate: "2021-02-28"
      }
    ],
    skills: ["Figma", "Adobe CC", "React", "Tailwind CSS", "Motion", "Prototyping"]
  },
  contact: {
    email: "kjw000415@naver.com",
    github: "github.com/kwak-jungeun",
    behance: "behance.net/kwak-jungeun",
    pdfUrl: "/resume.pdf"
  }
};
