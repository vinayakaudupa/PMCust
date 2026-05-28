import { useState } from "react";

const COLORS = {
  bg: "#0a0b0f",
  surface: "#111318",
  surfaceHover: "#161921",
  border: "#1e2028",
  borderLight: "#252830",
  accent: "#6c63ff",
  accentDim: "#6c63ff22",
  accentHover: "#7d75ff",
  green: "#22c55e",
  greenDim: "#22c55e18",
  red: "#ef4444",
  redDim: "#ef444418",
  yellow: "#f59e0b",
  yellowDim: "#f59e0b18",
  blue: "#3b82f6",
  blueDim: "#3b82f618",
  purple: "#a855f7",
  purpleDim: "#a855f718",
  pink: "#ec4899",
  pinkDim: "#ec489918",
  text: "#e8eaf0",
  textMuted: "#6b7280",
  textDim: "#9ca3af",
};

const CATEGORY_META = {
  Bug: { color: COLORS.red, bg: COLORS.redDim, icon: "🐛" },
  "Feature Request": { color: COLORS.blue, bg: COLORS.blueDim, icon: "✨" },
  Complaint: { color: COLORS.yellow, bg: COLORS.yellowDim, icon: "⚠️" },
  Appreciation: { color: COLORS.green, bg: COLORS.greenDim, icon: "💚" },
  "Payment Issue": { color: COLORS.pink, bg: COLORS.pinkDim, icon: "💳" },
  "UX/UI Issue": { color: COLORS.purple, bg: COLORS.purpleDim, icon: "🎨" },
};

const SENTIMENT_META = {
  Positive: { color: COLORS.green, icon: "↑" },
  Neutral: { color: COLORS.textDim, icon: "→" },
  Negative: { color: COLORS.red, icon: "↓" },
  Critical: { color: COLORS.pink, icon: "⚡" },
};

const PRIORITY_META = {
  P0: { color: COLORS.red, label: "Critical" },
  P1: { color: COLORS.yellow, label: "High" },
  P2: { color: COLORS.blue, label: "Medium" },
  P3: { color: COLORS.textDim, label: "Low" },
};

const feedbackData = [
  {
    id: "FB-001", title: "Payment gateway crashes on mobile Safari",
    category: "Payment Issue", sentiment: "Critical", priority: "P0",
    date: "2026-05-27", user: "rahul.sharma@corp.in", status: "Open",
    count: 14, score: 98,
    summary: "Multiple users report checkout fails silently on iOS Safari 17+. No error shown. Cart empties.",
    action: "Escalate to engineering. Hotfix required within 24h.",
    raw: "I tried to pay 3 times on my iPhone and it just kept refreshing. My cart disappeared. Lost 2 hours.",
  },
  {
    id: "FB-002", title: "Dark mode support missing across settings pages",
    category: "UX/UI Issue", sentiment: "Negative", priority: "P1",
    date: "2026-05-26", user: "priya.mehta@startup.io", status: "In Review",
    count: 31, score: 87,
    summary: "Settings pages don't respect system dark mode. High contrast issues reported.",
    action: "Add to Q3 design sprint. CSS variable audit needed.",
    raw: "Every page is dark except settings. My eyes hurt. Please fix this ASAP.",
  },
  {
    id: "FB-003", title: "Bulk export to CSV for analytics data",
    category: "Feature Request", sentiment: "Neutral", priority: "P1",
    date: "2026-05-25", user: "ananya.krishna@fintech.co", status: "Backlog",
    count: 47, score: 82,
    summary: "PMs and analysts request bulk CSV/Excel export. Currently manual copy-paste only.",
    action: "Add to product backlog. High frequency — consider Q3 milestone.",
    raw: "We need to export reports to Excel every week. Please add a download button somewhere.",
  },
  {
    id: "FB-004", title: "Onboarding flow is confusing for new users",
    category: "UX/UI Issue", sentiment: "Negative", priority: "P1",
    date: "2026-05-24", user: "vikram.nair@saas.io", status: "In Review",
    count: 22, score: 79,
    summary: "Step 3 of onboarding loses 60% of new users. CTA is below fold on mobile.",
    action: "A/B test revised onboarding. Scroll-depth analysis recommended.",
    raw: "I didn't even know how to finish setting up. The next button was hidden.",
  },
  {
    id: "FB-005", title: "API rate limit too restrictive for enterprise use",
    category: "Complaint", sentiment: "Negative", priority: "P1",
    date: "2026-05-23", user: "rohan.gupta@enterprise.net", status: "Open",
    count: 9, score: 75,
    summary: "Enterprise customers hitting 100 req/min cap. Blocks automation workflows.",
    action: "Review tiered rate limit plan. Reach out to affected enterprise accounts.",
    raw: "Our team's automation breaks every day because of rate limits. We pay for enterprise tier.",
  },
  {
    id: "FB-006", title: "Notification emails are extremely helpful",
    category: "Appreciation", sentiment: "Positive", priority: "P3",
    date: "2026-05-22", user: "sneha.patel@media.co", status: "Closed",
    count: 18, score: 40,
    summary: "Users praise the new digest email format. Personalization well received.",
    action: "Document as success pattern. Share with marketing team.",
    raw: "The weekly digest email is so well designed. Saves me so much time. Keep it up!",
  },
  {
    id: "FB-007", title: "Kanban view for project tasks",
    category: "Feature Request", sentiment: "Neutral", priority: "P2",
    date: "2026-05-21", user: "kartik.iyer@agency.io", status: "Backlog",
    count: 53, score: 70,
    summary: "Most-requested feature: drag-and-drop Kanban board for task management.",
    action: "Add to H2 roadmap. Competitor analysis recommended.",
    raw: "Please add a kanban board. Linear and Notion both have it. We'd switch fully if you did.",
  },
  {
    id: "FB-008", title: "Two-factor auth setup keeps failing",
    category: "Bug", sentiment: "Critical", priority: "P0",
    date: "2026-05-20", user: "divya.menon@bank.in", status: "Open",
    count: 11, score: 95,
    summary: "2FA QR code not rendering for 12% of users on first login. TOTP tokens rejected.",
    action: "Critical security bug. Escalate to security team immediately.",
    raw: "I cannot enable 2FA. The QR code doesn't show up. I've tried 5 different authenticators.",
  },
];

const weeklyData = [
  { week: "Apr W4", total: 34, bugs: 8, features: 12, complaints: 9, appreciation: 5 },
  { week: "May W1", total: 41, bugs: 11, features: 15, complaints: 10, appreciation: 5 },
  { week: "May W2", total: 38, bugs: 7, features: 18, complaints: 8, appreciation: 5 },
  { week: "May W3", total: 56, bugs: 16, features: 20, complaints: 12, appreciation: 8 },
  { week: "May W4", total: 72, bugs: 19, features: 24, complaints: 18, appreciation: 11 },
];

const Tag = ({ children, color, bg }) => (
  <span style={{
    display: "inline-flex", alignItems: "center", gap: 4,
    padding: "2px 8px", borderRadius: 4, fontSize: 11,
    fontWeight: 600, letterSpacing: "0.03em",
    color, backgroundColor: bg, border: `1px solid ${color}33`,
  }}>{children}</span>
);

const PriorityBadge = ({ p }) => {
  const m = PRIORITY_META[p];
  return <Tag color={m.color} bg={m.color + "18"}>{p} · {m.label}</Tag>;
};

const CategoryBadge = ({ cat }) => {
  const m = CATEGORY_META[cat];
  return <Tag color={m.color} bg={m.bg}>{m.icon} {cat}</Tag>;
};

const SentimentBadge = ({ s }) => {
  const m = SENTIMENT_META[s];
  return <Tag color={m.color} bg={m.color + "18"}>{m.icon} {s}</Tag>;
};

const MiniBar = ({ value, max, color }) => (
  <div style={{ background: COLORS.border, borderRadius: 2, height: 4, width: "100%", overflow: "hidden" }}>
    <div style={{ width: `${(value / max) * 100}%`, height: "100%", background: color, borderRadius: 2, transition: "width 0.6s ease" }} />
  </div>
);

const StatCard = ({ label, value, sub, color, trend }) => (
  <div style={{
    background: COLORS.surface, border: `1px solid ${COLORS.border}`,
    borderRadius: 10, padding: "18px 20px", flex: 1, minWidth: 0,
  }}>
    <div style={{ fontSize: 11, color: COLORS.textMuted, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 8 }}>{label}</div>
    <div style={{ fontSize: 28, fontWeight: 700, color: color || COLORS.text, fontFamily: "'DM Mono', monospace", lineHeight: 1 }}>{value}</div>
    {sub && <div style={{ fontSize: 12, color: COLORS.textMuted, marginTop: 6 }}>{sub}</div>}
    {trend !== undefined && (
      <div style={{ fontSize: 12, color: trend > 0 ? COLORS.red : COLORS.green, marginTop: 4 }}>
        {trend > 0 ? "↑" : "↓"} {Math.abs(trend)}% vs last week
      </div>
    )}
  </div>
);

const navItems = [
  { id: "overview", label: "Overview", icon: "▦" },
  { id: "high-priority", label: "High Priority", icon: "⚡" },
  { id: "features", label: "Feature Board", icon: "✦" },
  { id: "analytics", label: "Analytics", icon: "◈" },
  { id: "workflow", label: "Workflow", icon: "⬡" },
  { id: "detail", label: "Feedback Detail", icon: "◉" },
  { id: "form", label: "Customer Form", icon: "◻" },
];

// ─── VIEWS ────────────────────────────────────────────────────────────────────

function OverviewView({ onSelectItem }) {
  const p0p1 = feedbackData.filter(f => f.priority === "P0" || f.priority === "P1");
  const catCounts = {};
  feedbackData.forEach(f => { catCounts[f.category] = (catCounts[f.category] || 0) + 1; });
  const maxCat = Math.max(...Object.values(catCounts));

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      {/* Stats Row */}
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
        <StatCard label="Total Feedback" value="241" sub="This month" color={COLORS.text} trend={28} />
        <StatCard label="Open Issues" value="34" sub="Needs attention" color={COLORS.red} trend={12} />
        <StatCard label="Resolved" value="189" sub="This month" color={COLORS.green} trend={-5} />
        <StatCard label="Avg Priority Score" value="76.2" sub="Out of 100" color={COLORS.accent} />
      </div>

      <div style={{ display: "flex", gap: 16 }}>
        {/* Category Breakdown */}
        <div style={{ background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 10, padding: 20, flex: 1 }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: COLORS.text, marginBottom: 16 }}>Category Breakdown</div>
          {Object.entries(catCounts).sort((a, b) => b[1] - a[1]).map(([cat, count]) => {
            const m = CATEGORY_META[cat];
            return (
              <div key={cat} style={{ marginBottom: 14 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
                  <span style={{ fontSize: 12, color: m.color }}>{m.icon} {cat}</span>
                  <span style={{ fontSize: 12, color: COLORS.textMuted, fontFamily: "monospace" }}>{count}</span>
                </div>
                <MiniBar value={count} max={maxCat} color={m.color} />
              </div>
            );
          })}
        </div>

        {/* Sentiment Breakdown */}
        <div style={{ background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 10, padding: 20, width: 200 }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: COLORS.text, marginBottom: 16 }}>Sentiment</div>
          {[
            { s: "Critical", v: 19 },
            { s: "Negative", v: 48 },
            { s: "Neutral", v: 62 },
            { s: "Positive", v: 31 },
          ].map(({ s, v }) => {
            const m = SENTIMENT_META[s];
            const pct = Math.round((v / 160) * 100);
            return (
              <div key={s} style={{ marginBottom: 14 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
                  <span style={{ fontSize: 12, color: m.color }}>{m.icon} {s}</span>
                  <span style={{ fontSize: 12, color: COLORS.textMuted }}>{pct}%</span>
                </div>
                <MiniBar value={v} max={160} color={m.color} />
              </div>
            );
          })}
        </div>
      </div>

      {/* Recent P0/P1 Table */}
      <div style={{ background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 10, overflow: "hidden" }}>
        <div style={{ padding: "16px 20px", borderBottom: `1px solid ${COLORS.border}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: COLORS.text }}>⚡ Critical & High Priority</div>
          <span style={{ fontSize: 11, color: COLORS.textMuted }}>{p0p1.length} items</span>
        </div>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ borderBottom: `1px solid ${COLORS.border}` }}>
              {["ID", "Title", "Category", "Sentiment", "Priority", "Score", "Status"].map(h => (
                <th key={h} style={{ padding: "10px 16px", textAlign: "left", fontSize: 11, color: COLORS.textMuted, fontWeight: 500, letterSpacing: "0.06em", textTransform: "uppercase" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {p0p1.map(f => (
              <tr key={f.id} onClick={() => onSelectItem(f)}
                style={{ borderBottom: `1px solid ${COLORS.border}`, cursor: "pointer", transition: "background 0.15s" }}
                onMouseEnter={e => e.currentTarget.style.background = COLORS.surfaceHover}
                onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
                <td style={{ padding: "12px 16px", fontSize: 12, color: COLORS.accent, fontFamily: "monospace" }}>{f.id}</td>
                <td style={{ padding: "12px 16px", fontSize: 13, color: COLORS.text, maxWidth: 280 }}>
                  <div style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{f.title}</div>
                </td>
                <td style={{ padding: "12px 16px" }}><CategoryBadge cat={f.category} /></td>
                <td style={{ padding: "12px 16px" }}><SentimentBadge s={f.sentiment} /></td>
                <td style={{ padding: "12px 16px" }}><PriorityBadge p={f.priority} /></td>
                <td style={{ padding: "12px 16px", fontSize: 13, color: f.score >= 90 ? COLORS.red : f.score >= 70 ? COLORS.yellow : COLORS.textDim, fontFamily: "monospace", fontWeight: 600 }}>{f.score}</td>
                <td style={{ padding: "12px 16px" }}>
                  <Tag color={f.status === "Open" ? COLORS.red : f.status === "In Review" ? COLORS.yellow : COLORS.green}
                    bg={(f.status === "Open" ? COLORS.red : f.status === "In Review" ? COLORS.yellow : COLORS.green) + "18"}>
                    {f.status}
                  </Tag>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function HighPriorityView({ onSelectItem }) {
  const items = feedbackData.filter(f => f.priority === "P0" || f.priority === "P1")
    .sort((a, b) => b.score - a.score);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div style={{ display: "flex", gap: 12 }}>
        <StatCard label="P0 Critical" value={items.filter(f => f.priority === "P0").length} color={COLORS.red} sub="Immediate action" />
        <StatCard label="P1 High" value={items.filter(f => f.priority === "P1").length} color={COLORS.yellow} sub="Resolve this sprint" />
        <StatCard label="Avg Score" value={Math.round(items.reduce((s, f) => s + f.score, 0) / items.length)} color={COLORS.accent} sub="Priority score" />
      </div>
      {items.map(f => (
        <div key={f.id} onClick={() => onSelectItem(f)}
          style={{ background: COLORS.surface, border: `1px solid ${f.priority === "P0" ? COLORS.red + "55" : COLORS.border}`, borderRadius: 10, padding: 20, cursor: "pointer", transition: "all 0.15s" }}
          onMouseEnter={e => { e.currentTarget.style.background = COLORS.surfaceHover; e.currentTarget.style.borderColor = COLORS.accent + "55"; }}
          onMouseLeave={e => { e.currentTarget.style.background = COLORS.surface; e.currentTarget.style.borderColor = f.priority === "P0" ? COLORS.red + "55" : COLORS.border; }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
            <div>
              <div style={{ display: "flex", gap: 8, marginBottom: 6, flexWrap: "wrap" }}>
                <span style={{ fontSize: 11, color: COLORS.accent, fontFamily: "monospace" }}>{f.id}</span>
                <PriorityBadge p={f.priority} />
                <CategoryBadge cat={f.category} />
                <SentimentBadge s={f.sentiment} />
              </div>
              <div style={{ fontSize: 15, fontWeight: 600, color: COLORS.text }}>{f.title}</div>
            </div>
            <div style={{ textAlign: "right", flexShrink: 0, marginLeft: 16 }}>
              <div style={{ fontSize: 24, fontWeight: 700, color: f.score >= 90 ? COLORS.red : COLORS.yellow, fontFamily: "monospace" }}>{f.score}</div>
              <div style={{ fontSize: 10, color: COLORS.textMuted }}>score</div>
            </div>
          </div>
          <div style={{ fontSize: 13, color: COLORS.textDim, marginBottom: 10, lineHeight: 1.6 }}>{f.summary}</div>
          <div style={{ background: COLORS.accentDim, border: `1px solid ${COLORS.accent}22`, borderRadius: 6, padding: "8px 12px", fontSize: 12, color: COLORS.accent }}>
            💡 {f.action}
          </div>
          <div style={{ display: "flex", gap: 16, marginTop: 12 }}>
            <span style={{ fontSize: 11, color: COLORS.textMuted }}>👤 {f.user}</span>
            <span style={{ fontSize: 11, color: COLORS.textMuted }}>🔄 {f.count} occurrences</span>
            <span style={{ fontSize: 11, color: COLORS.textMuted }}>📅 {f.date}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

function FeatureBoardView({ onSelectItem }) {
  const features = feedbackData.filter(f => f.category === "Feature Request").sort((a, b) => b.count - a.count);
  const cols = ["Backlog", "In Review", "In Progress", "Done"];
  const grouped = {};
  cols.forEach(c => grouped[c] = []);
  features.forEach(f => { if (grouped[f.status]) grouped[f.status].push(f); else grouped["Backlog"].push(f); });
  // Force distribution for demo
  if (features.length > 0) {
    grouped["Backlog"] = features.filter((_, i) => i % 3 === 0);
    grouped["In Review"] = features.filter((_, i) => i % 3 === 1);
    grouped["In Progress"] = features.filter((_, i) => i % 3 === 2);
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div style={{ display: "flex", gap: 12 }}>
        <StatCard label="Total Requests" value={features.length} sub="Unique features" color={COLORS.blue} />
        <StatCard label="Most Requested" value={features[0]?.count || 0} sub={features[0]?.title?.slice(0, 20) + "…" || ""} color={COLORS.accent} />
        <StatCard label="Avg Votes" value={Math.round(features.reduce((s, f) => s + f.count, 0) / (features.length || 1))} sub="Per feature" color={COLORS.purple} />
      </div>
      <div style={{ display: "flex", gap: 12, overflowX: "auto", paddingBottom: 4 }}>
        {cols.map(col => (
          <div key={col} style={{ minWidth: 260, flex: 1, background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 10, padding: 16 }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: COLORS.textDim, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 14 }}>
              {col} <span style={{ color: COLORS.textMuted, fontSize: 11 }}>({grouped[col]?.length || 0})</span>
            </div>
            {(grouped[col] || []).map(f => (
              <div key={f.id} onClick={() => onSelectItem(f)}
                style={{ background: COLORS.bg, border: `1px solid ${COLORS.borderLight}`, borderRadius: 8, padding: 14, marginBottom: 10, cursor: "pointer", transition: "border-color 0.15s" }}
                onMouseEnter={e => e.currentTarget.style.borderColor = COLORS.accent + "66"}
                onMouseLeave={e => e.currentTarget.style.borderColor = COLORS.borderLight}>
                <div style={{ fontSize: 13, fontWeight: 500, color: COLORS.text, marginBottom: 8, lineHeight: 1.4 }}>{f.title}</div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <PriorityBadge p={f.priority} />
                  <span style={{ fontSize: 11, color: COLORS.textMuted }}>▲ {f.count} votes</span>
                </div>
              </div>
            ))}
            {(grouped[col] || []).length === 0 && (
              <div style={{ fontSize: 12, color: COLORS.textMuted, textAlign: "center", padding: "20px 0" }}>No items</div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function AnalyticsView() {
  const maxTotal = Math.max(...weeklyData.map(w => w.total));
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <div style={{ display: "flex", gap: 12 }}>
        <StatCard label="This Week" value="72" sub="Total feedback" color={COLORS.text} trend={28} />
        <StatCard label="Resolution Rate" value="78%" sub="Resolved / total" color={COLORS.green} trend={-4} />
        <StatCard label="Avg Response Time" value="4.2h" sub="P0/P1 issues" color={COLORS.blue} trend={-18} />
        <StatCard label="CSAT Score" value="3.8/5" sub="Last 30 days" color={COLORS.accent} />
      </div>

      {/* Bar Chart */}
      <div style={{ background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 10, padding: 24 }}>
        <div style={{ fontSize: 13, fontWeight: 600, color: COLORS.text, marginBottom: 20 }}>Weekly Feedback Volume</div>
        <div style={{ display: "flex", alignItems: "flex-end", gap: 20, height: 160 }}>
          {weeklyData.map(w => (
            <div key={w.week} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
              <div style={{ fontSize: 12, color: COLORS.textDim, fontFamily: "monospace" }}>{w.total}</div>
              <div style={{ width: "100%", display: "flex", flexDirection: "column", justifyContent: "flex-end", gap: 1 }}>
                {[
                  { key: "bugs", color: COLORS.red },
                  { key: "complaints", color: COLORS.yellow },
                  { key: "features", color: COLORS.blue },
                  { key: "appreciation", color: COLORS.green },
                ].map(({ key, color }) => (
                  <div key={key} style={{
                    width: "100%", borderRadius: 2,
                    height: Math.max(4, (w[key] / maxTotal) * 120),
                    background: color, opacity: 0.85,
                  }} />
                ))}
              </div>
              <div style={{ fontSize: 10, color: COLORS.textMuted, textAlign: "center" }}>{w.week}</div>
            </div>
          ))}
        </div>
        <div style={{ display: "flex", gap: 16, marginTop: 16, flexWrap: "wrap" }}>
          {[{ label: "Bugs", color: COLORS.red }, { label: "Complaints", color: COLORS.yellow }, { label: "Feature Req.", color: COLORS.blue }, { label: "Appreciation", color: COLORS.green }].map(l => (
            <div key={l.label} style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <div style={{ width: 10, height: 10, borderRadius: 2, background: l.color }} />
              <span style={{ fontSize: 11, color: COLORS.textMuted }}>{l.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* KPIs Table */}
      <div style={{ background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 10, padding: 20 }}>
        <div style={{ fontSize: 13, fontWeight: 600, color: COLORS.text, marginBottom: 16 }}>PM KPIs — Weekly Report</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
          {[
            { metric: "Bug Resolution Rate", value: "73%", target: "80%", status: "warn" },
            { metric: "P0 Response Time", value: "1.8h", target: "< 2h", status: "good" },
            { metric: "Feature Backlog Growth", value: "+14%", target: "< 10%", status: "bad" },
            { metric: "Recurring Issue Rate", value: "22%", target: "< 15%", status: "bad" },
            { metric: "CSAT Trend", value: "↑ 0.2", target: "↑", status: "good" },
            { metric: "Feedback Processed", value: "100%", target: "100%", status: "good" },
          ].map(k => (
            <div key={k.metric} style={{ background: COLORS.bg, border: `1px solid ${COLORS.border}`, borderRadius: 8, padding: 14 }}>
              <div style={{ fontSize: 11, color: COLORS.textMuted, marginBottom: 6 }}>{k.metric}</div>
              <div style={{ fontSize: 20, fontWeight: 700, fontFamily: "monospace", color: k.status === "good" ? COLORS.green : k.status === "warn" ? COLORS.yellow : COLORS.red }}>{k.value}</div>
              <div style={{ fontSize: 11, color: COLORS.textMuted, marginTop: 4 }}>Target: {k.target}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function WorkflowView() {
  const nodes = [
    { id: 1, label: "Customer", sub: "Submits feedback", icon: "👤", x: 0, color: COLORS.textDim },
    { id: 2, label: "Google Form", sub: "Data collection", icon: "📋", x: 1, color: COLORS.blue },
    { id: 3, label: "Google Sheets", sub: "Raw storage", icon: "📊", x: 2, color: COLORS.green },
    { id: 4, label: "n8n Trigger", sub: "Watch for new rows", icon: "⬡", x: 3, color: COLORS.yellow },
    { id: 5, label: "OpenAI API", sub: "GPT-4 analysis", icon: "🤖", x: 4, color: COLORS.purple },
    { id: 6, label: "Notion DB", sub: "Structured output", icon: "◈", x: 5, color: COLORS.accent },
    { id: 7, label: "PM Dashboard", sub: "Action & review", icon: "▦", x: 6, color: COLORS.pink },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      {/* Flow Diagram */}
      <div style={{ background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 10, padding: 30, overflowX: "auto" }}>
        <div style={{ fontSize: 13, fontWeight: 600, color: COLORS.text, marginBottom: 24 }}>Automation Workflow Diagram</div>
        <div style={{ display: "flex", alignItems: "center", gap: 0, minWidth: 700 }}>
          {nodes.map((n, i) => (
            <div key={n.id} style={{ display: "flex", alignItems: "center", flex: 1 }}>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", flex: 1 }}>
                <div style={{
                  width: 64, height: 64, borderRadius: 14, background: n.color + "18",
                  border: `1.5px solid ${n.color}44`, display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 24, marginBottom: 10, boxShadow: `0 0 16px ${n.color}22`,
                }}>{n.icon}</div>
                <div style={{ fontSize: 12, fontWeight: 600, color: n.color, textAlign: "center" }}>{n.label}</div>
                <div style={{ fontSize: 10, color: COLORS.textMuted, textAlign: "center", marginTop: 3 }}>{n.sub}</div>
              </div>
              {i < nodes.length - 1 && (
                <div style={{ width: 30, height: 1, background: `linear-gradient(90deg, ${n.color}66, ${nodes[i + 1].color}66)`, flexShrink: 0, position: "relative" }}>
                  <div style={{ position: "absolute", right: -4, top: -4, fontSize: 10, color: COLORS.textMuted }}>›</div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* AI Prompt Design */}
      <div style={{ background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 10, padding: 20 }}>
        <div style={{ fontSize: 13, fontWeight: 600, color: COLORS.text, marginBottom: 14 }}>🤖 AI Prompt Design (n8n → OpenAI)</div>
        <div style={{ background: "#0d1117", borderRadius: 8, padding: 16, fontFamily: "monospace", fontSize: 12, lineHeight: 1.7, color: "#e6edf3", overflowX: "auto" }}>
          <span style={{ color: "#7ee787" }}>SYSTEM:</span>
          {` You are a product feedback analyst. Analyze the customer feedback and return a JSON object.
`}
          <span style={{ color: "#7ee787" }}>Required fields:</span>
          {`
  - category: Bug | Feature Request | Complaint | Appreciation | Payment Issue | UX/UI Issue
  - sentiment: Positive | Neutral | Negative | Critical
  - priority: P0 | P1 | P2 | P3
  - priority_score: 0–100 (higher = more urgent)
  - summary: 1–2 sentence summary
  - suggested_action: What the PM should do
  - frequency_signal: low | medium | high (based on language patterns)

`}
          <span style={{ color: "#7ee787" }}>USER:</span>
          {` "{{feedback_text}}" — User: {{user_email}} — Date: {{timestamp}}`}
        </div>
      </div>

      {/* n8n Steps */}
      <div style={{ background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 10, padding: 20 }}>
        <div style={{ fontSize: 13, fontWeight: 600, color: COLORS.text, marginBottom: 16 }}>n8n Automation Steps</div>
        {[
          { step: "1", title: "Google Sheets Trigger", desc: "Watch for new rows every 5 minutes. Filter: status = 'new'", color: COLORS.green },
          { step: "2", title: "Data Validation Node", desc: "Check required fields. Skip blank/test submissions.", color: COLORS.yellow },
          { step: "3", title: "OpenAI HTTP Request", desc: "POST to /v1/chat/completions with GPT-4. Parse JSON response.", color: COLORS.purple },
          { step: "4", title: "Notion Create Page", desc: "Map AI output fields to Notion database properties.", color: COLORS.accent },
          { step: "5", title: "Sheets Update Row", desc: "Mark row as 'processed'. Add Notion page URL.", color: COLORS.blue },
          { step: "6", title: "Slack Alert (P0 only)", desc: "Send #product-alerts channel message for critical issues.", color: COLORS.red },
        ].map(s => (
          <div key={s.step} style={{ display: "flex", gap: 14, marginBottom: 14 }}>
            <div style={{ width: 28, height: 28, borderRadius: 7, background: s.color + "20", border: `1.5px solid ${s.color}44`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700, color: s.color, flexShrink: 0 }}>{s.step}</div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 600, color: COLORS.text }}>{s.title}</div>
              <div style={{ fontSize: 12, color: COLORS.textMuted, marginTop: 2 }}>{s.desc}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function DetailView({ item, onBack }) {
  if (!item) return (
    <div style={{ textAlign: "center", padding: 60, color: COLORS.textMuted }}>
      <div style={{ fontSize: 32, marginBottom: 12 }}>◉</div>
      <div>Click any feedback item to view details</div>
    </div>
  );
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <button onClick={onBack} style={{ alignSelf: "flex-start", background: "transparent", border: `1px solid ${COLORS.border}`, borderRadius: 6, padding: "6px 14px", color: COLORS.textDim, cursor: "pointer", fontSize: 12 }}>← Back</button>
      <div style={{ background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 10, padding: 24 }}>
        <div style={{ display: "flex", gap: 8, marginBottom: 12, flexWrap: "wrap" }}>
          <span style={{ fontSize: 12, color: COLORS.accent, fontFamily: "monospace" }}>{item.id}</span>
          <PriorityBadge p={item.priority} />
          <CategoryBadge cat={item.category} />
          <SentimentBadge s={item.sentiment} />
          <Tag color={item.status === "Open" ? COLORS.red : item.status === "In Review" ? COLORS.yellow : COLORS.green}
            bg={(item.status === "Open" ? COLORS.red : item.status === "In Review" ? COLORS.yellow : COLORS.green) + "18"}>
            {item.status}
          </Tag>
        </div>
        <div style={{ fontSize: 20, fontWeight: 700, color: COLORS.text, marginBottom: 16 }}>{item.title}</div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 16 }}>
          <div style={{ background: COLORS.bg, border: `1px solid ${COLORS.border}`, borderRadius: 8, padding: 14 }}>
            <div style={{ fontSize: 11, color: COLORS.textMuted, marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.06em" }}>Priority Score</div>
            <div style={{ fontSize: 32, fontWeight: 700, fontFamily: "monospace", color: item.score >= 90 ? COLORS.red : item.score >= 70 ? COLORS.yellow : COLORS.textDim }}>{item.score}</div>
          </div>
          <div style={{ background: COLORS.bg, border: `1px solid ${COLORS.border}`, borderRadius: 8, padding: 14 }}>
            <div style={{ fontSize: 11, color: COLORS.textMuted, marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.06em" }}>Occurrences</div>
            <div style={{ fontSize: 32, fontWeight: 700, fontFamily: "monospace", color: COLORS.accent }}>{item.count}</div>
          </div>
        </div>

        <div style={{ marginBottom: 14 }}>
          <div style={{ fontSize: 11, color: COLORS.textMuted, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 8 }}>🤖 AI Summary</div>
          <div style={{ fontSize: 14, color: COLORS.textDim, lineHeight: 1.7, background: COLORS.bg, borderRadius: 8, padding: 14, border: `1px solid ${COLORS.border}` }}>{item.summary}</div>
        </div>

        <div style={{ marginBottom: 14 }}>
          <div style={{ fontSize: 11, color: COLORS.textMuted, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 8 }}>💡 Suggested Action</div>
          <div style={{ fontSize: 14, color: COLORS.accent, lineHeight: 1.7, background: COLORS.accentDim, borderRadius: 8, padding: 14, border: `1px solid ${COLORS.accent}22` }}>{item.action}</div>
        </div>

        <div style={{ marginBottom: 14 }}>
          <div style={{ fontSize: 11, color: COLORS.textMuted, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 8 }}>📝 Raw Feedback</div>
          <div style={{ fontSize: 14, color: COLORS.textDim, fontStyle: "italic", lineHeight: 1.7, background: COLORS.bg, borderRadius: 8, padding: 14, border: `1px solid ${COLORS.border}` }}>"{item.raw}"</div>
        </div>

        <div style={{ display: "flex", gap: 16, fontSize: 12, color: COLORS.textMuted }}>
          <span>👤 {item.user}</span>
          <span>📅 {item.date}</span>
        </div>
      </div>
    </div>
  );
}

function FormView() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", category: "", rating: "", feedback: "" });
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const inputStyle = {
    background: COLORS.bg, border: `1px solid ${COLORS.border}`, borderRadius: 8,
    padding: "10px 14px", color: COLORS.text, fontSize: 14, width: "100%", outline: "none",
    fontFamily: "inherit", transition: "border-color 0.15s",
  };

  if (submitted) return (
    <div style={{ textAlign: "center", padding: 60 }}>
      <div style={{ fontSize: 48, marginBottom: 16 }}>✅</div>
      <div style={{ fontSize: 20, fontWeight: 600, color: COLORS.text, marginBottom: 8 }}>Feedback Submitted!</div>
      <div style={{ fontSize: 14, color: COLORS.textMuted, marginBottom: 24 }}>Your feedback is being analyzed by AI and routed to the product team.</div>
      <div style={{ background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 10, padding: 20, maxWidth: 360, margin: "0 auto", textAlign: "left" }}>
        <div style={{ fontSize: 12, color: COLORS.textMuted, marginBottom: 10 }}>What happens next →</div>
        {["GPT-4 analyzes and categorizes your feedback", "Priority score assigned automatically", "Added to PM Notion dashboard", "Engineering team notified if critical"].map((s, i) => (
          <div key={i} style={{ display: "flex", gap: 8, marginBottom: 6, fontSize: 12, color: COLORS.textDim }}>
            <span style={{ color: COLORS.accent }}>{i + 1}.</span> {s}
          </div>
        ))}
      </div>
      <button onClick={() => { setSubmitted(false); setForm({ name: "", email: "", category: "", rating: "", feedback: "" }); }}
        style={{ marginTop: 20, background: COLORS.accent, border: "none", borderRadius: 8, padding: "10px 24px", color: "#fff", cursor: "pointer", fontSize: 14, fontWeight: 600 }}>
        Submit Another
      </button>
    </div>
  );

  return (
    <div style={{ maxWidth: 560, margin: "0 auto" }}>
      <div style={{ textAlign: "center", marginBottom: 28 }}>
        <div style={{ fontSize: 28, marginBottom: 8 }}>📋</div>
        <div style={{ fontSize: 20, fontWeight: 700, color: COLORS.text }}>Share Your Feedback</div>
        <div style={{ fontSize: 13, color: COLORS.textMuted, marginTop: 6 }}>We read every submission. Your input shapes the roadmap.</div>
      </div>
      <div style={{ background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 12, padding: 28, display: "flex", flexDirection: "column", gap: 18 }}>
        <div style={{ display: "flex", gap: 14 }}>
          <div style={{ flex: 1 }}>
            <label style={{ fontSize: 12, color: COLORS.textMuted, display: "block", marginBottom: 6 }}>Full Name</label>
            <input style={inputStyle} placeholder="Rahul Sharma" value={form.name} onChange={e => set("name", e.target.value)}
              onFocus={e => e.target.style.borderColor = COLORS.accent} onBlur={e => e.target.style.borderColor = COLORS.border} />
          </div>
          <div style={{ flex: 1 }}>
            <label style={{ fontSize: 12, color: COLORS.textMuted, display: "block", marginBottom: 6 }}>Email</label>
            <input style={inputStyle} placeholder="you@company.com" value={form.email} onChange={e => set("email", e.target.value)}
              onFocus={e => e.target.style.borderColor = COLORS.accent} onBlur={e => e.target.style.borderColor = COLORS.border} />
          </div>
        </div>

        <div>
          <label style={{ fontSize: 12, color: COLORS.textMuted, display: "block", marginBottom: 6 }}>Feedback Type</label>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {Object.keys(CATEGORY_META).map(cat => {
              const m = CATEGORY_META[cat];
              const selected = form.category === cat;
              return (
                <button key={cat} onClick={() => set("category", cat)}
                  style={{ padding: "6px 12px", borderRadius: 6, fontSize: 12, cursor: "pointer", fontFamily: "inherit", fontWeight: 500, transition: "all 0.15s", border: `1px solid ${selected ? m.color : COLORS.border}`, background: selected ? m.bg : "transparent", color: selected ? m.color : COLORS.textDim }}>
                  {m.icon} {cat}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <label style={{ fontSize: 12, color: COLORS.textMuted, display: "block", marginBottom: 6 }}>Overall Rating</label>
          <div style={{ display: "flex", gap: 8 }}>
            {[1, 2, 3, 4, 5].map(r => (
              <button key={r} onClick={() => set("rating", r)}
                style={{ width: 40, height: 40, borderRadius: 8, fontSize: 16, cursor: "pointer", border: `1px solid ${form.rating >= r ? COLORS.yellow : COLORS.border}`, background: form.rating >= r ? COLORS.yellowDim : "transparent", color: form.rating >= r ? COLORS.yellow : COLORS.textMuted }}>
                ★
              </button>
            ))}
          </div>
        </div>

        <div>
          <label style={{ fontSize: 12, color: COLORS.textMuted, display: "block", marginBottom: 6 }}>Your Feedback</label>
          <textarea style={{ ...inputStyle, minHeight: 110, resize: "vertical" }} placeholder="Describe your experience in detail…"
            value={form.feedback} onChange={e => set("feedback", e.target.value)}
            onFocus={e => e.target.style.borderColor = COLORS.accent} onBlur={e => e.target.style.borderColor = COLORS.border} />
        </div>

        <button onClick={() => { if (form.feedback.length > 5) setSubmitted(true); }}
          style={{ background: COLORS.accent, border: "none", borderRadius: 8, padding: "12px", color: "#fff", cursor: "pointer", fontSize: 14, fontWeight: 600, transition: "background 0.15s" }}
          onMouseEnter={e => e.target.style.background = COLORS.accentHover}
          onMouseLeave={e => e.target.style.background = COLORS.accent}>
          Submit Feedback →
        </button>
      </div>
    </div>
  );
}

// ─── APP SHELL ─────────────────────────────────────────────────────────────────

export default function App() {
  const [activeNav, setActiveNav] = useState("overview");
  const [selectedItem, setSelectedItem] = useState(null);

  const handleSelectItem = (item) => {
    setSelectedItem(item);
    setActiveNav("detail");
  };

  const views = {
    overview: <OverviewView onSelectItem={handleSelectItem} />,
    "high-priority": <HighPriorityView onSelectItem={handleSelectItem} />,
    features: <FeatureBoardView onSelectItem={handleSelectItem} />,
    analytics: <AnalyticsView />,
    workflow: <WorkflowView />,
    detail: <DetailView item={selectedItem} onBack={() => setActiveNav("overview")} />,
    form: <FormView />,
  };

  const viewTitles = {
    overview: "PM Dashboard", "high-priority": "High Priority Issues", features: "Feature Request Board",
    analytics: "Weekly Analytics", workflow: "Automation Workflow", detail: "Feedback Detail View", form: "Customer Feedback Form",
  };

  return (
    <div style={{ display: "flex", height: "100vh", background: COLORS.bg, fontFamily: "'IBM Plex Sans', 'Helvetica Neue', sans-serif", color: COLORS.text, overflow: "hidden" }}>
      {/* Sidebar */}
      <div style={{ width: 220, background: COLORS.surface, borderRight: `1px solid ${COLORS.border}`, display: "flex", flexDirection: "column", flexShrink: 0 }}>
        <div style={{ padding: "20px 16px 16px", borderBottom: `1px solid ${COLORS.border}` }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 32, height: 32, borderRadius: 8, background: `linear-gradient(135deg, ${COLORS.accent}, ${COLORS.purple})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>◈</div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 700, color: COLORS.text, letterSpacing: "-0.01em" }}>FeedbackOS</div>
              <div style={{ fontSize: 10, color: COLORS.textMuted }}>AI-Powered Analysis</div>
            </div>
          </div>
        </div>
        <nav style={{ padding: "12px 8px", flex: 1 }}>
          {navItems.map(item => {
            const active = activeNav === item.id;
            return (
              <button key={item.id} onClick={() => setActiveNav(item.id)}
                style={{
                  width: "100%", display: "flex", alignItems: "center", gap: 10, padding: "9px 10px",
                  borderRadius: 7, border: "none", cursor: "pointer", textAlign: "left", marginBottom: 2,
                  background: active ? COLORS.accentDim : "transparent",
                  color: active ? COLORS.accent : COLORS.textDim,
                  fontFamily: "inherit", fontSize: 13, fontWeight: active ? 600 : 400, transition: "all 0.15s",
                }}
                onMouseEnter={e => { if (!active) e.currentTarget.style.background = COLORS.surfaceHover; }}
                onMouseLeave={e => { if (!active) e.currentTarget.style.background = "transparent"; }}>
                <span style={{ fontSize: 14, opacity: 0.8 }}>{item.icon}</span>
                {item.label}
              </button>
            );
          })}
        </nav>
        <div style={{ padding: "12px 16px", borderTop: `1px solid ${COLORS.border}` }}>
          <div style={{ fontSize: 10, color: COLORS.textMuted, marginBottom: 4 }}>Stack</div>
          {["n8n", "OpenAI GPT-4", "Google Forms", "Notion"].map(s => (
            <div key={s} style={{ fontSize: 11, color: COLORS.textMuted, marginBottom: 2 }}>· {s}</div>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        {/* Top Bar */}
        <div style={{ padding: "14px 24px", borderBottom: `1px solid ${COLORS.border}`, display: "flex", alignItems: "center", justifyContent: "space-between", background: COLORS.surface, flexShrink: 0 }}>
          <div>
            <div style={{ fontSize: 16, fontWeight: 700, color: COLORS.text }}>{viewTitles[activeNav]}</div>
            <div style={{ fontSize: 11, color: COLORS.textMuted, marginTop: 2 }}>Customer Feedback Analysis Automation — Prototype</div>
          </div>
          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <Tag color={COLORS.green} bg={COLORS.greenDim}>● Live</Tag>
            <div style={{ fontSize: 12, color: COLORS.textMuted }}>Last sync: 2 min ago</div>
            <button style={{ background: COLORS.accent, border: "none", borderRadius: 7, padding: "7px 14px", color: "#fff", cursor: "pointer", fontSize: 12, fontWeight: 600 }}>Export Report</button>
          </div>
        </div>

        {/* View Content */}
        <div style={{ flex: 1, overflow: "auto", padding: 24 }}>
          {views[activeNav]}
        </div>
      </div>
    </div>
  );
}
