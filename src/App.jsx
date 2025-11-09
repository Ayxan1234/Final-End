import Header from './assets/Components/Header/Header'
import { Route, Routes } from 'react-router-dom'
import { Home } from './assets/pages/Home/Home'
import { Wishlist } from './assets/pages/Wishlist/Wishlist'
import Footer from './assets/Components/Footer/Footer'
import Detail from './assets/pages/Detail/DetailPage'
import LoginPage from './assets/pages/Login/LoginPage'
import Register from './assets/pages/Register/Register'
import Addcard from './assets/pages/Card/Addcard'
import AdminLogin from './assets/pages/Admin/AdminLogin/AdminLogin'
import Blog from './assets/Components/Blog/Blog'
import Gallery from './assets/Components/Gallery/Gallery'
import Shop from './assets/Components/Shop/Shop'
import AdminHome from './assets/pages/Admin/home/AdminHome'
import Products from './assets/pages/Admin/Products/Products'
import CarxPage from './assets/pages/Carx/CarxPage'






const App = () => {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path='/blog' element={<Blog />} />
        <Route path='/gallery' element={<Gallery />} />
        <Route path='/shop' element={<Shop />} />
        <Route path='/carx' element={<CarxPage/>} />
        <Route path='/wishlist' element={<Wishlist />} />
        <Route path='/addtocard' element={<Addcard />} />
        <Route path='/detail/:id' element={<Detail />} />
        <Route path='/login' element={<LoginPage />} />
        <Route path='/register' element={<Register />} />
        <Route path='/admin' element={<AdminLogin />} />
        <Route path='/adminhome' element={<AdminHome />} />
        <Route path='/adminproduct' element={<Products />} />
      </Routes>
      <Footer />
    </>
  )
}

export default App