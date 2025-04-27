import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Package, 
  ShoppingCart, 
  FileText, 
  Users, 
  Settings, 
  LogOut, 
  X 
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

interface SidebarProps {
  mobile?: boolean;
  closeSidebar?: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ mobile = false, closeSidebar }) => {
  const location = useLocation();
  const { logout, user } = useAuth();
  
  const isActive = (path: string) => {
    if (path === '/dashboard') {
      return location.pathname === '/dashboard';
    }
    return location.pathname === path || location.pathname.startsWith(`${path}/`);
  };

  const isCustomer = user?.role === 'customer';
  const isFarmer = user?.role === 'farmer';

  const customerLinks = [
    { name: 'Dashboard', path: '/dashboard', icon: <LayoutDashboard size={20} /> },
    { name: 'Products', path: '/dashboard/products', icon: <Package size={20} /> },
    { name: 'Orders', path: '/dashboard/orders', icon: <ShoppingCart size={20} /> },
    { name: 'Settings', path: '/dashboard/profile', icon: <Settings size={20} /> },
  ];
  const farmerLinks = [
    { name: 'Dashboard', path: '/dashboard', icon: <LayoutDashboard size={20} /> },
    { name: 'Products', path: '/dashboard/products', icon: <Package size={20} /> },
    { name: 'Orders', path: '/dashboard/orders', icon: <ShoppingCart size={20} /> },
    { name: 'Settings', path: '/dashboard/profile', icon: <Settings size={20} /> },
  ];
  const links = isCustomer ? customerLinks : farmerLinks;

  return (
    <div className="h-full flex flex-col bg-white border-r border-gray-200">
      <div className="flex items-center justify-between h-16 px-4 border-b border-gray-200">
        <Link to={user ? "/dashboard" : "/"} className="flex items-center">
          <span className="text-primary-600 font-heading font-bold text-2xl">Farmery</span>
        </Link>
        {mobile && closeSidebar && (
          <button 
            onClick={closeSidebar}
            className="p-1 text-gray-500 hover:text-gray-700 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-primary-500"
          >
            <X size={24} />
          </button>
        )}
      </div>
      
      <div className="flex-1 overflow-y-auto">
        <div className="px-2 py-4">
          <div className="px-4 py-3">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">{isCustomer ? 'My Dashboard' : 'Farmer Dashboard'}</p>
            <p className="mt-1 text-sm font-medium text-gray-900">{user?.name}</p>
          </div>
          
          <nav className="mt-5 space-y-1 px-2">
            {links.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`group flex items-center px-2 py-2 text-sm font-medium rounded-md transition ${
                  isActive(link.path)
                    ? 'bg-primary-50 text-primary-700'
                    : 'text-gray-700 hover:text-primary-700 hover:bg-primary-50'
                }`}
                onClick={mobile && closeSidebar ? closeSidebar : undefined}
              >
                <span className={`mr-3 ${isActive(link.path) ? 'text-primary-600' : 'text-gray-500 group-hover:text-primary-600'}`}>
                  {link.icon}
                </span>
                {link.name}
              </Link>
            ))}
          </nav>
        </div>
      </div>
      
      <div className="p-4 border-t border-gray-200">
        <button
          onClick={logout}
          className="w-full flex items-center px-2 py-2 text-sm font-medium text-gray-700 rounded-md hover:bg-red-50 hover:text-red-700 transition"
        >
          <LogOut size={20} className="mr-3 text-gray-500 group-hover:text-red-600" />
          Sign out
        </button>
      </div>
    </div>
  );
};

export default Sidebar;