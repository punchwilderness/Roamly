import { Outlet } from 'react-router-dom';
import Navbar from '../Components/layout/Navbar';
import Footer from '../Components/layout/Footer';

function Layout() {
  return (
    <>
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}

export default Layout;
