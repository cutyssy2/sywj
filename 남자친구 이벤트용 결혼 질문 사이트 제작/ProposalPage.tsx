// Design: Romantic Floral Elegance
// 메인 청혼 페이지 - 예/아니요 버튼, 아니요는 도망가는 효과
import { useState, useRef, useCallback, useEffect } from "react";
import { useLocation } from "wouter";
import ParticleBackground from "@/components/ParticleBackground";

const HERO_BG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663458776655/XqWzN9ZZ96XHKBndV2mEb7/hero-bg-NUqpesMB5VcGY4FhMY6Tfe.webp";
const CROWN_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663458776655/XqWzN9ZZ96XHKBndV2mEb7/princess-crown-CusJzxcPjXSTdwAtMPjUxs.png";

export default function ProposalPage() {
  const [, setLocation] = useLocation();
  const [noCount, setNoCount] = useState(0);
  const [noPos, setNoPos] = useState({ x: 0, y: 0 });
  const [showHearts, setShowHearts] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const noBtnRef = useRef<HTMLButtonElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 200);
    return () => clearTimeout(timer);
  }, []);

  const moveNoButton = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    const maxX = rect.width - 140;
    const maxY = rect.height - 60;
    const newX = Math.random() * maxX;
    const newY = Math.random() * maxY;
    setNoPos({ x: newX, y: newY });
    setNoCount((c) => c + 1);
  }, []);

  const handleNoHover = useCallback(() => {
    moveNoButton();
  }, [moveNoButton]);

  const handleNoClick = useCallback(() => {
    moveNoButton();
  }, [moveNoButton]);

  const handleYes = () => {
    setShowHearts(true);
  };

  const noMessages = [
    "안댐",
    "해야댐",
    "예 누르셈",
    "결혼해!!!",
    "아니요 누르려구 하지마..ㅠㅠ",
    "ㅠㅠ",
    "힝",
    "누르지마",
  ];

  // 아니요 버튼 텍스트 결정 - 처음엔 "아니요", 클릭 후 메시지 반복
  const getNoButtonText = () => {
    if (noCount === 0) return "아니요";
    return noMessages[(noCount - 1) % noMessages.length];
  };

  const currentNoMsg = getNoButtonText();

  return (
    <div
      className="relative min-h-screen overflow-hidden"
      style={{
        background: `linear-gradient(135deg, #FFF0F5 0%, #FFE4F0 50%, #FFF0F5 100%)`,
      }}
    >
      {/* 배경 이미지 */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `url(${HERO_BG})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          opacity: 0.45,
        }}
      />

      {/* 파티클 */}
      <ParticleBackground />

      {/* 메인 컨텐츠 */}
      <div
        ref={containerRef}
        className="relative min-h-screen flex flex-col items-center justify-center px-4"
        style={{ zIndex: 10 }}
      >


        {/* 카드 */}
        <div
          className="princess-card px-8 py-20 text-center max-w-md w-full mx-auto"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? "translateY(0) scale(1)" : "translateY(40px) scale(0.9)",
            transition: "all 0.9s cubic-bezier(0.34, 1.56, 0.64, 1) 0.2s",
          }}
        >
          {/* 메인 제목 */}
          <h1
            style={{
              fontFamily: "'IBM Plex Sans KR', sans-serif",
              fontSize: "clamp(1.8rem, 5vw, 2.6rem)",
              fontWeight: 700,
              color: "#C2185B",
              lineHeight: 1.3,
              marginBottom: "2rem",
              textShadow: "0 2px 8px rgba(194, 24, 91, 0.15)",
            }}
          >
            서연이와
            <br />
            결혼하시겠습니까?
          </h1>
        </div>
      </div>



      {/* 예 버튼 */}
      <button
        onClick={handleYes}
        className="btn-princess animate-pulse-glow"
        style={{
          position: "fixed",
          left: "calc(50% - 140px)",
          top: "calc(50% + 60px)",
          transition: "none",
          zIndex: 20,
          fontSize: "1.2rem",
          padding: "0.75rem 1.5rem",
          whiteSpace: "nowrap",
          fontFamily: "'IBM Plex Sans KR', sans-serif",
          fontWeight: 600,
          width: "auto",
          minWidth: "80px",
        }}
      >
        예
      </button>

      {/* 도망가는 아니요 버튼 */}
      <button
        ref={noBtnRef}
        onMouseEnter={handleNoHover}
        onTouchStart={handleNoClick}
        onClick={handleNoClick}
        className="btn-no"
        style={{
          position: "fixed",
          left: noCount === 0 ? "calc(50% + 40px)" : `${noPos.x}px`,
          top: noCount === 0 ? "calc(50% + 60px)" : `${noPos.y}px`,
          transition: noCount === 0 ? "none" : "left 0.15s ease, top 0.15s ease",
          zIndex: 20,
          fontSize: "1.2rem",
          padding: "0.75rem 1.5rem",
          whiteSpace: "nowrap",
          fontFamily: "'IBM Plex Sans KR', sans-serif",
          fontWeight: 600,
          width: "auto",
          minWidth: "80px",
        }}
      >
        {currentNoMsg}
      </button>

      {/* 하트 폭발 효과 */}
      {showHearts && (
        <div className="fixed inset-0 pointer-events-none" style={{ zIndex: 50 }}>
          {Array.from({ length: 20 }).map((_, i) => (
            <div
              key={i}
              style={{
                position: "absolute",
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                fontSize: `${1.5 + Math.random() * 2.5}rem`,
                animation: `float-heart 1.5s ease-out forwards`,
                animationDelay: `${Math.random() * 0.5}s`,
              }}
            >
              💗
            </div>
          ))}
          <div
            className="absolute inset-0 flex items-center justify-center"
            style={{
              background: "rgba(255, 182, 193, 0.3)",
              backdropFilter: "blur(4px)",
            }}
          >
            <div
              className="princess-card px-10 py-8 text-center"
              style={{ animation: "bounce-in 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) forwards" }}
            >
              <p
                style={{
                  fontFamily: "'IBM Plex Sans KR', sans-serif",
                  fontSize: "1.8rem",
                  fontWeight: 700,
                  color: "#C2185B",
                }}
              >
                부끄럽당
              </p>
              <button
                onClick={() => setLocation("/main")}
                style={{
                  marginTop: "1.5rem",
                  padding: "0.75rem 2rem",
                  borderRadius: "9999px",
                  background: "linear-gradient(135deg, #FF6B9D, #E91E8C)",
                  color: "#fff",
                  border: "none",
                  fontFamily: "'IBM Plex Sans KR', sans-serif",
                  fontSize: "1rem",
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                계속하기
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes float-heart {
          0% { transform: translateY(0) scale(1); opacity: 1; }
          100% { transform: translateY(-150px) scale(0.2); opacity: 0; }
        }
        @keyframes bounce-in {
          0% { transform: scale(0) rotate(-10deg); opacity: 0; }
          60% { transform: scale(1.1) rotate(3deg); }
          80% { transform: scale(0.95) rotate(-1deg); }
          100% { transform: scale(1) rotate(0deg); opacity: 1; }
        }
        @keyframes pulse-glow {
          0%, 100% { box-shadow: 0 4px 15px rgba(233, 30, 140, 0.4); }
          50% { box-shadow: 0 4px 30px rgba(233, 30, 140, 0.7), 0 0 20px rgba(255, 182, 193, 0.5); }
        }
        .animate-pulse-glow { animation: pulse-glow 2s ease-in-out infinite; }
      `}</style>
    </div>
  );
}
