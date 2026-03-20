// Design: Romantic Floral Elegance
// 같이 해보고 싶은 것들 - 버킷리스트 페이지 (체크박스로 진행도 표시)
import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import ParticleBackground from "@/components/ParticleBackground";

const HERO_BG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663458776655/XqWzN9ZZ96XHKBndV2mEb7/hero-bg-NUqpesMB5VcGY4FhMY6Tfe.webp";
const CROWN_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663458776655/XqWzN9ZZ96XHKBndV2mEb7/princess-crown-CusJzxcPjXSTdwAtMPjUxs.png";

interface BucketItem {
  id: string;
  title: string;
  category: string;
  completed: boolean;
}

const initialBucketItems: BucketItem[] = [
  // 여행
  { id: "1", title: "유럽 여행 가기", category: "여행", completed: false },
  { id: "2", title: "하와이 가기", category: "여행", completed: false },
  { id: "3", title: "뉴질랜드 여행", category: "여행", completed: false },
  { id: "4", title: "일본 다시 가기", category: "여행", completed: false },
  { id: "5", title: "서울 전역 투어", category: "여행", completed: false },

  // 데이트
  { id: "6", title: "야경 명소에서 데이트", category: "데이트", completed: false },
  { id: "7", title: "캠핑 가기", category: "데이트", completed: false },
  { id: "8", title: "호텔 스테이 하기", category: "데이트", completed: false },
  { id: "9", title: "콘서트 함께 보기", category: "데이트", completed: false },
  { id: "10", title: "뮤지컬 보기", category: "데이트", completed: false },

  // 함께하기
  { id: "11", title: "요리 함께 배우기", category: "함께하기", completed: false },
  { id: "12", title: "운동 함께 시작하기", category: "함께하기", completed: false },
  { id: "13", title: "책 함께 읽고 토론", category: "함께하기", completed: false },
  { id: "14", title: "사진 전시회 보기", category: "함께하기", completed: false },
  { id: "15", title: "봉사활동 함께 하기", category: "함께하기", completed: false },

  // 특별한 것
  { id: "16", title: "결혼식 올리기", category: "특별한 것", completed: false },
  { id: "17", title: "우리 집 꾸미기", category: "특별한 것", completed: false },
  { id: "18", title: "반려동물 키우기", category: "특별한 것", completed: false },
  { id: "19", title: "가족 소개 완료", category: "특별한 것", completed: false },
  { id: "20", title: "10주년 기념 파티", category: "특별한 것", completed: false },
];

const categories = [
  { name: "여행", color: "#FF6B9D" },
  { name: "데이트", color: "#E91E8C" },
  { name: "함께하기", color: "#FF9EC4" },
  { name: "특별한 것", color: "#FFB6C1" },
];

export default function BucketListPage() {
  const [, setLocation] = useLocation();
  const [isVisible, setIsVisible] = useState(false);
  const [items, setItems] = useState<BucketItem[]>([]);
  const [selectedCategory, setSelectedCategory] = useState("전체");

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100);
    
    // 로컬스토리지에서 데이터 불러오기
    const saved = localStorage.getItem("bucketList");
    if (saved) {
      setItems(JSON.parse(saved));
    } else {
      setItems(initialBucketItems);
    }
    
    return () => clearTimeout(timer);
  }, []);

  // 로컬스토리지에 저장
  const updateItems = (newItems: BucketItem[]) => {
    setItems(newItems);
    localStorage.setItem("bucketList", JSON.stringify(newItems));
  };

  const toggleItem = (id: string) => {
    const updated = items.map((item) =>
      item.id === id ? { ...item, completed: !item.completed } : item
    );
    updateItems(updated);
  };

  const filteredItems =
    selectedCategory === "전체"
      ? items
      : items.filter((item) => item.category === selectedCategory);

  const completedCount = items.filter((item) => item.completed).length;
  const totalCount = items.length;
  const progressPercent = Math.round((completedCount / totalCount) * 100);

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
        style={{ zIndex: 10, maxWidth: "800px", margin: "0 auto" }}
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
            같이 해보고 싶은 것들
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
            우리의 버킷리스트
          </p>

          <div className="flex items-center justify-center gap-2 mt-4">
            <div style={{ height: "1px", width: "80px", background: "linear-gradient(90deg, transparent, #E91E8C)" }} />
            <span style={{ color: "#FFD700", fontSize: "1.2rem" }}>♛</span>
            <div style={{ height: "1px", width: "80px", background: "linear-gradient(90deg, #E91E8C, transparent)" }} />
          </div>
        </div>

        {/* 진행도 */}
        <div
          className="princess-card p-6 mb-6"
          style={{
            opacity: isVisible ? 1 : 0,
            transition: "opacity 0.7s ease 0.1s",
          }}
        >
          <div className="flex items-center justify-between mb-2">
            <p
              style={{
                fontFamily: "'IBM Plex Sans KR', sans-serif",
                fontSize: "1rem",
                fontWeight: 700,
                color: "#C2185B",
                margin: 0,
              }}
            >
              우리의 진행도
            </p>
            <p
              style={{
                fontFamily: "'IBM Plex Sans KR', sans-serif",
                fontSize: "1rem",
                fontWeight: 700,
                color: "#E91E8C",
                margin: 0,
              }}
            >
              {completedCount}/{totalCount}
            </p>
          </div>

          {/* 프로그레스 바 */}
          <div
            style={{
              width: "100%",
              height: "12px",
              borderRadius: "6px",
              background: "rgba(233, 30, 140, 0.1)",
              overflow: "hidden",
              marginBottom: "0.5rem",
            }}
          >
            <div
              style={{
                width: `${progressPercent}%`,
                height: "100%",
                background: "linear-gradient(90deg, #FF6B9D, #E91E8C)",
                transition: "width 0.5s ease",
              }}
            />
          </div>

          <p
            style={{
              fontFamily: "'IBM Plex Sans KR', sans-serif",
              fontSize: "0.9rem",
              color: "#E91E8C",
              textAlign: "center",
              margin: 0,
              fontWeight: 600,
            }}
          >
            {progressPercent}% 완료!
          </p>
        </div>

        {/* 카테고리 필터 */}
        <div
          className="flex gap-2 mb-6 overflow-x-auto pb-2"
          style={{
            opacity: isVisible ? 1 : 0,
            transition: "opacity 0.7s ease 0.2s",
          }}
        >
          {["전체", ...categories.map((c) => c.name)].map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              style={{
                fontFamily: "'IBM Plex Sans KR', sans-serif",
                fontSize: "0.95rem",
                fontWeight: 600,
                padding: "0.6rem 1.2rem",
                borderRadius: "9999px",
                border: "none",
                cursor: "pointer",
                background:
                  selectedCategory === cat
                    ? "linear-gradient(135deg, #FF6B9D, #E91E8C)"
                    : "rgba(255, 255, 255, 0.7)",
                color: selectedCategory === cat ? "#fff" : "#E91E8C",
                transition: "all 0.3s ease",
                whiteSpace: "nowrap",
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* 버킷리스트 아이템들 */}
        <div
          style={{
            opacity: isVisible ? 1 : 0,
            transition: "opacity 0.7s ease 0.3s",
          }}
        >
          {filteredItems.map((item, idx) => {
            const categoryColor =
              categories.find((c) => c.name === item.category)?.color || "#E91E8C";

            return (
              <div
                key={item.id}
                className="princess-card p-4 mb-3 flex items-center gap-4"
                style={{
                  opacity: item.completed ? 0.7 : 1,
                  transition: "all 0.3s ease",
                }}
              >
                {/* 체크박스 */}
                <input
                  type="checkbox"
                  checked={item.completed}
                  onChange={() => toggleItem(item.id)}
                  style={{
                    width: "24px",
                    height: "24px",
                    cursor: "pointer",
                    accentColor: categoryColor,
                    flexShrink: 0,
                  }}
                />

                {/* 텍스트 */}
                <div className="flex-1 min-w-0">
                  <p
                    style={{
                      fontFamily: "'IBM Plex Sans KR', sans-serif",
                      fontSize: "1rem",
                      fontWeight: 600,
                      color: item.completed ? "#999" : "#C2185B",
                      textDecoration: item.completed ? "line-through" : "none",
                      margin: 0,
                    }}
                  >
                    {item.title}
                  </p>
                  <p
                    style={{
                      fontFamily: "'IBM Plex Sans KR', sans-serif",
                      fontSize: "0.8rem",
                      color: categoryColor,
                      opacity: 0.7,
                      margin: "0.2rem 0 0 0",
                      fontWeight: 500,
                    }}
                  >
                    {item.category}
                  </p>
                </div>

                {/* 완료 배지 */}
                {item.completed && (
                  <div
                    style={{
                      fontSize: "1.2rem",
                      flexShrink: 0,
                    }}
                  >
                    ✓
                  </div>
                )}
              </div>
            );
          })}

          {filteredItems.length === 0 && (
            <div
              className="princess-card p-8 text-center"
              style={{
                opacity: 0.6,
              }}
            >
              <p
                style={{
                  fontFamily: "'IBM Plex Sans KR', sans-serif",
                  fontSize: "1rem",
                  color: "#E91E8C",
                  fontWeight: 500,
                }}
              >
                이 카테고리에 항목이 없어요
              </p>
            </div>
          )}
        </div>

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
