import { useState, useEffect } from "react";

const movements = [
{
id: 1, name: "Push-up", category: "Push", difficulty: "Beginner",
muscles: "Chest, Triceps, Shoulders",
description: "Classic upper body push movement",
emoji: "💪",
image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400&q=80",
sets: "3×15", rest: "60s"
},
{
id: 2, name: "Pull-up", category: "Pull", difficulty: "Intermediate",
muscles: "Lats, Biceps, Rear Delts",
description: "King of upper body pulling movements",
emoji: "🏋️",
image: "https://images.unsplash.com/photo-1598971639058-fab3c3109a00?w=400&q=80",
sets: "3×8", rest: "90s"
},
{
id: 3, name: "Dip", category: "Push", difficulty: "Intermediate",
muscles: "Chest, Triceps, Shoulders",
description: "Powerful compound push movement",
emoji: "⬇️",
image: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?w=400&q=80",
sets: "3×10", rest: "90s"
},
{
id: 4, name: "Pistol Squat", category: "Legs", difficulty: "Advanced",
muscles: "Quads, Glutes, Balance",
description: "Single-leg squat requiring full control",
emoji: "🦵",
image: "https://images.unsplash.com/photo-1434608519344-49d77a124f38?w=400&q=80",
sets: "3×5 each", rest: "120s"
},
{
id: 5, name: "Plank", category: "Core", difficulty: "Beginner",
muscles: "Core, Shoulders, Glutes",
description: "Foundation of core stability",
emoji: "🧘",
image: "https://images.unsplash.com/photo-1616803689943-5601631c7fec?w=400&q=80",
sets: "3×45s", rest: "45s"
},
{
id: 6, name: "Burpee", category: "Full Body", difficulty: "Intermediate",
muscles: "Full Body, Cardio",
description: "Total body conditioning movement",
emoji: "🔥",
image: "https://images.unsplash.com/photo-1599058917765-a780eda07a3e?w=400&q=80",
sets: "3×12", rest: "90s"
},
{
id: 7, name: "Muscle-up", category: "Pull", difficulty: "Advanced",
muscles: "Lats, Chest, Triceps",
description: "Elite pulling + pushing transition",
emoji: "🌟",
image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=400&q=80",
sets: "3×5", rest: "120s"
},
{
id: 8, name: "L-sit", category: "Core", difficulty: "Advanced",
muscles: "Core, Hip Flexors, Triceps",
description: "Isometric core & compression skill",
emoji: "⚡",
image: "https://images.unsplash.com/photo-1549060279-7e168fcee0c2?w=400&q=80",
sets: "3×20s", rest: "60s"
},
{
id: 9, name: "Handstand Push-up", category: "Push", difficulty: "Advanced",
muscles: "Shoulders, Triceps, Core",
description: "Inverted pressing movement",
emoji: "🤸",
image: "https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=400&q=80",
sets: "3×5", rest: "120s"
},
{
id: 10, name: "Lunge", category: "Legs", difficulty: "Beginner",
muscles: "Quads, Glutes, Hamstrings",
description: "Unilateral leg strength builder",
emoji: "🚶",
image: "https://images.unsplash.com/photo-1594737625785-a6cbdabd333c?w=400&q=80",
sets: "3×12 each", rest: "60s"
},
{
id: 11, name: "Dragon Flag", category: "Core", difficulty: "Advanced",
muscles: "Core, Hip Flexors, Lats",
description: "Bruce Lee’s legendary core movement",
emoji: "🐉",
image: "https://images.unsplash.com/photo-1566241832378-917a0f30db2c?w=400&q=80",
sets: "3×6", rest: "90s"
},
{
id: 12, name: "Box Jump", category: "Full Body", difficulty: "Intermediate",
muscles: "Quads, Glutes, Calves, Power",
description: "Explosive lower body power",
emoji: "💥",
image: "https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=400&q=80",
sets: "4×8", rest: "90s"
},
];

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const CATEGORIES = ["All", "Push", "Pull", "Core", "Legs", "Full Body"];
const DIFFICULTIES = ["All", "Beginner", "Intermediate", "Advanced"];

const difficultyColor = {
Beginner: "#4ade80",
Intermediate: "#facc15",
Advanced: "#f87171",
};

const categoryIcon = {
Push: "▲", Pull: "▼", Core: "◆", Legs: "⬡", "Full Body": "★"
};

export default function App() {
const [view, setView] = useState("planner"); // planner | library
const [schedule, setSchedule] = useState(() => {
const saved = localStorage.getItem("cali_schedule");
return saved ? JSON.parse(saved) : { Mon: [], Tue: [], Wed: [], Thu: [], Fri: [], Sat: [], Sun: [] };
});
const [activeDay, setActiveDay] = useState("Mon");
const [filterCat, setFilterCat] = useState("All");
const [filterDiff, setFilterDiff] = useState("All");
const [search, setSearch] = useState("");
const [selectedMove, setSelectedMove] = useState(null);
const [completedSets, setCompletedSets] = useState({});
const [toast, setToast] = useState(null);

useEffect(() => {
localStorage.setItem("cali_schedule", JSON.stringify(schedule));
}, [schedule]);

const showToast = (msg) => {
setToast(msg);
setTimeout(() => setToast(null), 2000);
};

const addToDay = (moveId) => {
if (schedule[activeDay].includes(moveId)) {
showToast("Already in " + activeDay + "!");
return;
}
setSchedule(prev => ({ ...prev, [activeDay]: [...prev[activeDay], moveId] }));
showToast("Added to " + activeDay + " ✓");
};

const removeFromDay = (day, moveId) => {
setSchedule(prev => ({ ...prev, [day]: prev[day].filter(id => id !== moveId) }));
};

const toggleSet = (moveId, setIdx) => {
const key = `${activeDay}_${moveId}_${setIdx}`;
setCompletedSets(prev => ({ ...prev, [key]: !prev[key] }));
};

const filtered = movements.filter(m => {
if (filterCat !== "All" && m.category !== filterCat) return false;
if (filterDiff !== "All" && m.difficulty !== filterDiff) return false;
if (search && !m.name.toLowerCase().includes(search.toLowerCase())) return false;
return true;
});

const weekTotal = Object.values(schedule).reduce((a, b) => a + b.length, 0);
const todayMoves = schedule[activeDay].map(id => movements.find(m => m.id === id)).filter(Boolean);

return (
<div style={{
minHeight: "100vh",
background: "#0a0a0f",
fontFamily: "'DM Mono', 'Courier New', monospace",
color: "#e8e8f0",
}}>
<style>{`
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@300;400;500&family=Bebas+Neue&display=swap');
 * { box-sizing: border-box; margin: 0; padding: 0; }
 ::-webkit-scrollbar { width: 4px; }
 ::-webkit-scrollbar-track { background: #111; }
 ::-webkit-scrollbar-thumb { background: #ff4d1c; border-radius: 2px; }

 .move-card {
 background: #111118;
 border: 1px solid #222230;
 border-radius: 4px;
 overflow: hidden;
 cursor: pointer;
 transition: all 0.2s ease;
 position: relative;
 }
 .move-card:hover {
 border-color: #ff4d1c;
 transform: translateY(-2px);
 box-shadow: 0 8px 24px rgba(255,77,28,0.15);
 }
 .move-card img {
 width: 100%;
 height: 140px;
 object-fit: cover;
 filter: grayscale(30%) contrast(1.1);
 transition: filter 0.3s ease;
 }
 .move-card:hover img { filter: grayscale(0%) contrast(1.2); }

 .day-btn {
 padding: 6px 14px;
 border: 1px solid #333;
 background: transparent;
 color: #aaa;
 font-family: 'DM Mono', monospace;
 font-size: 11px;
 cursor: pointer;
 transition: all 0.15s;
 letter-spacing: 1px;
 }
 .day-btn.active {
 background: #ff4d1c;
 color: #fff;
 border-color: #ff4d1c;
 }
 .day-btn:hover:not(.active) { border-color: #ff4d1c; color: #ff4d1c; }

 .nav-tab {
 padding: 10px 24px;
 background: transparent;
 border: none;
 border-bottom: 2px solid transparent;
 color: #555;
 font-family: 'DM Mono', monospace;
 font-size: 12px;
 cursor: pointer;
 letter-spacing: 2px;
 text-transform: uppercase;
 transition: all 0.2s;
 }
 .nav-tab.active { color: #ff4d1c; border-bottom-color: #ff4d1c; }
 .nav-tab:hover:not(.active) { color: #aaa; }

 .filter-btn {
 padding: 4px 12px;
 border: 1px solid #2a2a3a;
 background: transparent;
 color: #666;
 font-family: 'DM Mono', monospace;
 font-size: 10px;
 cursor: pointer;
 letter-spacing: 1px;
 transition: all 0.15s;
 border-radius: 2px;
 }
 .filter-btn.active { background: #1a1a2e; border-color: #ff4d1c; color: #ff4d1c; }
 .filter-btn:hover:not(.active) { color: #ccc; border-color: #444; }

 .add-btn {
 width: 100%;
 padding: 8px;
 background: #ff4d1c;
 color: #fff;
 border: none;
 font-family: 'DM Mono', monospace;
 font-size: 10px;
 letter-spacing: 2px;
 cursor: pointer;
 text-transform: uppercase;
 transition: background 0.15s;
 }
 .add-btn:hover { background: #e63d0f; }

 .set-circle {
 width: 32px; height: 32px;
 border-radius: 50%;
 border: 2px solid #333;
 background: transparent;
 cursor: pointer;
 transition: all 0.2s;
 display: flex; align-items: center; justify-content: center;
 font-size: 14px;
 color: #444;
 }
 .set-circle.done {
 background: #ff4d1c;
 border-color: #ff4d1c;
 color: #fff;
 }
 .set-circle:hover:not(.done) { border-color: #ff4d1c; color: #ff4d1c; }

 .modal-overlay {
 position: fixed; inset: 0;
 background: rgba(0,0,0,0.85);
 display: flex; align-items: center; justify-content: center;
 z-index: 100;
 backdrop-filter: blur(4px);
 }
 .modal {
 background: #0f0f1a;
 border: 1px solid #ff4d1c;
 max-width: 480px;
 width: 90%;
 max-height: 85vh;
 overflow-y: auto;
 position: relative;
 }

 .toast {
 position: fixed;
 bottom: 24px; left: 50%;
 transform: translateX(-50%);
 background: #ff4d1c;
 color: #fff;
 padding: 10px 24px;
 font-size: 11px;
 letter-spacing: 2px;
 z-index: 200;
 animation: fadeInOut 2s ease;
 }
 @keyframes fadeInOut {
 0% { opacity: 0; transform: translateX(-50%) translateY(10px); }
 15% { opacity: 1; transform: translateX(-50%) translateY(0); }
 85% { opacity: 1; }
 100% { opacity: 0; }
 }

 input[type=text] {
 background: #111;
 border: 1px solid #222;
 color: #e8e8f0;
 padding: 8px 12px;
 font-family: 'DM Mono', monospace;
 font-size: 11px;
 outline: none;
 transition: border 0.2s;
 }
 input[type=text]:focus { border-color: #ff4d1c; }
 input[type=text]::placeholder { color: #333; }

 .schedule-move {
 display: flex; align-items: center; gap: 12px;
 padding: 12px;
 background: #111118;
 border: 1px solid #1e1e2e;
 border-radius: 2px;
 transition: border-color 0.2s;
 }
 .schedule-move:hover { border-color: #2a2a4a; }
 `}</style>

 {/* Header */}
 <div style={{ borderBottom: "1px solid #1a1a2a", padding: "0 24px" }}>
 <div style={{ maxWidth: 900, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
 <div style={{ padding: "16px 0" }}>
 <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 28, letterSpacing: 4, color: "#ff4d1c" }}>
 CALISTHENICS
 </div>
 <div style={{ fontSize: 9, letterSpacing: 4, color: "#444", marginTop: -4 }}>
 WEEKLY PLANNER
 </div>
 </div>
 <div style={{ display: "flex", gap: 4 }}>
 <div style={{ textAlign: "right", marginRight: 16 }}>
 <div style={{ fontSize: 22, fontFamily: "'Bebas Neue'", color: "#ff4d1c" }}>{weekTotal}</div>
 <div style={{ fontSize: 9, color: "#444", letterSpacing: 2 }}>MOVES/WEEK</div>
 </div>
 </div>
 </div>

 {/* Nav tabs */}
 <div style={{ maxWidth: 900, margin: "0 auto", display: "flex", gap: 0 }}>
 <button className={`nav-tab ${view === "planner" ? "active" : ""}`} onClick={() => setView("planner")}>
 Planner
 </button>
 <button className={`nav-tab ${view === "library" ? "active" : ""}`} onClick={() => setView("library")}>
 Library
 </button>
 </div>
 </div>

 <div style={{ maxWidth: 900, margin: "0 auto", padding: "24px 24px" }}>

 {/* PLANNER VIEW */}
 {view === "planner" && (
 <div>
 {/* Day selector */}
 <div style={{ display: "flex", gap: 6, marginBottom: 24, flexWrap: "wrap" }}>
 {DAYS.map(day => (
 <button
 key={day}className={`day-btn ${activeDay === day ? "active" : ""}`}
 onClick={() => setActiveDay(day)}
 >
 {day}
 {schedule[day].length > 0 && (
 <span style={{ marginLeft: 6, opacity: 0.7 }}>({schedule[day].length})</span>
 )}
 </button>
 ))}
 </div>

 {/* Day label */}
 <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 16 }}>
 <div style={{ fontFamily: "'Bebas Neue'", fontSize: 40, letterSpacing: 3, lineHeight: 1 }}>
 {activeDay === "Mon" ? "MONDAY" : activeDay === "Tue" ? "TUESDAY" : activeDay === "Wed" ? "WEDNESDAY" :
 activeDay === "Thu" ? "THURSDAY" : activeDay === "Fri" ? "FRIDAY" : activeDay === "Sat" ? "SATURDAY" : "SUNDAY"}
 </div>
 <div style={{ fontSize: 10, color: "#444", letterSpacing: 2 }}>
 {todayMoves.length} MOVEMENTS
 </div>
 </div>

 {todayMoves.length === 0 ? (
 <div style={{
 border: "1px dashed #1e1e2e",
 padding: 48,
 textAlign: "center",
 color: "#333",
 fontSize: 12,
 letterSpacing: 2,
 }}>
 REST DAY — OR ADD MOVEMENTS FROM THE LIBRARY
 </div>
 ) : (
 <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
 {todayMoves.map((move, idx) => {
 const setsCount = parseInt(move.sets.split("×")[0].replace("×", "")) || 3;
 return (
 <div key={move.id} className="schedule-move">
 <div style={{ fontSize: 11, color: "#333", minWidth: 20 }}>{String(idx + 1).padStart(2, "0")}</div>
 <img src={move.image} alt={move.name}
 style={{ width: 56, height: 44, objectFit: "cover", borderRadius: 2, filter: "grayscale(20%)" }} />
 <div style={{ flex: 1 }}>
 <div style={{ fontSize: 13, fontWeight: 500, letterSpacing: 1 }}>{move.name}</div>
 <div style={{ fontSize: 10, color: "#ff4d1c", letterSpacing: 1 }}>{move.sets} · REST {move.rest}</div>
 <div style={{ fontSize: 10, color: "#444" }}>{move.muscles}</div>
 </div>
 {/* Set tracker */}
 <div style={{ display: "flex", gap: 6 }}>
 {Array.from({ length: setsCount }).map((_, si) => {
 const key = `${activeDay}_${move.id}_${si}`;
 const done = completedSets[key];
 return (
 <div key={si}
 className={`set-circle ${done ? "done" : ""}`}
 onClick={() => toggleSet(move.id, si)}
 >
 {done ? "✓" : si + 1}
 </div>
 );
 })}
 </div>
 <button onClick={() => removeFromDay(activeDay, move.id)}
 style={{ background: "none", border: "none", color: "#333", cursor: "pointer", fontSize: 16, padding: "0 4px" }}
 title="Remove">×</button>
 </div>
 );
 })}
 </div>
 )}

 {/* Add movements prompt */}
 <div style={{ marginTop: 24, padding: 16, border: "1px dashed #1e1e2e", borderRadius: 2 }}>
 <div style={{ fontSize: 10, color: "#444", letterSpacing: 2, marginBottom: 12 }}>
 ADD FROM LIBRARY TO {activeDay.toUpperCase()}
 </div>
 <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))", gap: 8 }}>
 {movements.filter(m => !schedule[activeDay].includes(m.id)).slice(0, 6).map(m => (
 <div key={m.id}
 style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 10px", background: "#0d0d16", border: "1px solid #1a1a2a", cursor: "pointer", borderRadius: 2, fontSize: 11 }}onClick={() => addToDay(m.id)}
 >
 <span>{m.emoji}</span>
 <span style={{ letterSpacing: 0.5 }}>{m.name}</span>
 </div>
 ))}
 <div
 style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 10px", background: "#0d0d16", border: "1px dashed #2a2a3a", cursor: "pointer", borderRadius: 2, fontSize: 10, color: "#666", letterSpacing: 1 }}
 onClick={() => setView("library")}
 >
 → FULL LIBRARY
 </div>
 </div>
 </div>

 {/* Week overview */}
 <div style={{ marginTop: 32 }}>
 <div style={{ fontSize: 10, color: "#444", letterSpacing: 3, marginBottom: 12 }}>WEEK OVERVIEW</div>
 <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 4 }}>
 {DAYS.map(day => (
 <div key={day}
 style={{ textAlign: "center", padding: "10px 4px", background: day === activeDay ? "#1a0f0a" : "#0d0d16", border: `1px solid ${day === activeDay ? "#ff4d1c" : "#1a1a2a"}`, cursor: "pointer", borderRadius: 2 }}
 onClick={() => setActiveDay(day)}
 >
 <div style={{ fontSize: 9, color: "#555", letterSpacing: 1, marginBottom: 6 }}>{day}</div>
 <div style={{ fontFamily: "'Bebas Neue'", fontSize: 22, color: schedule[day].length > 0 ? "#ff4d1c" : "#222" }}>
 {schedule[day].length || "·"}
 </div>
 </div>
 ))}
 </div>
 </div>
 </div>
 )}

 {/* LIBRARY VIEW */}
 {view === "library" && (
 <div>
 {/* Filters */}
 <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 16, alignItems: "center" }}>
 <input type="text" placeholder="Search movements..."
 value={search} onChange={e => setSearch(e.target.value)}
 style={{ width: 180 }} />
 <div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>
 {CATEGORIES.map(c => (
 <button key={c} className={`filter-btn ${filterCat === c ? "active" : ""}`} onClick={() => setFilterCat(c)}>{c}</button>
 ))}
 </div>
 <div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>
 {DIFFICULTIES.map(d => (
 <button key={d} className={`filter-btn ${filterDiff === d ? "active" : ""}`} onClick={() => setFilterDiff(d)}>{d}</button>
 ))}
 </div>
 </div>

 <div style={{ fontSize: 10, color: "#333", letterSpacing: 2, marginBottom: 16 }}>
 {filtered.length} MOVEMENTS · ADDING TO {activeDay.toUpperCase()}
 </div>

 <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 12 }}>
 {filtered.map(move => (
 <div key={move.id} className="move-card" onClick={() => setSelectedMove(move)}>
 <div style={{ position: "relative" }}>
 <img src={move.image} alt={move.name}
 onError={e => { e.target.style.display = "none"; }} />
 <div style={{
 position: "absolute", top: 8, right: 8,
 background: "#000a",
 color: difficultyColor[move.difficulty],
 fontSize: 9, padding: "2px 8px", letterSpacing: 1,
 border: `1px solid ${difficultyColor[move.difficulty]}40`
 }}>
 {move.difficulty.toUpperCase()}
 </div>
 <div style={{ position: "absolute", top: 8, left: 8, background: "#000a", fontSize: 9, color: "#888", padding: "2px 8px", letterSpacing: 1 }}>
 {categoryIcon[move.category]} {move.category.toUpperCase()}
 </div>
 </div>
 <div style={{ padding: 12 }}>
 <div style={{ fontSize: 14, fontWeight: 500, letterSpacing: 1, marginBottom: 4 }}>{move.name}</div><div style={{ fontSize: 10, color: "#555", marginBottom: 8, lineHeight: 1.6 }}>{move.muscles}</div>
 <div style={{ fontSize: 10, color: "#ff4d1c", letterSpacing: 1, marginBottom: 10 }}>{move.sets} · {move.rest}</div>
 <button className="add-btn" onClick={e => { e.stopPropagation(); addToDay(move.id); }}>
 + Add to {activeDay}
 </button>
 </div>
 </div>
 ))}
 </div>
 </div>
 )}
 </div>

 {/* Modal */}
 {selectedMove && (
 <div className="modal-overlay" onClick={() => setSelectedMove(null)}>
 <div className="modal" onClick={e => e.stopPropagation()}>
 <img src={selectedMove.image} alt={selectedMove.name}
 style={{ width: "100%", height: 220, objectFit: "cover", filter: "contrast(1.1)" }} />
 <div style={{ padding: 24 }}>
 <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", marginBottom: 16 }}>
 <div>
 <div style={{ fontFamily: "'Bebas Neue'", fontSize: 32, letterSpacing: 3, color: "#ff4d1c" }}>
 {selectedMove.name}
 </div>
 <div style={{ fontSize: 10, color: "#444", letterSpacing: 2 }}>
 {selectedMove.category.toUpperCase()} · <span style={{ color: difficultyColor[selectedMove.difficulty] }}>{selectedMove.difficulty.toUpperCase()}</span>
 </div>
 </div>
 <div style={{ fontSize: 32 }}>{selectedMove.emoji}</div>
 </div>

 <div style={{ fontSize: 12, color: "#888", lineHeight: 1.7, marginBottom: 20 }}>{selectedMove.description}</div>

 <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 20 }}>
 {[["SETS", selectedMove.sets], ["REST", selectedMove.rest], ["MUSCLES", selectedMove.muscles]].map(([label, val]) => (
 <div key={label} style={{ background: "#0a0a14", border: "1px solid #1a1a2a", padding: "10px 14px" }}>
 <div style={{ fontSize: 9, color: "#444", letterSpacing: 2, marginBottom: 4 }}>{label}</div>
 <div style={{ fontSize: 12 }}>{val}</div>
 </div>
 ))}
 </div>

 <div style={{ display: "flex", gap: 8 }}>
 <button className="add-btn" style={{ flex: 1 }}
 onClick={() => { addToDay(selectedMove.id); setSelectedMove(null); }}>
 + Add to {activeDay}
 </button>
 <button onClick={() => setSelectedMove(null)}
 style={{ padding: "8px 20px", background: "transparent", border: "1px solid #333", color: "#666", fontFamily: "'DM Mono'", fontSize: 10, cursor: "pointer", letterSpacing: 1 }}>
 CLOSE
 </button>
 </div>
 </div>
 </div>
 </div>
 )}

 {toast && <div className="toast">{toast}</div>}
</div>

);
}