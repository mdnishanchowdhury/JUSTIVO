import { useState } from "react";
import { CiCalendar } from "react-icons/ci";
import { IoMdHome } from "react-icons/io";
import { IoCallOutline, IoLogOutOutline, IoSettingsOutline } from "react-icons/io5";
import { Link, NavLink } from 'react-router'

function MenuList() {
    const [isOpen, setIsOpen] = useState(false);

    const getLinkClass = ({ isActive }) =>
        `flex items-center font-inter text-[16px] font-medium gap-3 rounded-lg transition-all duration-300
  ${isActive
            ? "bg-gradient-to-r from-[#1e3c72] to-[#EOE9F2] text-white shadow-[0_0_30px_rgba(0,123,255,10.8)]"
            : "text-white hover:bg-white/10"
        }`;

    const links = (
        <>
            <li><NavLink to="/" className={getLinkClass} onClick={() => setIsOpen(false)}><IoMdHome className="w-6.5 h-6.5" /> Dashboard Overview</NavLink></li>

            <li><NavLink to="/callLogs" className={getLinkClass} onClick={() => setIsOpen(false)}><IoCallOutline className="w-6.5 h-6.5" /> Call Logs</NavLink></li>

            <li><NavLink to="/appointments" className={getLinkClass} onClick={() => setIsOpen(false)}><CiCalendar className="w-6.5 h-6.5" /> Appointments</NavLink></li>

            <li><NavLink to="/settings" className={getLinkClass} onClick={() => setIsOpen(false)}><IoSettingsOutline className="w-6.5 h-6.5" /> Settings</NavLink></li>
        </>
    );

    return (
        <div>
            <ul className="fixed menu bg-[#111b3c] rounded-box h-full flex flex-col justify-between">
                <div>
                    <div className="flex justify-center pt-9 pb-14">
                        <p className="w-14 h-14 rounded-[14px] bg-linear-to-b from-[#0f8] to-[#00d4ff] flex items-center justify-center">
                            <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M5.33336 18.6666C5.08105 18.6674 4.83367 18.5967 4.61997 18.4625C4.40626 18.3284 4.23501 18.1364 4.1261 17.9088C4.01718 17.6812 3.97509 17.4273 4.0047 17.1768C4.0343 16.9262 4.1344 16.6892 4.29336 16.4932L17.4934 2.89323C17.5924 2.77893 17.7273 2.7017 17.876 2.6742C18.0247 2.6467 18.1783 2.67058 18.3117 2.7419C18.445 2.81322 18.5501 2.92775 18.6098 3.0667C18.6695 3.20565 18.6801 3.36076 18.64 3.50656L16.08 11.5332C16.0045 11.7353 15.9792 11.9526 16.0062 12.1666C16.0331 12.3806 16.1116 12.5848 16.2348 12.7618C16.3581 12.9388 16.5224 13.0832 16.7137 13.1828C16.9051 13.2823 17.1177 13.3339 17.3334 13.3332H26.6667C26.919 13.3324 27.1664 13.4031 27.3801 13.5373C27.5938 13.6714 27.7651 13.8634 27.874 14.091C27.9829 14.3186 28.025 14.5724 27.9954 14.823C27.9658 15.0736 27.8657 15.3106 27.7067 15.5066L14.5067 29.1066C14.4077 29.2208 14.2728 29.2981 14.1241 29.3256C13.9754 29.3531 13.8217 29.3292 13.6884 29.2579C13.555 29.1866 13.4499 29.072 13.3903 28.9331C13.3306 28.7941 13.3199 28.639 13.36 28.4932L15.92 20.4666C15.9955 20.2645 16.0209 20.0472 15.9939 19.8332C15.9669 19.6192 15.8885 19.415 15.7652 19.238C15.642 19.061 15.4777 18.9165 15.2863 18.817C15.095 18.7175 14.8824 18.6659 14.6667 18.6666H5.33336Z" stroke="#0A0A0F" stroke-width="2.66667" stroke-linecap="round" stroke-linejoin="round" />
                            </svg>
                        </p>
                    </div>

                    <div className=" space-y-6">
                        {
                            links
                        }
                    </div>
                </div>

                <div>
                    <li>
                        <Link className='font-inter text-[16px] font-medium text-[#FF1100] '>   <IoLogOutOutline className="w-6.5 h-6.5" /> Log Out</Link>
                    </li>
                </div>
            </ul>
        </div>
    )
}

export default MenuList