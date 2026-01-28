import { Outlet } from 'react-router'
import NavHeader from '../Shared/Navbar/NavHeader'
import Footer from '../Shared/Footer'

function RootLayout() {
    return (
        <div>
            <NavHeader></NavHeader>
            <Outlet></Outlet>
            <Footer></Footer>
        </div>
    )
}

export default RootLayout