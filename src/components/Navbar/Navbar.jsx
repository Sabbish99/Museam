import React from 'react';
import { Link } from 'react-router';

const Navbar = () => {
    const links = (
        <>
            <Link to='/'>Home</Link>
            <Link to='/'>Collection</Link>
            <Link to='/'>Submit</Link>
        </>
    )
    return (
        <div>
            <nav className='navbar shadow-sm px-6 ml-1 text-primary [&_a]:hover:underline'>
                <h1 className='text-2xl font-bold font-news navbar-start'>Museam</h1>

                <ul className='text-sm navbar-center space-x-2.5 font-medium uppercase'>
                    {links}
                </ul>

                <div className='navbar-end'>

                    <div class="flex gap-2">
                        <div class="dropdown dropdown-end">
                            <div tabindex="0" role="button" class="btn btn-ghost btn-circle avatar">
                                <div class="w-10 rounded-full">
                                    <img
                                        alt="Tailwind CSS Navbar component"
                                        src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp" />
                                </div>
                            </div>
                            <ul
                                tabindex="-1"
                                class="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-6 w-52 p-2 shadow">
                                <li><a>Profile</a></li>
                                <li><a>Settings</a></li>
                                <li><a>Logout</a></li>
                            </ul>
                        </div>
                    </div>
                </div>
            </nav>
        </div>

    );
};

export default Navbar;