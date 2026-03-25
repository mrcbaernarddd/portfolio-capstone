import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
  LogOutIcon,
  HomeIcon,
  UsersIcon,
  HomeIcon as CottageIcon,
  TicketIcon } from
'lucide-react';
interface NavbarProps {
  title: string;
}
const Navbar: React.FC<NavbarProps> = ({ title }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const handleLogout = () => {
    logout();
    navigate('/login');
  };
  return (
    <nav className="bg-blue-600 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <img
              src="https://placehold.co/40x40"
              alt="Resort Logo"
              className="h-8 w-8 mr-2" />
            
            <span className="font-bold text-lg">{title}</span>
          </div>
          <div className="flex items-center space-x-4">
            {user?.role === 'receptionist' &&
            <>
                <Link
                to="/receptionist"
                className="flex items-center px-3 py-2 rounded hover:bg-blue-700">
                
                  <HomeIcon size={18} className="mr-1" />
                  <span>Dashboard</span>
                </Link>
                <Link
                to="/receptionist/guest-entry"
                className="flex items-center px-3 py-2 rounded hover:bg-blue-700">
                
                  <UsersIcon size={18} className="mr-1" />
                  <span>Add Guest</span>
                </Link>
                <Link
                to="/receptionist/cottages"
                className="flex items-center px-3 py-2 rounded hover:bg-blue-700">
                
                  <CottageIcon size={18} className="mr-1" />
                  <span>Cottages</span>
                </Link>
              </>
            }
            {user?.role === 'admin' &&
            <>
                <Link
                to="/admin"
                className="flex items-center px-3 py-2 rounded hover:bg-blue-700">
                
                  <HomeIcon size={18} className="mr-1" />
                  <span>Dashboard</span>
                </Link>
                <Link
                to="/admin"
                className="flex items-center px-3 py-2 rounded hover:bg-blue-700">
                
                  <TicketIcon size={18} className="mr-1" />
                  <span>Tickets</span>
                </Link>
              </>
            }
            <div className="flex items-center px-3 py-2">
              <span className="mr-2">{user?.username}</span>
              <button
                onClick={handleLogout}
                className="text-white hover:text-blue-200">
                
                <LogOutIcon size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>);

};
export default Navbar;