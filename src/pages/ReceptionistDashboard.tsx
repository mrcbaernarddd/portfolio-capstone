import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/shared/Navbar';
import StatusCard from '../components/shared/StatusCard';
import Button from '../components/shared/Button';
import { useAuth } from '../context/AuthContext';
import {
  initialGuests,
  initialCottages,
  Guest,
  Cottage } from
'../utils/mockData';
import {
  UsersIcon,
  HomeIcon,
  TicketIcon,
  PlusIcon,
  ListIcon,
  PrinterIcon,
  ClockIcon,
  CheckCircleIcon } from
'lucide-react';
const ReceptionistDashboard: React.FC = () => {
  const { user } = useAuth();
  const [guests, setGuests] = useState<Guest[]>(initialGuests);
  const [cottages, setCottages] = useState<Cottage[]>(initialCottages);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'printTickets'>(
    'dashboard'
  );
  const availableCottages = cottages.filter(
    (cottage) => cottage.status === 'Available'
  ).length;
  const todayGuests = guests.length;
  const recentCheckIns = guests.slice(0, 3);
  const newTickets = guests.filter((guest) => guest.status === 'New').length;
  const printedTickets = guests.filter(
    (guest) => guest.status === 'Printed'
  ).length;
  const handlePrintTicket = (guestId: string) => {
    // In a real app, this would be an API call
    const updatedGuests = guests.map((guest) => {
      if (guest.id === guestId) {
        return {
          ...guest,
          status: 'Printed',
          printedTime: new Date().toISOString()
        };
      }
      return guest;
    });
    setGuests(updatedGuests);
  };
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar title="Resort Management System" />
      <main className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">
            Receptionist Dashboard
          </h1>
          <p className="text-gray-600">Welcome back, {user?.username}</p>
        </div>
        <div className="mb-6">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              <button
                onClick={() => setActiveTab('dashboard')}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'dashboard' ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}>
                
                <div className="flex items-center">
                  <HomeIcon size={16} className="mr-2" />
                  Dashboard
                </div>
              </button>
              <button
                onClick={() => setActiveTab('printTickets')}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'printTickets' ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}>
                
                <div className="flex items-center">
                  <PrinterIcon size={16} className="mr-2" />
                  Print Tickets
                  {newTickets > 0 &&
                  <span className="ml-2 bg-blue-100 text-blue-800 text-xs font-semibold px-2 py-0.5 rounded-full">
                      {newTickets}
                    </span>
                  }
                </div>
              </button>
            </nav>
          </div>
        </div>
        {activeTab === 'dashboard' &&
        <>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              <StatusCard
              title="Today's Guests"
              value={todayGuests}
              icon={<UsersIcon size={24} className="text-blue-600" />}
              color="blue" />
            
              <StatusCard
              title="Available Cottages"
              value={availableCottages}
              icon={<HomeIcon size={24} className="text-green-600" />}
              color="green" />
            
              <StatusCard
              title="New Tickets"
              value={newTickets}
              icon={<ClockIcon size={24} className="text-yellow-600" />}
              color="yellow" />
            
              <StatusCard
              title="Printed Tickets"
              value={printedTickets}
              icon={<CheckCircleIcon size={24} className="text-blue-600" />}
              color="blue" />
            
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="col-span-1 md:col-span-3">
                <div className="bg-white shadow rounded-lg p-6">
                  <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-semibold text-gray-800">
                      Quick Actions
                    </h2>
                  </div>
                  <div className="flex flex-wrap gap-4">
                    <Link to="/receptionist/guest-entry">
                      <Button variant="primary" icon={<PlusIcon size={16} />}>
                        Add Guest Entry
                      </Button>
                    </Link>
                    <Link to="/receptionist/cottages">
                      <Button variant="secondary" icon={<HomeIcon size={16} />}>
                        Cottage Status
                      </Button>
                    </Link>
                    <Button
                    variant="secondary"
                    icon={<PrinterIcon size={16} />}
                    onClick={() => setActiveTab('printTickets')}>
                    
                      Print Tickets
                      {newTickets > 0 &&
                    <span className="ml-2 bg-blue-100 text-blue-800 text-xs font-semibold px-2 py-0.5 rounded-full">
                          {newTickets}
                        </span>
                    }
                    </Button>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-white shadow rounded-lg p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold text-gray-800">
                  Recent Check-ins
                </h2>
                <Button
                variant="secondary"
                size="sm"
                icon={<ListIcon size={16} />}>
                
                  View All
                </Button>
              </div>
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th
                      scope="col"
                      className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      
                        ID
                      </th>
                      <th
                      scope="col"
                      className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      
                        Guest Name
                      </th>
                      <th
                      scope="col"
                      className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      
                        Type
                      </th>
                      <th
                      scope="col"
                      className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      
                        Guests
                      </th>
                      <th
                      scope="col"
                      className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      
                        Entry Time
                      </th>
                      <th
                      scope="col"
                      className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      
                        Cottage
                      </th>
                      <th
                      scope="col"
                      className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      
                        Payment
                      </th>
                      <th
                      scope="col"
                      className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      
                        Status
                      </th>
                      <th
                      scope="col"
                      className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                      
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {recentCheckIns.map((guest) =>
                  <tr key={guest.id}>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                          {guest.id}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                          {guest.name}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {guest.type}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {guest.numberOfGuests}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {new Date(guest.entryTime).toLocaleString()}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {guest.assignedCottage || 'N/A'}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span
                        className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${guest.paymentStatus === 'Paid' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                        
                            {guest.paymentStatus}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span
                        className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${guest.status === 'New' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'}`}>
                        
                            {guest.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                          {guest.status === 'New' &&
                      <Link to={`/admin/ticket/${guest.id}`}>
                              <Button
                          size="sm"
                          variant="primary"
                          icon={<PrinterIcon size={16} />}>
                          
                                Print
                              </Button>
                            </Link>
                      }
                        </td>
                      </tr>
                  )}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        }
        {activeTab === 'printTickets' &&
        <div className="bg-white shadow rounded-lg p-6">
            <div className="mb-6 flex justify-between items-center">
              <h2 className="text-xl font-semibold text-gray-800">
                Tickets Ready for Printing
              </h2>
            </div>
            {guests.filter((guest) => guest.status === 'New').length === 0 ?
          <div className="text-center py-8">
                <PrinterIcon size={48} className="mx-auto text-gray-400 mb-4" />
                <h3 className="text-lg font-medium text-gray-900">
                  No tickets ready for printing
                </h3>
                <p className="text-gray-500 mt-1">
                  All tickets have been printed.
                </p>
              </div> :

          <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th
                    scope="col"
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    
                        ID
                      </th>
                      <th
                    scope="col"
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    
                        Guest Name
                      </th>
                      <th
                    scope="col"
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    
                        Entry Type
                      </th>
                      <th
                    scope="col"
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    
                        Assigned Cottage
                      </th>
                      <th
                    scope="col"
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    
                        Entry Time
                      </th>
                      <th
                    scope="col"
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    
                        Payment
                      </th>
                      <th
                    scope="col"
                    className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {guests.
                filter((guest) => guest.status === 'New').
                map((guest) =>
                <tr key={guest.id}>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                            {guest.id}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                            {guest.name}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {guest.type}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {guest.assignedCottage || 'N/A'}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {new Date(guest.entryTime).toLocaleString()}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span
                      className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${guest.paymentStatus === 'Paid' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                      
                              {guest.paymentStatus}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                            <Link to={`/admin/ticket/${guest.id}`}>
                              <Button
                        size="sm"
                        variant="primary"
                        icon={<PrinterIcon size={16} />}>
                        
                                Print Ticket
                              </Button>
                            </Link>
                          </td>
                        </tr>
                )}
                  </tbody>
                </table>
              </div>
          }
          </div>
        }
      </main>
    </div>);

};
export default ReceptionistDashboard;