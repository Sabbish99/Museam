import { Outlet } from 'react-router';
import Footer from './components/Footer/Footer';
import Navbar from './components/Navbar/Navbar';
import Sidebars from './components/Sidebar/Sidebars';

const Layout = () => {
    return (
        <>
            <div className='sticky top-0 z-10'>
                <Navbar></Navbar>
            </div>
            <div className='flex m-6'>
                <div className='mr-6 sticky top-22 h-fit'>
                    <Sidebars></Sidebars>
                </div>
                <div className='w-full'>
                    <Outlet></Outlet>
                </div>
            </div>
            <div>
                <Footer></Footer>
            </div>

        </>
    );
};

export default Layout;