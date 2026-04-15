import { useState, useCallback } from "react";

// =====================
// 2026 Jリーグ百年構想リーグ チームデータ
// 攻撃力・守備力は実際の得点/失点/試合数から算出
// =====================

// form: 直近5試合 W=勝ち D=引き分け L=負け（新しい順）
// 2026年4月12日時点 実際の試合結果より算出

// J1百年構想リーグ EAST（10クラブ）
const J1_EAST = [
  { id: "kashima",    name: "鹿島アントラーズ",       league: "J1 EAST", attack: 1.78, defense: 0.56, form: ["D","W","W","W","W"] },
  { id: "fc_tokyo",   name: "FC東京",                league: "J1 EAST", attack: 1.45, defense: 0.73, form: ["W","W","W","L","W"] },
  { id: "machida",    name: "FC町田ゼルビア",         league: "J1 EAST", attack: 1.27, defense: 1.36, form: ["W","L","W","W","W"] },
  { id: "frontale",   name: "川崎フロンターレ",       league: "J1 EAST", attack: 1.56, defense: 1.78, form: ["L","W","W","L","L"] },
  { id: "verdyT",     name: "東京ヴェルディ",         league: "J1 EAST", attack: 1.33, defense: 1.56, form: ["D","L","W","L","W"] },
  { id: "mito",       name: "水戸ホーリーホック",     league: "J1 EAST", attack: 1.0,  defense: 1.6,  form: ["L","L","L","D","W"] },
  { id: "urawa",      name: "浦和レッズ",             league: "J1 EAST", attack: 1.44, defense: 1.22, form: ["L","L","W","W","L"] },
  { id: "kashiwa",    name: "柏レイソル",             league: "J1 EAST", attack: 1.4,  defense: 1.4,  form: ["W","L","L","W","L"] },
  { id: "marinos",    name: "横浜F・マリノス",        league: "J1 EAST", attack: 1.3,  defense: 1.8,  form: ["L","W","L","L","L"] },
  { id: "jef",        name: "ジェフユナイテッド千葉", league: "J1 EAST", attack: 1.0,  defense: 1.5,  form: ["L","L","L","L","L"] },
];

// J1百年構想リーグ WEST（10クラブ）
const J1_WEST = [
  { id: "vissel",     name: "ヴィッセル神戸",         league: "J1 WEST", attack: 2.0,  defense: 0.91, form: ["W","W","W","W","W"] },
  { id: "kyoto",      name: "京都サンガF.C.",         league: "J1 WEST", attack: 1.5,  defense: 1.1,  form: ["W","W","L","W","L"] },
  { id: "shimizu",    name: "清水エスパルス",         league: "J1 WEST", attack: 1.18, defense: 0.91, form: ["W","D","W","D","W"] },
  { id: "gamba",      name: "ガンバ大阪",             league: "J1 WEST", attack: 1.3,  defense: 1.2,  form: ["W","D","W","W","L"] },
  { id: "nagoya",     name: "名古屋グランパス",       league: "J1 WEST", attack: 1.6,  defense: 1.3,  form: ["W","D","W","L","W"] },
  { id: "cerezo",     name: "セレッソ大阪",           league: "J1 WEST", attack: 0.8,  defense: 1.0,  form: ["W","L","L","W","L"] },
  { id: "hiroshima",  name: "サンフレッチェ広島",     league: "J1 WEST", attack: 1.3,  defense: 1.4,  form: ["L","L","W","L","W"] },
  { id: "nagasaki",   name: "V・ファーレン長崎",      league: "J1 WEST", attack: 1.0,  defense: 1.5,  form: ["L","W","L","W","L"] },
  { id: "okayama",    name: "ファジアーノ岡山",       league: "J1 WEST", attack: 1.0,  defense: 1.7,  form: ["L","L","L","W","D"] },
  { id: "fukuoka",    name: "アビスパ福岡",           league: "J1 WEST", attack: 0.8,  defense: 1.6,  form: ["L","D","L","L","W"] },
];

// J2百年構想リーグ EAST-A
const J2_EAST_A = [
  { id: "sendai",     name: "ベガルタ仙台",           league: "J2 EAST-A", attack: 1.7,  defense: 0.6,  form: ["W","W","W","W","W"] },
  { id: "shonan",     name: "湘南ベルマーレ",         league: "J2 EAST-A", attack: 1.9,  defense: 0.7,  form: ["W","W","W","W","W"] },
  { id: "akita",      name: "ブラウブリッツ秋田",     league: "J2 EAST-A", attack: 1.3,  defense: 0.7,  form: ["W","W","W","W","L"] },
  { id: "montedio",   name: "モンテディオ山形",       league: "J2 EAST-A", attack: 1.1,  defense: 1.1,  form: ["W","L","W","L","W"] },
  { id: "tochigi",    name: "栃木SC",                league: "J2 EAST-A", attack: 1.8,  defense: 1.8,  form: ["W","L","L","W","L"] },
  { id: "yokohamafc", name: "横浜FC",                league: "J2 EAST-A", attack: 1.6,  defense: 1.7,  form: ["L","W","L","L","W"] },
];

// J2百年構想リーグ EAST-B
const J2_EAST_B = [
  { id: "iwaki",      name: "いわきFC",               league: "J2 EAST-B", attack: 1.6,  defense: 0.9,  form: ["W","W","W","W","L"] },
  { id: "kofu",       name: "ヴァンフォーレ甲府",     league: "J2 EAST-B", attack: 1.3,  defense: 0.7,  form: ["W","W","W","W","L"] },
  { id: "omiya",      name: "RB大宮アルディージャ",   league: "J2 EAST-B", attack: 2.4,  defense: 1.4,  form: ["W","W","W","L","W"] },
  { id: "matsumoto",  name: "松本山雅FC",             league: "J2 EAST-B", attack: 2.2,  defense: 1.2,  form: ["W","W","W","L","W"] },
  { id: "gifu",       name: "FC岐阜",                league: "J2 EAST-B", attack: 1.6,  defense: 1.2,  form: ["W","W","L","W","W"] },
  { id: "fujieda",    name: "藤枝MYFC",              league: "J2 EAST-B", attack: 1.4,  defense: 1.3,  form: ["W","W","L","W","L"] },
  { id: "iwata",      name: "ジュビロ磐田",           league: "J2 EAST-B", attack: 0.6,  defense: 1.2,  form: ["L","L","W","L","L"] },
  { id: "sapporo",    name: "北海道コンサドーレ札幌", league: "J2 EAST-B", attack: 0.8,  defense: 1.5,  form: ["L","L","W","L","L"] },
];

// J2百年構想リーグ WEST-A
const J2_WEST_A = [
  { id: "tokushima",  name: "徳島ヴォルティス",       league: "J2 WEST-A", attack: 2.7,  defense: 0.5,  form: ["W","W","W","W","W"] },
  { id: "toyama",     name: "カターレ富山",           league: "J2 WEST-A", attack: 2.2,  defense: 1.5,  form: ["W","W","W","W","L"] },
  { id: "niigata",    name: "アルビレックス新潟",     league: "J2 WEST-A", attack: 1.1,  defense: 1.1,  form: ["W","W","L","W","L"] },
  { id: "oita",       name: "大分トリニータ",         league: "J2 WEST-A", attack: 1.2,  defense: 1.2,  form: ["W","L","W","W","L"] },
];

// J2百年構想リーグ WEST-B
const J2_WEST_B = [
  { id: "miyazaki",   name: "テゲバジャーロ宮崎",    league: "J2 WEST-B", attack: 2.3,  defense: 0.7,  form: ["W","W","W","W","W"] },
  { id: "kagoshima",  name: "鹿児島ユナイテッドFC",  league: "J2 WEST-B", attack: 1.3,  defense: 0.6,  form: ["W","W","W","W","L"] },
  { id: "tosu",       name: "サガン鳥栖",             league: "J2 WEST-B", attack: 1.0,  defense: 0.9,  form: ["W","L","W","L","W"] },
  { id: "yamaguchi",  name: "レノファ山口FC",         league: "J2 WEST-B", attack: 1.1,  defense: 1.1,  form: ["L","W","L","W","L"] },
];

const ALL_TEAMS = [...J1_EAST, ...J1_WEST, ...J2_EAST_A, ...J2_EAST_B, ...J2_WEST_A, ...J2_WEST_B];

const LEAGUE_GROUPS = {
  "J1 EAST": J1_EAST,
  "J1 WEST": J1_WEST,
  "J2 EAST-A": J2_EAST_A,
  "J2 EAST-B": J2_EAST_B,
  "J2 WEST-A": J2_WEST_A,
  "J2 WEST-B": J2_WEST_B,
};

// =====================
// POISSON MATH
// =====================
function poisson(lambda, k) {
  let logP = k * Math.log(lambda) - lambda;
  for (let i = 1; i <= k; i++) logP -= Math.log(i);
  return Math.exp(logP);
}

function calcProbabilities(home, away, homeAdvantage = 1.15) {
  const leagueAvg = 1.35;
  const homeLambda = home.attack * (away.defense) * leagueAvg * homeAdvantage;
  const awayLambda = away.attack * (home.defense) * leagueAvg;

  let winP = 0, drawP = 0, loseP = 0;
  const maxGoals = 8;

  for (let h = 0; h <= maxGoals; h++) {
    for (let a = 0; a <= maxGoals; a++) {
      const p = poisson(homeLambda, h) * poisson(awayLambda, a);
      if (h > a) winP += p;
      else if (h === a) drawP += p;
      else loseP += p;
    }
  }

  const total = winP + drawP + loseP;
  return {
    win: Math.round((winP / total) * 100),
    draw: Math.round((drawP / total) * 100),
    lose: Math.round((loseP / total) * 100),
    homeLambda: homeLambda.toFixed(2),
    awayLambda: awayLambda.toFixed(2),
  };
}

function getFormScore(results) {
  if (!results || results.length === 0) return 50;
  const pts = results.slice(0, 5).reduce((acc, r) => {
    if (r === "W") return acc + 3;
    if (r === "D") return acc + 1;
    return acc;
  }, 0);
  return Math.round((pts / 15) * 100);
}

function getRecommendation(win, draw, lose) {
  if (win >= 60) return { label: "◎ ホーム勝ち", color: "#22c55e" };
  if (win >= 45) return { label: "○ ホーム優勢", color: "#86efac" };
  if (lose >= 60) return { label: "◎ アウェイ勝ち", color: "#f97316" };
  if (lose >= 45) return { label: "○ アウェイ優勢", color: "#fdba74" };
  if (draw >= 30) return { label: "△ 引き分け注意", color: "#a78bfa" };
  return { label: "？ 混戦", color: "#94a3b8" };
}

// =====================
// COMPONENTS
// =====================
const formOptions = ["W", "D", "L"];

function FormInput({ value, onChange, label }) {
  return (
    <div style={{ marginBottom: 8 }}>
      <div style={{ fontSize: 11, color: "#94a3b8", marginBottom: 4 }}>{label}（直近5試合）</div>
      <div style={{ display: "flex", gap: 4 }}>
        {[0,1,2,3,4].map(i => (
          <select
            key={i}
            value={value[i] || ""}
            onChange={e => {
              const next = [...value];
              next[i] = e.target.value;
              onChange(next);
            }}
            style={{
              background: value[i] === "W" ? "#166534" : value[i] === "D" ? "#312e81" : value[i] === "L" ? "#7f1d1d" : "#1e293b",
              color: "#fff",
              border: "1px solid #334155",
              borderRadius: 6,
              padding: "4px 2px",
              fontSize: 13,
              width: 42,
              cursor: "pointer",
            }}
          >
            <option value="">-</option>
            {formOptions.map(o => <option key={o} value={o}>{o}</option>)}
          </select>
        ))}
      </div>
    </div>
  );
}

function ProbBar({ label, value, color, emoji }) {
  return (
    <div style={{ marginBottom: 10 }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
        <span style={{ fontSize: 13, color: "#cbd5e1" }}>{emoji} {label}</span>
        <span style={{ fontSize: 16, fontWeight: 700, color }}>{value}%</span>
      </div>
      <div style={{ background: "#1e293b", borderRadius: 99, height: 8, overflow: "hidden" }}>
        <div style={{
          width: `${value}%`,
          height: "100%",
          background: color,
          borderRadius: 99,
          transition: "width 0.8s cubic-bezier(.4,0,.2,1)",
        }} />
      </div>
    </div>
  );
}

// =====================
// MAIN APP
// =====================
export default function TotoPredictor() {
  const [homeId, setHomeId] = useState("");
  const [awayId, setAwayId] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [aiComment, setAiComment] = useState("");
  const [aiLoading, setAiLoading] = useState(false);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [homeAdv, setHomeAdv] = useState(1.15);

  const homeTeam = ALL_TEAMS.find(t => t.id === homeId);
  const awayTeam = ALL_TEAMS.find(t => t.id === awayId);

  const handlePredict = useCallback(() => {
    if (!homeTeam || !awayTeam) return;
    setLoading(true);
    setAiComment("");

    // チームデータの直近フォームを自動適用
    const homeFormMod = homeTeam.attack * (1 + (getFormScore(homeTeam.form || []) - 50) / 200);
    const awayFormMod = awayTeam.attack * (1 + (getFormScore(awayTeam.form || []) - 50) / 200);

    const modHome = { ...homeTeam, attack: homeFormMod };
    const modAway = { ...awayTeam, attack: awayFormMod };

    const probs = calcProbabilities(modHome, modAway, homeAdv);
    setTimeout(() => {
      setResult(probs);
      setLoading(false);
    }, 500);
  }, [homeTeam, awayTeam, homeAdv]);

  const handleAI = async () => {
    if (!result || !homeTeam || !awayTeam) return;
    setAiLoading(true);
    setAiComment("");
    try {
      const prompt = `あなたはサッカー専門家です。以下のtoto予想データを分析して、日本語で簡潔なコメントをしてください。
試合: ${homeTeam.name} vs ${awayTeam.name}
ホーム期待得点: ${result.homeLambda} / アウェイ期待得点: ${result.awayLambda}
勝率: ホーム${result.win}% / 引き分け${result.draw}% / アウェイ${result.lose}%
ホームフォーム: ${(homeTeam.form||[]).join("")} / アウェイフォーム: ${(awayTeam.form||[]).join("")}

必ずJSON形式のみで返してください（他のテキスト不要）:
{"comment": "ここに80字以内の予想コメント", "tip": "ここに購入アドバイス30字以内"}`;

      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 300,
          messages: [{ role: "user", content: prompt }],
        }),
      });
      const data = await res.json();
      const text = data.content?.map(c => c.text || "").join("") || "";
      const clean = text.replace(/```json|```/g, "").trim();
      const parsed = JSON.parse(clean);
      setAiComment(parsed);
    } catch (e) {
      setAiComment({ comment: "AI分析の取得に失敗しました。", tip: "" });
    }
    setAiLoading(false);
  };

  const rec = result ? getRecommendation(result.win, result.draw, result.lose) : null;

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #0a0f1e 0%, #0f172a 50%, #0a1628 100%)",
      fontFamily: "'Noto Sans JP', 'Hiragino Sans', sans-serif",
      color: "#e2e8f0",
      padding: "0 0 40px",
    }}>
      {/* HEADER */}
      <div style={{
        background: "linear-gradient(90deg, #1e3a5f 0%, #0f2847 100%)",
        borderBottom: "2px solid #1d4ed8",
        padding: "20px 24px 16px",
        position: "relative",
        overflow: "hidden",
      }}>
        <div style={{
          position: "absolute", top: -20, right: -20,
          width: 120, height: 120,
          background: "radial-gradient(circle, rgba(29,78,216,0.3) 0%, transparent 70%)",
          borderRadius: "50%",
        }} />
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{
            background: "#1d4ed8",
            borderRadius: 10,
            width: 40, height: 40,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 20,
          }}>⚽</div>
          <div>
            <div style={{ fontSize: 20, fontWeight: 900, letterSpacing: 2, color: "#fff" }}>
              TOTO PREDICTOR
            </div>
            <div style={{ fontSize: 11, color: "#93c5fd", letterSpacing: 1 }}>
              2026 Jリーグ百年構想リーグ 予想ツール
            </div>
          </div>
        </div>
      </div>

      <div style={{ padding: "20px 16px", maxWidth: 480, margin: "0 auto" }}>

        {/* TEAM SELECTION */}
        <div style={{
          background: "rgba(30,41,59,0.8)",
          border: "1px solid #1e3a5f",
          borderRadius: 16,
          padding: 20,
          marginBottom: 16,
        }}>
          <div style={{ fontSize: 12, color: "#64748b", letterSpacing: 1, marginBottom: 14, fontWeight: 700 }}>
            ▌ 対戦カード設定
          </div>

          {/* Home */}
          <div style={{ marginBottom: 16 }}>
            <div style={{ fontSize: 11, color: "#3b82f6", marginBottom: 6, fontWeight: 700, letterSpacing: 1 }}>
              🏠 ホームチーム
            </div>
            <select
              value={homeId}
              onChange={e => setHomeId(e.target.value)}
              style={{
                width: "100%", padding: "10px 12px",
                background: "#0f172a", color: "#e2e8f0",
                border: "1px solid #1d4ed8", borderRadius: 10,
                fontSize: 14, cursor: "pointer", outline: "none",
              }}
            >
              <option value="">チームを選択...</option>
              {Object.entries(LEAGUE_GROUPS).map(([group, teams]) => (
                <optgroup key={group} label={group}>
                  {teams.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
                </optgroup>
              ))}
            </select>
          </div>

          {/* VS divider */}
          <div style={{ textAlign: "center", margin: "4px 0 16px", fontSize: 18, fontWeight: 900, color: "#475569" }}>
            VS
          </div>

          {/* Away */}
          <div style={{ marginBottom: 16 }}>
            <div style={{ fontSize: 11, color: "#f97316", marginBottom: 6, fontWeight: 700, letterSpacing: 1 }}>
              ✈️ アウェイチーム
            </div>
            <select
              value={awayId}
              onChange={e => setAwayId(e.target.value)}
              style={{
                width: "100%", padding: "10px 12px",
                background: "#0f172a", color: "#e2e8f0",
                border: "1px solid #ea580c", borderRadius: 10,
                fontSize: 14, cursor: "pointer", outline: "none",
              }}
            >
              <option value="">チームを選択...</option>
              {Object.entries(LEAGUE_GROUPS).map(([group, teams]) => (
                <optgroup key={group} label={group}>
                  {teams.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
                </optgroup>
              ))}
            </select>
          </div>
        </div>

        {/* FORM INPUT */}
        <div style={{
          background: "rgba(30,41,59,0.8)",
          border: "1px solid #1e293b",
          borderRadius: 16,
          padding: 20,
          marginBottom: 16,
        }}>
          <div style={{ fontSize: 12, color: "#64748b", letterSpacing: 1, marginBottom: 14, fontWeight: 700 }}>
            ▌ 直近フォーム（自動）
          </div>
          {(homeTeam || awayTeam) ? (
            [homeTeam, awayTeam].filter(Boolean).map(team => (
              <div key={team.id} style={{ marginBottom: 10 }}>
                <div style={{ fontSize: 11, color: "#94a3b8", marginBottom: 6 }}>
                  {team.id === homeId ? "🏠" : "✈️"} {team.name}
                </div>
                <div style={{ display: "flex", gap: 4 }}>
                  {(team.form || []).map((r, i) => (
                    <div key={i} style={{
                      width: 34, height: 28,
                      borderRadius: 6,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: 12, fontWeight: 700,
                      background: r === "W" ? "#166534" : r === "D" ? "#312e81" : "#7f1d1d",
                      color: r === "W" ? "#4ade80" : r === "D" ? "#a5b4fc" : "#fca5a5",
                      border: `1px solid ${r === "W" ? "#15803d" : r === "D" ? "#4338ca" : "#b91c1c"}`,
                    }}>{r}</div>
                  ))}
                  <div style={{ fontSize: 10, color: "#475569", alignSelf: "center", marginLeft: 4 }}>
                    ← 新
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div style={{ color: "#475569", fontSize: 13 }}>チームを選択すると直近フォームが表示されます</div>
          )}
          <div style={{ fontSize: 10, color: "#334155", marginTop: 8 }}>
            ※ 2026年4月12日時点のデータ（新しい順）
          </div>
        </div>

        {/* ADVANCED */}
        <div style={{ marginBottom: 16 }}>
          <button
            onClick={() => setShowAdvanced(!showAdvanced)}
            style={{
              background: "none", border: "1px solid #1e3a5f",
              color: "#64748b", borderRadius: 10, padding: "8px 14px",
              fontSize: 12, cursor: "pointer", width: "100%",
            }}
          >
            {showAdvanced ? "▲" : "▼"} 詳細設定（ホームアドバンテージ）
          </button>
          {showAdvanced && (
            <div style={{
              background: "rgba(30,41,59,0.6)", border: "1px solid #1e293b",
              borderRadius: "0 0 12px 12px", padding: 16,
            }}>
              <div style={{ fontSize: 12, color: "#94a3b8", marginBottom: 8 }}>
                ホームアドバンテージ係数: <strong style={{ color: "#e2e8f0" }}>{homeAdv}</strong>
              </div>
              <input
                type="range" min="1.0" max="1.4" step="0.05"
                value={homeAdv}
                onChange={e => setHomeAdv(parseFloat(e.target.value))}
                style={{ width: "100%", accentColor: "#1d4ed8" }}
              />
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10, color: "#475569" }}>
                <span>1.0（補正なし）</span><span>1.4（強補正）</span>
              </div>
            </div>
          )}
        </div>

        {/* PREDICT BUTTON */}
        <button
          onClick={handlePredict}
          disabled={!homeTeam || !awayTeam || loading || homeId === awayId}
          style={{
            width: "100%",
            padding: "16px",
            background: (!homeTeam || !awayTeam || homeId === awayId)
              ? "#1e293b"
              : "linear-gradient(90deg, #1d4ed8 0%, #2563eb 100%)",
            color: (!homeTeam || !awayTeam || homeId === awayId) ? "#475569" : "#fff",
            border: "none",
            borderRadius: 14,
            fontSize: 16,
            fontWeight: 800,
            letterSpacing: 2,
            cursor: (!homeTeam || !awayTeam || homeId === awayId) ? "not-allowed" : "pointer",
            marginBottom: 20,
            transition: "all 0.2s",
            boxShadow: (!homeTeam || !awayTeam || homeId === awayId) ? "none" : "0 4px 20px rgba(29,78,216,0.4)",
          }}
        >
          {loading ? "⚙️ 計算中..." : "⚽ 予想を計算する"}
        </button>

        {/* RESULT */}
        {result && (
          <div style={{
            background: "rgba(15,23,42,0.95)",
            border: "1px solid #1d4ed8",
            borderRadius: 20,
            padding: 24,
            marginBottom: 16,
            animation: "fadeIn 0.5s ease",
          }}>
            {/* Match title */}
            <div style={{ textAlign: "center", marginBottom: 20 }}>
              <div style={{ fontSize: 13, color: "#64748b", marginBottom: 6 }}>予想結果</div>
              <div style={{ fontSize: 15, fontWeight: 700 }}>
                <span style={{ color: "#60a5fa" }}>{homeTeam?.name}</span>
                <span style={{ color: "#475569", margin: "0 8px" }}>vs</span>
                <span style={{ color: "#fb923c" }}>{awayTeam?.name}</span>
              </div>
            </div>

            {/* Probability bars */}
            <ProbBar label={`${homeTeam?.name} 勝ち`} value={result.win} color="#3b82f6" emoji="🏠" />
            <ProbBar label="引き分け" value={result.draw} color="#a78bfa" emoji="🤝" />
            <ProbBar label={`${awayTeam?.name} 勝ち`} value={result.lose} color="#f97316" emoji="✈️" />

            {/* Expected goals */}
            <div style={{
              display: "flex", justifyContent: "center", gap: 24,
              background: "#0f172a", borderRadius: 12, padding: "12px 16px",
              marginTop: 16, marginBottom: 16,
            }}>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontSize: 22, fontWeight: 900, color: "#60a5fa" }}>{result.homeLambda}</div>
                <div style={{ fontSize: 10, color: "#475569" }}>ホーム期待得点</div>
              </div>
              <div style={{ fontSize: 20, color: "#1e3a5f", alignSelf: "center" }}>–</div>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontSize: 22, fontWeight: 900, color: "#fb923c" }}>{result.awayLambda}</div>
                <div style={{ fontSize: 10, color: "#475569" }}>アウェイ期待得点</div>
              </div>
            </div>

            {/* Recommendation */}
            <div style={{
              textAlign: "center",
              background: `${rec.color}22`,
              border: `1px solid ${rec.color}44`,
              borderRadius: 12, padding: "10px 0",
              fontSize: 15, fontWeight: 700, color: rec.color,
              marginBottom: 16,
            }}>
              {rec.label}
            </div>

            {/* AI Button */}
            <button
              onClick={handleAI}
              disabled={aiLoading}
              style={{
                width: "100%",
                padding: "12px",
                background: aiLoading ? "#1e293b" : "linear-gradient(90deg, #4c1d95, #6d28d9)",
                color: aiLoading ? "#475569" : "#e9d5ff",
                border: "none",
                borderRadius: 12,
                fontSize: 14,
                fontWeight: 700,
                cursor: aiLoading ? "not-allowed" : "pointer",
                letterSpacing: 1,
              }}
            >
              {aiLoading ? "🤖 AI分析中..." : "🤖 AIにコメントをもらう"}
            </button>

            {/* AI Comment */}
            {aiComment && (
              <div style={{
                marginTop: 14,
                background: "rgba(109,40,217,0.1)",
                border: "1px solid #4c1d95",
                borderRadius: 12, padding: 16,
              }}>
                <div style={{ fontSize: 13, color: "#c4b5fd", lineHeight: 1.7, marginBottom: 8 }}>
                  💬 {aiComment.comment}
                </div>
                {aiComment.tip && (
                  <div style={{
                    fontSize: 12, color: "#a78bfa",
                    background: "rgba(109,40,217,0.2)", borderRadius: 8,
                    padding: "6px 10px",
                  }}>
                    🎯 {aiComment.tip}
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* LEGEND */}
        <div style={{
          background: "rgba(15,23,42,0.6)",
          border: "1px solid #1e293b",
          borderRadius: 12, padding: 16,
          fontSize: 11, color: "#475569", lineHeight: 1.8,
        }}>
          <div style={{ fontWeight: 700, marginBottom: 6, color: "#64748b" }}>📊 計算方法について</div>
          ポアソン分布モデルを使用。チームの攻撃力・守備力・直近フォーム・ホームアドバンテージを組み合わせて期待得点を算出し、全スコアパターンから勝敗確率を計算しています。
        </div>
      </div>

      <style>{`
        @keyframes fadeIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
        select option { background: #0f172a; }
      `}</style>
    </div>
  );
}