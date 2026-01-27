import { Outlet } from 'react-router'
import MenuList from '../constants/menuList'

function RootLayout() {
    return (
        <div className='flex min-h-screen px-2'>
            <aside className='w-60.25'>
                <MenuList></MenuList>
            </aside>
            <aside className='px-6'>
                <Outlet></Outlet>
            </aside>
        </div>
    )
}

export default RootLayout