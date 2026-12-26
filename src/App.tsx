import { useEffect } from 'react'
import { Outlet, Route, Routes, useLocation } from 'react-router'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Loader } from './components/Loader'
import { ScrollTop } from './components/ScrollTop'
import { navigation, site } from './data/site'
import { About } from './pages/About'
import { Blog } from './pages/Blog'
import { Contact } from './pages/Contact'
import { Faq } from './pages/Faq'
import { Home } from './pages/Home'
import { NotFound } from './pages/NotFound'
import { Services } from './pages/Services'

function Layout() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
    const page = navigation.find((item) => item.to === pathname)
    document.title = `${site.name} | ${page?.label ?? 'Página no encontrada'}`
  }, [pathname])

  return (
    <>
      <div className="page-wraper">
        <Header />
        <main className="page-content">
          <Outlet />
        </main>
        <Footer />
      </div>
      <ScrollTop />
      <Loader />
    </>
  )
}

export function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="services" element={<Services />} />
        <Route path="blog" element={<Blog />} />
        <Route path="faq" element={<Faq />} />
        <Route path="contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
