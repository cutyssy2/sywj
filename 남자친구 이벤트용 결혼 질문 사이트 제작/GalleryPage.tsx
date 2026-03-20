// Design: Romantic Floral Elegance
// 사진 갤러리 페이지 - 추억 사진들을 섹션별로 표시
import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import ParticleBackground from "@/components/ParticleBackground";

const HERO_BG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663458776655/XqWzN9ZZ96XHKBndV2mEb7/hero-bg-NUqpesMB5VcGY4FhMY6Tfe.webp";
const CROWN_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663458776655/XqWzN9ZZ96XHKBndV2mEb7/princess-crown-CusJzxcPjXSTdwAtMPjUxs.png";

interface PhotoItem {
  title: string;
  image?: string;
  category: string;
}

// 사진 데이터 (실제 사진은 나중에 추가)
const photoSections = [
  {
    category: "첫 만남과 데이트",
    color: "#FF6B9D",
    photos: [
      { title: "제주도에서 썸탄날", category: "첫 만남과 데이트" },
      { title: "처음 사귄날", category: "첫 만남과 데이트" },
      { title: "첫 데이트", category: "첫 만남과 데이트" },
      { title: "같이 찍은 첫 셀카", category: "첫 만남과 데이트" },
    ],
  },
  {
    category: "일상 속 우리",
    color: "#E91E8C",
    photos: [
      { title: "비오는날 우산 씌워주는 너!", category: "일상 속 우리" },
      { title: "같이 처음으로 찜질바 간 날", category: "일상 속 우리" },
      { title: "너가 나한테 덜어준 치킨 ㅎㅎ", category: "일상 속 우리" },
      { title: "우리가 같이 맨날 가는 맛집", category: "일상 속 우리" },
      { title: "같이 설빙 먹은날", category: "일상 속 우리" },
      { title: "비오는날 아파트에서 꼼짝 못하던날", category: "일상 속 우리" },
      { title: "놀이터에서 잼민이랑 놀아주는 너 (귀여움)", category: "일상 속 우리" },
      { title: "냉면 맛집", category: "일상 속 우리" },
      { title: "베이글 먹은날 여기 짱마싯슴", category: "일상 속 우리" },
      { title: "돼지김치? 여기 이름 머엿지 암튼 존맛", category: "일상 속 우리" },
      { title: "버스에서 자는 너 ㅎㅎ 귀여워", category: "일상 속 우리" },
      { title: "집데이트 ㅎㅎ", category: "일상 속 우리" },
    ],
  },
  {
    category: "특별한 순간들",
    color: "#FF9EC4",
    photos: [
      { title: "같이 찍은 첫 인생네컷", category: "특별한 순간들" },
      { title: "같이 학교에서 찍은고", category: "특별한 순간들" },
      { title: "같이 100문 100답 한날", category: "특별한 순간들" },
      { title: "첫 더블데이트!", category: "특별한 순간들" },
      { title: "일주년", category: "특별한 순간들" },
      { title: "그림자샷 찍은고", category: "특별한 순간들" },
      { title: "뽀뽀//", category: "특별한 순간들" },
      { title: "커플링 맞춘날", category: "특별한 순간들" },
      { title: "커플링 배송 온 날", category: "특별한 순간들" },
      { title: "같이 교복입고 인생네컷 찍은날", category: "특별한 순간들" },
      { title: "600일", category: "특별한 순간들" },
    ],
  },
  {
    category: "여행 추억",
    color: "#FFB6C1",
    photos: [
      { title: "캐비간날( 내년에 비키니 입고 갈거임!)", category: "여행 추억" },
      { title: "같이 일본 간 날", category: "여행 추억" },
      { title: "일본 바다에서 사진 찍은날", category: "여행 추억" },
      { title: "여의도에서", category: "여행 추억" },
      { title: "강아지카페 간 날", category: "여행 추억" },
      { title: "같이 대전 간 날", category: "여행 추억" },
    ],
  },
  {
    category: "계절의 순간들",
    color: "#FFD700",
    photos: [
      { title: "눈내리던날", category: "계절의 순간들" },
      { title: "불꽃놀이 본 날", category: "계절의 순간들" },
      { title: "크리스마스", category: "계절의 순간들" },
      { title: "26년 1월 1일", category: "계절의 순간들" },
      { title: "마지막으로 같이 하교한날", category: "계절의 순간들" },
    ],
  },
  {
    category: "추가 추억들",
    color: "#FFB6C1",
    photos: [
      { title: "유미 시훈네랑 더블데이트!", category: "추가 추억들" },
      { title: "찜질방!", category: "추가 추억들" },
      { title: "자기 졸업식", category: "추가 추억들" },
      { title: "같이 훠궈 먹은날", category: "추가 추억들" },
    ],
  },
];

export default function GalleryPage() {
  const [, setLocation] = useLocation();
  const [isVisible, setIsVisible] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState<PhotoItem | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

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
          opacity: 0.3,
        }}
      />
      <ParticleBackground />

      <div
        className="relative px-4 py-10"
        style={{ zIndex: 10, maxWidth: "900px", margin: "0 auto" }}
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
              fontFamily: "'IBM Plex Sans KR', sans-serif",
              fontSize: "clamp(1.8rem, 5vw, 2.5rem)",
              fontWeight: 700,
              color: "#C2185B",
              textShadow: "0 2px 8px rgba(194, 24, 91, 0.15)",
            }}
          >
            우리의 추억 사진들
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
            함께 만든 소중한 순간들
          </p>

          <div className="flex items-center justify-center gap-2 mt-4">
            <div style={{ height: "1px", width: "80px", background: "linear-gradient(90deg, transparent, #E91E8C)" }} />
            <span style={{ color: "#FFD700", fontSize: "1.2rem" }}>♛</span>
            <div style={{ height: "1px", width: "80px", background: "linear-gradient(90deg, #E91E8C, transparent)" }} />
          </div>
        </div>

        {/* 갤러리 섹션들 */}
        {photoSections.map((section, sectionIdx) => (
          <div
            key={section.category}
            style={{
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? "translateY(0)" : "translateY(30px)",
              transition: `all 0.7s ease ${0.2 + sectionIdx * 0.1}s`,
              marginBottom: "2rem",
            }}
          >
            {/* 섹션 제목 */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "1rem",
                marginBottom: "1rem",
              }}
            >
              <div
                style={{
                  width: "4px",
                  height: "24px",
                  borderRadius: "2px",
                  background: section.color,
                }}
              />
              <h2
                style={{
                  fontFamily: "'IBM Plex Sans KR', sans-serif",
                  fontSize: "1.3rem",
                  fontWeight: 700,
                  color: "#C2185B",
                  margin: 0,
                }}
              >
                {section.category}
              </h2>
              <span
                style={{
                  fontFamily: "'IBM Plex Sans KR', sans-serif",
                  fontSize: "0.9rem",
                  color: "#E91E8C",
                  opacity: 0.6,
                  fontWeight: 500,
                }}
              >
                ({section.photos.length}장)
              </span>
            </div>

            {/* 사진 그리드 */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))",
                gap: "1rem",
              }}
            >
              {section.photos.map((photo, photoIdx) => (
                <div
                  key={`${section.category}-${photoIdx}`}
                  onClick={() => setSelectedPhoto(photo)}
                  className="princess-card p-4 cursor-pointer group"
                  style={{
                    textAlign: "center",
                    transition: "transform 0.2s ease",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
                  onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                >
                  {/* 사진 플레이스홀더 */}
                  <div
                    style={{
                      width: "100%",
                      aspectRatio: "1",
                      borderRadius: "12px",
                      background: `linear-gradient(135deg, ${section.color}22, ${section.color}44)`,
                      border: `1.5px solid ${section.color}66`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      marginBottom: "0.75rem",
                      fontSize: "2rem",
                      color: section.color,
                    }}
                  >
                    📷
                  </div>
                  <p
                    style={{
                      fontFamily: "'IBM Plex Sans KR', sans-serif",
                      fontSize: "0.85rem",
                      fontWeight: 600,
                      color: "#C2185B",
                      lineHeight: 1.3,
                      margin: 0,
                    }}
                  >
                    {photo.title}
                  </p>
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* 선택된 사진 모달 */}
        {selectedPhoto && (
          <div
            onClick={() => setSelectedPhoto(null)}
            style={{
              position: "fixed",
              inset: 0,
              background: "rgba(0, 0, 0, 0.7)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              zIndex: 50,
              padding: "1rem",
            }}
          >
            <div
              className="princess-card p-6"
              onClick={(e) => e.stopPropagation()}
              style={{
                maxWidth: "500px",
                width: "100%",
              }}
            >
              <div
                style={{
                  width: "100%",
                  aspectRatio: "1",
                  borderRadius: "12px",
                  background: "linear-gradient(135deg, #FF6B9D22, #E91E8C44)",
                  border: "1.5px solid #E91E8C66",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: "1rem",
                  fontSize: "4rem",
                }}
              >
                📷
              </div>
              <h3
                style={{
                  fontFamily: "'IBM Plex Sans KR', sans-serif",
                  fontSize: "1.2rem",
                  fontWeight: 700,
                  color: "#C2185B",
                  textAlign: "center",
                  marginBottom: "0.5rem",
                }}
              >
                {selectedPhoto.title}
              </h3>
              <p
                style={{
                  fontFamily: "'IBM Plex Sans KR', sans-serif",
                  fontSize: "0.9rem",
                  color: "#E91E8C",
                  opacity: 0.7,
                  textAlign: "center",
                }}
              >
                {selectedPhoto.category}
              </p>
              <button
                onClick={() => setSelectedPhoto(null)}
                style={{
                  width: "100%",
                  marginTop: "1rem",
                  padding: "0.75rem",
                  borderRadius: "8px",
                  background: "linear-gradient(135deg, #FF6B9D, #E91E8C)",
                  color: "#fff",
                  border: "none",
                  fontFamily: "'IBM Plex Sans KR', sans-serif",
                  fontSize: "1rem",
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                닫기
              </button>
            </div>
          </div>
        )}

        {/* 뒤로가기 */}
        <div className="text-center mt-8 mb-8">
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
