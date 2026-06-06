import { Outlet, ScrollRestoration } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'

function Layout() {
  return (
    <>
      <ScrollRestoration />
      <Header />
      <main className="min-h-screen bg-cream text-obsidian font-serif selection:bg-obsidian selection:text-ghost">
        <Outlet />
      </main>
      <Footer />
    </>
  )
}

export default function App() {
  return <Layout />
}
