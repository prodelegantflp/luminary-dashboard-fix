import { CtaButton } from "./components/CtaButton.jsx"

export default function App() {
  return (
    <div style={{ fontFamily: "system-ui", maxWidth: 480, margin: "60px auto", padding: 24 }}>
      <h1 style={{ fontSize: 24, fontWeight: 800 }}>Luminary Labs Dashboard</h1>
      <p style={{ color: "#6b7280", marginTop: 8 }}>
        Welcome back. Your team has 3 tasks due today.
      </p>
      <div style={{ marginTop: 24, display: "flex", gap: 12 }}>
        <CtaButton onClick={() => alert("Creating task…")}>New Task</CtaButton>
        <CtaButton disabled>Archive</CtaButton>
      </div>
    </div>
  )
}
