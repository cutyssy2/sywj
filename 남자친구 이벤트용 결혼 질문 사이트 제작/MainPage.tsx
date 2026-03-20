// Design: Romantic Floral Elegance
// 메인 허브 페이지 - 예 버튼 클릭 후 진입하는 선택 화면
import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import ParticleBackground from "@/components/ParticleBackground";

const HERO_BG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663458776655/XqWzN9ZZ96XHKBndV2mEb7/hero-bg-NUqpesMB5VcGY4FhMY6Tfe.webp";
const CROWN_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663458776655/XqWzN9ZZ96XHKBndV2mEb7/princess-crown-CusJzxcPjXSTdwAtMPjUxs.png";

export default function MainPage() {
  const [, setLocation] = useLocation();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const cards = [
    {
      title: "서연이에 대해\n알아야 할 것",
      subtitle: "나의 공주님 프로필",
      color: "linear-gradient(135deg, #FF6B9D 0%, #E91E8C 100%)",
      path: "/about",
      delay: 0.1,
    },
    {
      title: "올해 기념일",
      subtitle: "소중한 우리의 날들",
      color: "linear-gradient(135deg, #FF9EC4 0%, #FF6B9D 100%)",
      path: "/calendar",
      delay: 0.25,
    },
    {
      title: "우리의 추억 사진들",
      subtitle: "함께 만든 소중한 순간들",
      color: "linear-gradient(135deg, #FFB6C1 0%, #FF9EC4 100%)",
      path: "/gallery",
      delay: 0.4,
    },
    {
      title: "같이 해보고 싶은 것들",
      subtitle: "우리의 버킷리스트",
      color: "linear-gradient(135deg, #FFD700 0%, #FFB6C1 100%)",
      path: "/bucket",
      delay: 0.55,
    },
  ];

  return (
    <div
      className="relative min-h-screen overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #FFF0F5 0%, #FFE4F0 50%, #FFF0F5 100%)",
      }}
    >
      {/* 배경 */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `url(${HERO_BG})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          opacity: 0.4,
        }}
      />
      <ParticleBackground />

      <div
        className="relative min-h-screen flex flex-col items-center justify-center px-4 py-12"
        style={{ zIndex: 10 }}
      >
        {/* 왕관 */}
        <div
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? "translateY(0)" : "translateY(-20px)",
            transition: "all 0.8s ease",
            marginBottom: "0.5rem",
          }}
        >
          <img src={CROWN_IMG} alt="왕관" className="w-20 h-auto" style={{ filter: "drop-shadow(0 4px 12px rgba(255,215,0,0.5))" }} />
        </div>

        {/* 헤더 */}
        <div
          className="text-center mb-10"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? "translateY(0)" : "translateY(20px)",
            transition: "all 0.8s ease 0.1s",
          }}
        >
          <p
            style={{
              fontFamily: "'IBM Plex Sans KR', sans-serif",
              fontSize: "1.15rem",
              color: "#E91E8C",
              opacity: 0.8,
              fontWeight: 500,
            }}
          >
            서연이와 결혼시 필독사항
          </p>
          <p
            style={{
              fontFamily: "'IBM Plex Sans KR', sans-serif",
              fontSize: "1rem",
              color: "#E91E8C",
              opacity: 0.6,
              marginTop: "0.5rem",
              fontWeight: 400,
            }}
          >
            곧 2주년이라 만들어 봣서 ㅎㅎ
          </p>
        </div>

        {/* 카드 그리드 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full max-w-2xl">
          {cards.map((card) => (
            <button
              key={card.path}
              onClick={() => setLocation(card.path)}
              className="princess-card p-8 text-center group"
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? "translateY(0) scale(1)" : "translateY(30px) scale(0.9)",
                transition: `all 0.7s cubic-bezier(0.34, 1.56, 0.64, 1) ${card.delay}s`,
                cursor: "pointer",
                border: "none",
                outline: "none",
              }}
            >
              <div
                style={{
                  width: "70px",
                  height: "70px",
                  borderRadius: "50%",
                  background: card.color,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 auto 1rem",
                  boxShadow: "0 4px 15px rgba(233, 30, 140, 0.3)",
                  transition: "transform 0.3s ease",
                }}
                className="group-hover:scale-110"
              />
              <h2
                style={{
                  fontFamily: "'IBM Plex Sans KR', sans-serif",
                  fontSize: "1.3rem",
                  fontWeight: 700,
                  color: "#C2185B",
                  lineHeight: 1.4,
                  whiteSpace: "pre-line",
                  marginBottom: "0.4rem",
                }}
              >
                {card.title}
              </h2>
              <p
                style={{
                  fontFamily: "'IBM Plex Sans KR', sans-serif",
                  fontSize: "0.95rem",
                  color: "#E91E8C",
                  opacity: 0.7,
                  fontWeight: 500,
                }}
              >
                {card.subtitle}
              </p>

              {/* 호버 화살표 */}
              <div
                style={{
                  marginTop: "1rem",
                  fontSize: "1.2rem",
                  color: "#E91E8C",
                  transition: "transform 0.3s ease",
                  fontFamily: "'IBM Plex Sans KR', sans-serif",
                  fontWeight: 600,
                }}
                className="group-hover:translate-x-1"
              >
                들어가기
              </div>
            </button>
          ))}
        </div>

        {/* 뒤로가기 */}
        <button
          onClick={() => setLocation("/")}
          style={{
            marginTop: "2rem",
            fontFamily: "'IBM Plex Sans KR', sans-serif",
            fontSize: "1rem",
            color: "#E91E8C",
            background: "none",
            border: "none",
            opacity: 0.6,
            cursor: "pointer",
            transition: "opacity 0.2s",
            fontWeight: 500,
          }}
          onMouseEnter={(e) => (e.currentTarget.style.opacity = "1")}
          onMouseLeave={(e) => (e.currentTarget.style.opacity = "0.6")}
        >
          처음으로 돌아가기
        </button>
      </div>
    </div>
  );
}
