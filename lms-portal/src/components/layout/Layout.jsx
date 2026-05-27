import { Outlet } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'
import NoirBackground from './NoirBackground'

export default function Layout() {
  return (
    <div className="relative min-h-screen bg-black text-white">
      <NoirBackground />
      <div className="gradient-blur-header" />
      <Header />
      <main className="relative z-10">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
