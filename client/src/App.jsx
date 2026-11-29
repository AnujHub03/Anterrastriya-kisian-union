import { Route, Routes } from 'react-router-dom'
import { Navigate } from 'react-router-dom'
import Home from './Pages/Home'
import Navbar from './Components/Navbar'
import About from './Pages/About'
import Issues from './Pages/Issues'
import Membership from './Pages/Membership'
import IdGenerator from './Pages/IdCard'
import LeadershipDirectory from './Pages/LeadershipDir'
import Activities from './Pages/Activities'
import Blog from './Pages/Blog'
import Contact from './Pages/Contact'
import PrivacyPolicy from './Pages/PrivacyPolicy'
import TermsConditions from './Pages/TermsConditions'
import Gallery from './Pages/Gallery'
import Downloads from './Pages/Downloads'
import Footer from './Components/Footer'
import WhatsAppButton from './Components/WhatsAppButton'
import AnnouncementBar from './Components/AnnouncementBar'
import Login from './Pages/LoginPage'
import SankalpPatra from './Pages/SankalpPatra'
import KisanKosh from './Pages/KisanKosh'
import Samvidhan from './Pages/Samvidan'
import AgricultureNewsPage from './Pages/AgricultureNewsPage'
import AdminLayout from './Pages/admin/Adminlayout'
import AdminGallery from './Pages/admin/Admingallery'
import SankalpAdmin from './Pages/admin/Sankalpadmin'
import BlogAdmin from './Pages/admin/BlogAdmin'
import MembershipAdmin from './Pages/admin/Membershipadmin'
import PaymentsAdmin from './Pages/admin/Paymentsadmin'
import LeadersManagement from './Pages/admin/LeadersManagement'
import EventsManagement from './Pages/admin/ActivitiesEvents'
function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <AnnouncementBar />
      <Navbar />
      <main className="flex-1 container mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <Routes>
          <Route
  path="/dashboard"
  element={
    
      <AdminLayout/>
    
  }
>
  <Route index element={<Navigate to="gallery" replace />} />
  <Route path="gallery" element={<AdminGallery/>} />
  <Route path="sankalp" element={<SankalpAdmin />} />
   <Route path="membership" element={<MembershipAdmin />} />
  <Route path="blog" element={<BlogAdmin />} />
  <Route path="payments" element={<PaymentsAdmin/>} />
  <Route path="leaders" element={<LeadersManagement />} />
  <Route path="events" element={<EventsManagement />} />
</Route>
          <Route path='/' element={<Home />} />
          <Route path='/about' element={<About />} />
          <Route path='/issues' element={<Issues />} />
          <Route path='/membership' element={<Membership />} />
          <Route path='/sankalp' element={<SankalpPatra />} />
          <Route path='/kisanKosh' element={<KisanKosh />} />
          <Route path='/IdCard' element={<IdGenerator />} />
          <Route path='/Samvidan' element={<Samvidhan />} />
          <Route path='/Leadership' element={<LeadershipDirectory />} />
          <Route path='/activities' element={<Activities />} />
          <Route path='/blog' element={<Blog />} />
          <Route path='/contact' element={<Contact />} />
          <Route path='/privacy' element={<PrivacyPolicy />} />
          <Route path='/terms' element={<TermsConditions />} />
          <Route path='/gallery' element={<Gallery />} />
          <Route path='/downloads' element={<Downloads />} />
          <Route path='/login' element={<Login />} />
          <Route path='/news' element={<AgricultureNewsPage/>}/>
          <Route path="*" element={<Navigate to="/" replace/>} />
        </Routes>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  )
}

export default App
