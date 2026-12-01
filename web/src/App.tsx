import { type ReactNode } from "react"
import { IconCalendar, IconChart, IconChecklist, IconClose } from "./ui/icons.tsx"
import { ActiveSheet } from "./ui/Sheets.tsx"
import { CalendarScreen } from "./ui/Calendar.tsx"
import { HomeScreen } from "./ui/Home.tsx"
import { Onboarding, Splash } from "./ui/Onboarding.tsx"
import { OverviewScreen } from "./ui/Overview.tsx"
import { hintCopy } from "./domain/firstUse.ts"
import { CushnProvider, useCushn, type Tab } from "./store.tsx"

export default function App() {
  return (
    <CushnProvider>
      <Shell />
    </CushnProvider>
  )
}

function Shell() {
  const cushn = useCushn()
  const hint = cushn.tab === "home" ? cushn.hint : null
  return (
    <div className="app">
      {cushn.onboarding ? (
        <Onboarding onFinish={cushn.completeOnboarding} />
      ) : (
        <>
          <main className="stage">
            {cushn.tab === "home" ? <HomeScreen /> : null}
            {cushn.tab === "overview" ? <OverviewScreen /> : null}
            {cushn.tab === "calendar" ? <CalendarScreen /> : null}
          </main>
          {hint ? (
            <div className="coach" role="status">
              <i />
              <div>
                <strong>{hintCopy[hint].title}</strong>
                <span>{hintCopy[hint].message}</span>
              </div>
              <button type="button" className="icon-button" aria-label="Dismiss tip" onClick={() => cushn.finishHint(hint)}>
                <IconClose />
              </button>
            </div>
          ) : null}
          <nav className="tabbar" aria-label="Tabs">
            <div className="tab-pill">
              <TabButton id="home" label="Home" icon={<IconChecklist />} />
              <TabButton id="overview" label="Overview" icon={<IconChart />} />
              <TabButton id="calendar" label="Calendar" icon={<IconCalendar />} />
            </div>
          </nav>
          <ActiveSheet />
        </>
      )}
      {cushn.splash ? <Splash onDone={cushn.dismissSplash} /> : null}
      {cushn.error ? (
        <div className="error-banner" role="alert">
          <span>{cushn.error}</span>
          <button type="button" onClick={cushn.dismissError}>OK</button>
        </div>
      ) : null}
    </div>
  )
}

function TabButton({ id, label, icon }: { id: Tab; label: string; icon: ReactNode }) {
  const { tab, setTab } = useCushn()
  return (
    <button type="button" className="tab" aria-selected={tab === id} onClick={() => setTab(id)}>
      {icon}
      {label}
    </button>
  )
}
