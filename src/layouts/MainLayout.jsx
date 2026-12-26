import { Outlet } from 'react-router-dom';
import Navbar from '../components/navbar/Navbar';
import Footer from '../components/footer/Footer';
import AskAiWidget from '../components/common/AskAiWidget';

function MainLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-page-bg text-slate-900">
      <Navbar />

      <main className="flex-1">
        <Outlet />
      </main>

      <Footer />

      <AskAiWidget />
    </div>
  );
}

export default MainLayout;
