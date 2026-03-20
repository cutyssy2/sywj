// Design: Romantic Floral Elegance
// 기념일 캘린더 페이지 - 2026/2027년 핑크 테마 캘린더
import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import ParticleBackground from "@/components/ParticleBackground";

const HERO_BG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663458776655/XqWzN9ZZ96XHKBndV2mEb7/hero-bg-NUqpesMB5VcGY4FhMY6Tfe.webp";
const CROWN_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663458776655/XqWzN9ZZ96XHKBndV2mEb7/princess-crown-CusJzxcPjXSTdwAtMPjUxs.png";
const STRAWBERRY_CAKE = "https://d2xsxph8kpxj0f.cloudfront.net/310519663458776655/XqWzN9ZZ96XHKBndV2mEb7/strawberry-cake-DXTTAv5ACzYnUioPuCenk5.webp";
const BIRTHDAY_CAKE = "https://d2xsxph8kpxj0f.cloudfront.net/310519663458776655/XqWzN9ZZ96XHKBndV2mEb7/birthday-cake-dNuQMs2RV9P7mmjohjomJj.webp";

interface Anniversary {
  month: number;
  day: number;
  year?: number;
  label: string;
  type: "normal" | "important" | "super" | "birthday";
  image?: string;
}

const anniversaries: Anniversary[] = [
  // 2026
  { year: 2026, month: 1, day: 14, label: "발렌타인데이", type: "normal" },
  { year: 2026, month: 3, day: 14, label: "화이트데이", type: "normal" },
  { year: 2026, month: 3, day: 18, label: "이우진 생일", type: "birthday", image: BIRTHDAY_CAKE },
  { year: 2026, month: 5, day: 6, label: "서연이 생일", type: "birthday", image: STRAWBERRY_CAKE },
  { year: 2026, month: 5, day: 13, label: "700일", type: "normal" },
  { year: 2026, month: 6, day: 13, label: "2주년", type: "important" },
  { year: 2026, month: 8, day: 21, label: "800일", type: "normal" },
  { year: 2026, month: 11, day: 11, label: "빼빼로데이", type: "normal" },
  { year: 2026, month: 11, day: 29, label: "900일", type: "normal" },
  { year: 2026, month: 12, day: 25, label: "크리스마스", type: "normal" },
  // 2027
  { year: 2027, month: 1, day: 14, label: "발렌타인데이", type: "normal" },
  { year: 2027, month: 3, day: 9, label: "1000일", type: "super" },
  { year: 2027, month: 3, day: 14, label: "화이트데이", type: "normal" },
  { year: 2027, month: 3, day: 18, label: "이우진 생일", type: "birthday", image: BIRTHDAY_CAKE },
  { year: 2027, month: 5, day: 6, label: "서연이 생일", type: "birthday", image: STRAWBERRY_CAKE },
  { year: 2027, month: 6, day: 13, label: "3주년", type: "important" },
  { year: 2027, month: 6, day: 17, label: "1100일", type: "normal" },
  { year: 2027, month: 9, day: 25, label: "1200일", type: "normal" },
  { year: 2027, month: 11, day: 11, label: "빼빼로데이", type: "normal" },
  { year: 2027, month: 12, day: 25, label: "크리스마스", type: "normal" },
];

const MONTHS_KR = ["1월", "2월", "3월", "4월", "5월", "6월", "7월", "8월", "9월", "10월", "11월", "12월"];
const DAYS_KR = ["일", "월", "화", "수", "목", "금", "토"];

function getDaysInMonth(year: number, month: number) {
  return new Date(year, month, 0).getDate();
}

function getFirstDayOfMonth(year: number, month: number) {
  return new Date(year, month - 1, 1).getDay();
}

function getAnniversariesForDay(year: number, month: number, day: number): Anniversary[] {
  return anniversaries.filter(
    (a) => (a.year === undefined || a.year === year) && a.month === month && a.day === day
  );
}

interface MonthCalendarProps {
  year: number;
  month: number;
}

function MonthCalendar({ year, month }: MonthCalendarProps) {
  const [selectedDay, setSelectedDay] = useState<{ day: number; items: Anniversary[] } | null>(null);
  const daysInMonth = getDaysInMonth(year, month);
  const firstDay = getFirstDayOfMonth(year, month);

  const cells: (number | null)[] = [];
  for (let i = 0; i < firstDay; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);

  const today = new Date();
  const isToday = (d: number) =>
    today.getFullYear() === year && today.getMonth() + 1 === month && today.getDate() === d;

  return (
    <div className="princess-card p-4 mb-6">
      {/* 월 헤더 */}
      <h3
        style={{
          fontFamily: "'IBM Plex Sans KR', sans-serif",
          fontSize: "1.5rem",
          fontWeight: 700,
          color: "#C2185B",
          textAlign: "center",
          marginBottom: "0.75rem",
        }}
      >
        {year}년 {MONTHS_KR[month - 1]}
      </h3>

      {/* 요일 헤더 */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(7, 1fr)",
          gap: "2px",
          marginBottom: "4px",
        }}
      >
        {DAYS_KR.map((d, i) => (
          <div
            key={d}
            style={{
              textAlign: "center",
              fontFamily: "'IBM Plex Sans KR', sans-serif",
              fontSize: "0.85rem",
              fontWeight: 700,
              color: i === 0 ? "#E91E8C" : i === 6 ? "#4FC3F7" : "#888",
              padding: "4px 0",
            }}
          >
            {d}
          </div>
        ))}
      </div>

      {/* 날짜 그리드 */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(7, 1fr)",
          gap: "2px",
        }}
      >
        {cells.map((day, idx) => {
          if (!day) return <div key={`empty-${idx}`} />;
          const annis = getAnniversariesForDay(year, month, day);
          const hasSuper = annis.some((a) => a.type === "super");
          const hasImportant = annis.some((a) => a.type === "important");
          const hasBirthday = annis.some((a) => a.type === "birthday");
          const hasAny = annis.length > 0;
          const dow = (firstDay + day - 1) % 7;

          let bgColor = "transparent";
          let textColor = dow === 0 ? "#E91E8C" : dow === 6 ? "#4FC3F7" : "#444";
          let borderStyle = "none";
          let fontWeight = "400";

          if (hasSuper) {
            bgColor = "linear-gradient(135deg, #FFD700, #FFA500)";
            textColor = "#fff";
            borderStyle = "2px solid #FFD700";
            fontWeight = "700";
          } else if (hasImportant) {
            bgColor = "linear-gradient(135deg, #FF6B9D, #E91E8C)";
            textColor = "#fff";
            fontWeight = "700";
          } else if (hasBirthday) {
            bgColor = "linear-gradient(135deg, #FFB6C1, #FF69B4)";
            textColor = "#fff";
            fontWeight = "700";
          } else if (hasAny) {
            bgColor = "rgba(233, 30, 140, 0.12)";
            textColor = "#C2185B";
            fontWeight = "600";
          }

          if (isToday(day)) {
            borderStyle = "2px solid #E91E8C";
          }

          return (
            <div
              key={day}
              onClick={() => hasAny && setSelectedDay(selectedDay?.day === day ? null : { day, items: annis })}
              style={{
                borderRadius: "8px",
                padding: "4px 2px",
                textAlign: "center",
                cursor: hasAny ? "pointer" : "default",
                background: bgColor,
                border: borderStyle,
                transition: "transform 0.15s ease",
                position: "relative",
              }}
              onMouseEnter={(e) => hasAny && ((e.currentTarget as HTMLDivElement).style.transform = "scale(1.1)")}
              onMouseLeave={(e) => ((e.currentTarget as HTMLDivElement).style.transform = "scale(1)")}
            >
              <span
                style={{
                  fontFamily: "'IBM Plex Sans KR', sans-serif",
                  fontSize: "0.9rem",
                  fontWeight,
                  color: textColor,
                  display: "block",
                }}
              >
                {day}
              </span>
              {/* 이벤트 도트 */}
              {hasAny && (
                <div style={{ display: "flex", justifyContent: "center", gap: "1px", marginTop: "1px" }}>
                  {annis.slice(0, 3).map((a, i) => (
                    <span key={i} style={{ fontSize: "0.5rem" }}>
                      {hasSuper ? "⭐" : hasImportant ? "💍" : hasBirthday ? "🎂" : "•"}
                    </span>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* 선택된 날 팝업 */}
      {selectedDay && (
        <div
          className="mt-4 p-4 rounded-2xl"
          style={{
            background: "rgba(255, 182, 193, 0.2)",
            border: "1.5px solid rgba(233, 30, 140, 0.3)",
          }}
        >
          <p
            style={{
              fontFamily: "'IBM Plex Sans KR', sans-serif",
              fontSize: "1rem",
              fontWeight: 700,
              color: "#C2185B",
              marginBottom: "0.5rem",
            }}
          >
            {month}월 {selectedDay.day}일 기념일
          </p>
          {selectedDay.items.map((item, i) => (
            <div key={i} className="flex items-center gap-3 mb-2">
              {item.image ? (
                <img src={item.image} alt={item.label} style={{ width: "40px", height: "40px", objectFit: "contain" }} />
              ) : (
                <div style={{ width: "40px", height: "40px" }} />
              )}
              <div>
                <p
                  style={{
                    fontFamily: "'IBM Plex Sans KR', sans-serif",
                    fontSize: "1rem",
                    fontWeight: item.type === "super" ? 700 : 600,
                    color: item.type === "super" ? "#B8860B" : item.type === "important" ? "#C2185B" : "#E91E8C",
                  }}
                >
                  {item.label}
                  {item.type === "super" && " 🌟🌟🌟"}
                  {item.type === "important" && " ⭐"}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function CalendarPage() {
  const [, setLocation] = useLocation();
  const [isVisible, setIsVisible] = useState(false);
  const [activeYear, setActiveYear] = useState(2026);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const months2026 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
  const months2027 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];

  const yearAnniversaries = anniversaries.filter((a) => a.year === activeYear);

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
            꾸 기억해야 할 기념일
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
            우리의 소중한 날들을 기억해요
          </p>

          <div className="flex items-center justify-center gap-2 mt-4">
            <div style={{ height: "1px", width: "80px", background: "linear-gradient(90deg, transparent, #E91E8C)" }} />
            <span style={{ color: "#FFD700", fontSize: "1.2rem" }}>♛</span>
            <div style={{ height: "1px", width: "80px", background: "linear-gradient(90deg, #E91E8C, transparent)" }} />
          </div>
        </div>

        {/* 범례 */}
        <div
          className="princess-card p-4 mb-6"
          style={{
            opacity: isVisible ? 1 : 0,
            transition: "opacity 0.7s ease 0.2s",
          }}
        >
          <p style={{ fontFamily: "'IBM Plex Sans KR', sans-serif", fontSize: "0.9rem", color: "#C2185B", fontWeight: 700, marginBottom: "0.5rem" }}>
            색상 안내
          </p>
          <div className="flex flex-wrap gap-3">
            {[
              { bg: "linear-gradient(135deg, #FFD700, #FFA500)", label: "1000일 (제일 특별!)" },
              { bg: "linear-gradient(135deg, #FF6B9D, #E91E8C)", label: "주년 기념일" },
              { bg: "linear-gradient(135deg, #FFB6C1, #FF69B4)", label: "생일" },
              { bg: "rgba(233, 30, 140, 0.12)", label: "일반 기념일" },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-2">
                <div
                  style={{
                    width: "20px",
                    height: "20px",
                    borderRadius: "4px",
                    background: item.bg,
                  }}
                />
                <span style={{ fontFamily: "'IBM Plex Sans KR', sans-serif", fontSize: "0.85rem", color: "#666", fontWeight: 500 }}>
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* 연도 탭 */}
        <div
          className="flex gap-3 mb-6 justify-center"
          style={{
            opacity: isVisible ? 1 : 0,
            transition: "opacity 0.7s ease 0.3s",
          }}
        >
          {[2026, 2027].map((year) => (
            <button
              key={year}
              onClick={() => setActiveYear(year)}
              style={{
                fontFamily: "'IBM Plex Sans KR', sans-serif",
                fontSize: "1.2rem",
                fontWeight: 700,
                padding: "0.6rem 2rem",
                borderRadius: "9999px",
                border: "none",
                cursor: "pointer",
                background: activeYear === year
                  ? "linear-gradient(135deg, #FF6B9D, #E91E8C)"
                  : "rgba(255, 255, 255, 0.7)",
                color: activeYear === year ? "#fff" : "#E91E8C",
                boxShadow: activeYear === year
                  ? "0 4px 15px rgba(233, 30, 140, 0.4)"
                  : "0 2px 8px rgba(233, 30, 140, 0.1)",
                transition: "all 0.3s ease",
              }}
            >
              {year}년
            </button>
          ))}
        </div>

        {/* 기념일 요약 */}
        <div
          className="princess-card p-4 mb-6"
          style={{
            opacity: isVisible ? 1 : 0,
            transition: "opacity 0.7s ease 0.4s",
          }}
        >
          <p style={{ fontFamily: "'IBM Plex Sans KR', sans-serif", fontSize: "1rem", color: "#C2185B", fontWeight: 700, marginBottom: "0.75rem" }}>
            {activeYear}년 기념일 목록
          </p>
          <div className="space-y-2">
            {yearAnniversaries.map((a, i) => (
              <div key={i} className="flex items-center gap-3">
                <div
                  style={{
                    width: "8px",
                    height: "8px",
                    borderRadius: "50%",
                    background: a.type === "super" ? "#FFD700" : a.type === "important" ? "#E91E8C" : a.type === "birthday" ? "#FF69B4" : "#FFB6C1",
                    flexShrink: 0,
                  }}
                />
                <span style={{ fontFamily: "'IBM Plex Sans KR', sans-serif", fontSize: "0.9rem", color: "#888", minWidth: "80px", fontWeight: 500 }}>
                  {a.month}월 {a.day}일
                </span>
                <span
                  style={{
                    fontFamily: "'IBM Plex Sans KR', sans-serif",
                    fontSize: "0.95rem",
                    fontWeight: a.type === "super" || a.type === "important" ? 700 : 400,
                    color: a.type === "super" ? "#B8860B" : a.type === "important" ? "#C2185B" : "#666",
                  }}
                >
                  {a.label}
                  {a.type === "super" && " 🌟"}
                  {a.type === "important" && " ⭐"}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* 캘린더 */}
        <div
          style={{
            opacity: isVisible ? 1 : 0,
            transition: "opacity 0.7s ease 0.5s",
          }}
        >
          {(activeYear === 2026 ? months2026 : months2027).map((month) => (
            <MonthCalendar key={`${activeYear}-${month}`} year={activeYear} month={month} />
          ))}
        </div>

        {/* 뒤로가기 */}
        <div className="text-center mt-4 mb-8">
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
