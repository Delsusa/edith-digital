import { Outlet } from "react-router-dom"
import { SkipLink } from "../shared/ui/Navigation"
import { Header } from "../shared/ui/Header"
import { Footer } from "../shared/ui/Footer"

export default function Layout() {
  return (
    <>
      <SkipLink targetId="main-content" />
      <Header />
      <main
        id="main-content"
        role="main"
        className="pt-[var(--header-height)] min-h-screen"
      >
        <Outlet />
      </main>
      <Footer />
    </>
  )
}
