import Navbar from '@/components/layout/Navbar';

interface MainLayoutProps {
  children: React.ReactNode;
}

export const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {


  return (
    <div className=''>
     {/* <Navbar/> */}

      {/* Main Content Area */}
      <main className="flex-1 ">
        {children}
      </main>
    
    </div>
  );
};
export default MainLayout;
