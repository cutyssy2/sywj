// Design: Romantic Floral Elegance
// 서연이에 대해 알아야 할 것 페이지
import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import ParticleBackground from "@/components/ParticleBackground";

const HERO_BG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663458776655/XqWzN9ZZ96XHKBndV2mEb7/hero-bg-NUqpesMB5VcGY4FhMY6Tfe.webp";
const CROWN_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663458776655/XqWzN9ZZ96XHKBndV2mEb7/princess-crown-CusJzxcPjXSTdwAtMPjUxs.png";

const infoItems = [
  { label: "생년월일", value: "2008년 05월 06일", color: "#FF6B9D" },
  { label: "전화번호", value: "010-2656-3319", color: "#E91E8C" },
  { label: "인스타그램", value: "@chacanqinguseoyeon", color: "#FF6B9D", link: "https://instagram.com/chacanqinguseoyeon" },
  { label: "제일 좋아하는 것", value: "이우진", color: "#C2185B", highlight: true },
  { label: "제일 싫어하는 것", value: "이우진 근처 모든 여자!!\n(어머님이랑 언니 빼고!!)", color: "#E91E8C" },
  { label: "제일 좋아하는 간식", value: "마카롱", color: "#FF6B9D" },
  { label: "제일 싫어하는 간식", value: "민트초코 (절대 금지!)", color: "#E91E8C" },
  { label: "좋아하는 애니메이션", value: "장송의 프리렌", color: "#FF6B9D" },
  { label: "좋아하는 계절", value: "겨울", color: "#E91E8C" },
  { label: "MBTI", value: "INTP or INFP?", color: "#FF6B9D" },
];

export default function AboutPage() {
  const [, setLocation] = useLocation();
  const [isVisible, setIsVisible] = useState(false);
  const [visibleItems, setVisibleItems] = useState<number[]>([]);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!isVisible) return;
    infoItems.forEach((_, i) => {
      setTimeout(() => {
        setVisibleItems((prev) => [...prev, i]);
      }, 200 + i * 80);
    });
  }, [isVisible]);

  return (
    <div
      className="relative min-h-screen overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #FFF0F5 0%, #FFE4F0 50%, #FFF0F5 100%)",
      }}
    >
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `url(${HERO_BG})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          opacity: 0.35,
        }}
      />
      <ParticleBackground />

      <div
        className="relative min-h-screen px-4 py-10"
        style={{ zIndex: 10, maxWidth: "700px", margin: "0 auto" }}
      >
        {/* 헤더 */}
        <div
          className="text-center mb-8"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? "translateY(0)" : "translateY(-20px)",
            transition: "all 0.7s ease",
          }}
        >
          <img src={CROWN_IMG} alt="왕관" className="w-16 h-auto mx-auto mb-3" style={{ filter: "drop-shadow(0 4px 12px rgba(255,215,0,0.5))" }} />
          <h1
            style={{
              fontFamily: "'Gaegu', cursive",
              fontSize: "clamp(1.8rem, 5vw, 2.5rem)",
              fontWeight: 700,
              color: "#C2185B",
              textShadow: "0 2px 8px rgba(194, 24, 91, 0.15)",
            }}
          >
            서연이에 대해 알아야 할 것
          </h1>
          <p
            style={{
              fontFamily: "'IBM Plex Sans KR', sans-serif",
              fontSize: "1.05rem",
              color: "#E91E8C",
              opacity: 0.75,
              marginTop: "0.3rem",
              fontWeight: 500,
            }}
          >
            나의 소중한 공주님 프로필
          </p>

          {/* 구분선 */}
          <div className="flex items-center justify-center gap-2 mt-4">
            <div style={{ height: "1px", width: "80px", background: "linear-gradient(90deg, transparent, #E91E8C)" }} />
            <span style={{ color: "#FFD700", fontSize: "1.2rem" }}>♛</span>
            <div style={{ height: "1px", width: "80px", background: "linear-gradient(90deg, #E91E8C, transparent)" }} />
          </div>
        </div>

        {/* 정보 카드들 */}
        <div className="space-y-3">
          {infoItems.map((item, i) => (
            <div
              key={i}
              className="princess-card px-5 py-4"
              style={{
                opacity: visibleItems.includes(i) ? 1 : 0,
                transform: visibleItems.includes(i) ? "translateX(0)" : "translateX(-30px)",
                transition: "all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)",
                border: item.highlight ? "2px solid rgba(255, 215, 0, 0.6)" : undefined,
                boxShadow: item.highlight
                  ? "0 4px 20px rgba(255, 215, 0, 0.2), 0 8px 32px rgba(233, 30, 140, 0.15)"
                  : undefined,
              }}
            >
              <div className="flex items-start gap-4">
                <div
                  style={{
                    width: "48px",
                    height: "48px",
                    borderRadius: "50%",
                    background: `linear-gradient(135deg, ${item.color}22, ${item.color}44)`,
                    border: `1.5px solid ${item.color}66`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                />
                <div className="flex-1 min-w-0">
                  <p
                    style={{
                      fontFamily: "'IBM Plex Sans KR', sans-serif",
                      fontSize: "0.9rem",
                      color: "#E91E8C",
                      opacity: 0.7,
                      marginBottom: "0.1rem",
                      fontWeight: 500,
                    }}
                  >
                    {item.label}
                  </p>
                  {item.link ? (
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        fontFamily: "'IBM Plex Sans KR', sans-serif",
                        fontSize: "1.15rem",
                        fontWeight: 700,
                        color: item.color,
                        textDecoration: "underline",
                        textDecorationColor: `${item.color}66`,
                        whiteSpace: "pre-line",
                      }}
                    >
                      {item.value}
                    </a>
                  ) : (
                    <p
                      style={{
                        fontFamily: "'IBM Plex Sans KR', sans-serif",
                        fontSize: "1.15rem",
                        fontWeight: item.highlight ? 700 : 600,
                        color: item.color,
                        whiteSpace: "pre-line",
                      }}
                    >
                      {item.value}
                      {item.highlight && (
                        <span style={{ marginLeft: "0.5rem", fontSize: "1rem" }}>⭐</span>
                      )}
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>



        {/* 뒤로가기 */}
        <div className="text-center mt-6">
          <button
            onClick={() => setLocation("/main")}
            style={{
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
            메인으로 돌아가기
          </button>
        </div>
      </div>
    </div>
  );
}
