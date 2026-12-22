import { useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Menu } from 'lucide-react';
import { Sheet, SheetContent, SheetTitle } from '@/components/ui/sheet';
import { AdminSidebar } from '../components/AdminSidebar';

export function AdminLayout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  // Close the drawer when the admin navigates to another page
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <div className="flex flex-col lg:flex-row" style={{ minHeight: '100vh', background: '#FAF9F6', fontFamily: 'inherit' }}>
      
      {/* Phones and tablets: menu bar that opens the sidebar as a drawer */}
      <div className="lg:hidden h-[60px] shrink-0" aria-hidden="true" />
      <div className="lg:hidden fixed inset-x-0 top-[var(--navbar-height)] z-30 px-4 py-2" style={{ background: '#133224' }}>
        <button
          type="button"
          onClick={() => setMenuOpen(true)}
          className="flex items-center gap-2 text-white text-sm font-semibold"
          aria-label="Open admin menu"
        >
          <Menu className="w-5 h-5" /> Admin Menu
        </button>
      </div>
      <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
        <SheetContent side="left" className="w-[280px] overflow-y-auto border-none [&_[data-slot=sheet-close]]:text-white" style={{ background: '#133224' }}>
          <SheetTitle className="sr-only">Admin Menu</SheetTitle>
          <AdminSidebar />
        </SheetContent>
      </Sheet>

      {/* Laptops: sidebar fixed to the left */}
      <aside className="hidden lg:flex" style={{ 
        width: '260px', 
        background: '#133224', // Very dark green
        flexShrink: 0,
        flexDirection: 'column',
        position: 'sticky',
        top: 0,
        height: '100vh',
        overflowY: 'auto'
      }}>
        <AdminSidebar />
      </aside>

      {/* Main Content Area */}
      <main className="p-4 md:p-6 lg:px-10 lg:py-8 max-xl:[&>*]:w-full max-xl:[&>*]:min-w-0" style={{ 
        flex: 1, 
        minWidth: 0, 
        display: 'flex',
        flexDirection: 'column',
        gap: '24px'
      }}>
        <Outlet />
      </main>
      
    </div>
  );
}
