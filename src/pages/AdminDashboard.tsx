import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/shared/Navbar';
import Button from '../components/shared/Button';
import {
  initialGuests,
  Guest,
  initialSystemLogs,
  SystemLog,
  generateRevenueData,
  RevenueData } from
'../utils/mockData';
import {
  ClipboardListIcon,
  BarChart3Icon,
  FilterIcon,
  ClockIcon,
  UserIcon,
  CheckCircleIcon,
  PrinterIcon,
  ActivityIcon,
  HomeIcon,
  CalendarIcon,
  DollarSignIcon,
  UsersIcon,
  ArrowRightIcon,
  ChevronDownIcon,
  ChevronUpIcon } from
'lucide-react';
const AdminDashboard: React.FC = () => {
  const [guests, setGuests] = useState<Guest[]>(initialGuests);
  const [logs, setLogs] = useState<SystemLog[]>(initialSystemLogs);
  const [filter, setFilter] = useState<'all' | 'new' | 'printed'>('all');
  const [activeTab, setActiveTab] = useState<'tickets' | 'logs' | 'reports'>(
    'tickets'
  );
  const [revenueData, setRevenueData] = useState<RevenueData[]>([]);
  const [dateRange, setDateRange] = useState<string>('all');
  const [expandedSection, setExpandedSection] = useState<string | null>(null);
  const [selectedRevenue, setSelectedRevenue] = useState<RevenueData | null>(
    null
  );
  const navigate = useNavigate();
  useEffect(() => {
    // Generate revenue data from guests
    const generatedRevenueData = generateRevenueData(guests);
    setRevenueData(generatedRevenueData);
  }, [guests]);
  const filteredGuests =
  filter === 'all' ?
  guests :
  guests.filter((guest) =>
  filter === 'new' ?
  guest.status === 'New' :
  guest.status === 'Printed'
  );
  // Filter revenue data based on selected date range
  const filteredRevenueData = (() => {
    if (dateRange === 'all') return revenueData;
    const today = new Date();
    const startDate = new Date();
    if (dateRange === 'today') {
      startDate.setHours(0, 0, 0, 0);
      return revenueData.filter((data) => new Date(data.date) >= startDate);
    } else if (dateRange === 'week') {
      startDate.setDate(today.getDate() - 7);
      return revenueData.filter((data) => new Date(data.date) >= startDate);
    } else if (dateRange === 'month') {
      startDate.setMonth(today.getMonth() - 1);
      return revenueData.filter((data) => new Date(data.date) >= startDate);
    }
    return revenueData;
  })();
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'New':
        return (
          <span className="px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">
            New
          </span>);

      case 'Printed':
        return (
          <span className="px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
            Printed
          </span>);

      default:
        return null;
    }
  };
  // Calculate statistics for reports
  const totalEntries = guests.length;
  const printedEntries = guests.filter(
    (guest) => guest.status === 'Printed'
  ).length;
  const newEntries = guests.filter((guest) => guest.status === 'New').length;
  const cottageGuests = guests.filter(
    (guest) => guest.type === 'With cottage'
  ).length;
  const swimmerGuests = guests.filter(
    (guest) => guest.type === 'Swimmer'
  ).length;
  // Calculate total revenue
  const totalRevenue = filteredRevenueData.reduce(
    (sum, data) => sum + data.totalRevenue,
    0
  );
  const swimmerRevenue = filteredRevenueData.reduce(
    (sum, data) => sum + data.swimmerRevenue,
    0
  );
  const cottageRevenue = filteredRevenueData.reduce(
    (sum, data) => sum + data.cottageRevenue,
    0
  );
  const totalGuests = filteredRevenueData.reduce(
    (sum, data) => sum + data.guestCount,
    0
  );
  // Toggle section expansion
  const toggleSection = (section: string) => {
    if (expandedSection === section) {
      setExpandedSection(null);
    } else {
      setExpandedSection(section);
    }
  };
  // Show detailed revenue for a specific date
  const showRevenueDetails = (data: RevenueData) => {
    setSelectedRevenue(data);
  };
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar title="Resort Management System" />
      <main className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
          <p className="text-gray-600">
            Monitor guest entries, view logs, and generate reports
          </p>
        </div>
        <div className="mb-6">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              <button
                onClick={() => setActiveTab('tickets')}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'tickets' ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}>
                
                <div className="flex items-center">
                  <ClipboardListIcon size={16} className="mr-2" />
                  Ticket Management
                </div>
              </button>
              <button
                onClick={() => setActiveTab('logs')}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'logs' ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}>
                
                <div className="flex items-center">
                  <ActivityIcon size={16} className="mr-2" />
                  System Logs
                </div>
              </button>
              <button
                onClick={() => setActiveTab('reports')}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'reports' ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}>
                
                <div className="flex items-center">
                  <BarChart3Icon size={16} className="mr-2" />
                  Reports
                </div>
              </button>
            </nav>
          </div>
        </div>
        {activeTab === 'tickets' &&
        <div className="bg-white shadow rounded-lg p-6">
            <div className="mb-6 flex justify-between items-center">
              <h2 className="text-xl font-semibold text-gray-800">
                Guest Entries
              </h2>
              <div className="flex space-x-2">
                <button
                onClick={() => setFilter('all')}
                className={`px-3 py-1 rounded-full text-sm font-medium ${filter === 'all' ? 'bg-blue-100 text-blue-800 border border-blue-200' : 'bg-gray-100 text-gray-800 border border-gray-200'}`}>
                
                  All Entries
                </button>
                <button
                onClick={() => setFilter('new')}
                className={`px-3 py-1 rounded-full text-sm font-medium ${filter === 'new' ? 'bg-blue-100 text-blue-800 border border-blue-200' : 'bg-gray-100 text-gray-800 border border-gray-200'}`}>
                
                  New
                </button>
                <button
                onClick={() => setFilter('printed')}
                className={`px-3 py-1 rounded-full text-sm font-medium ${filter === 'printed' ? 'bg-green-100 text-green-800 border border-green-200' : 'bg-gray-100 text-gray-800 border border-gray-200'}`}>
                
                  Printed
                </button>
              </div>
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
                    
                      Receptionist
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
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    
                      Status
                    </th>
                    <th
                    scope="col"
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    
                      Printed Time
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {filteredGuests.map((guest) =>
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
                        {guest.receptionist}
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
                      <td className="px-6 py-4 whitespace-nowrap">
                        {getStatusBadge(guest.status)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {guest.printedTime ?
                    new Date(guest.printedTime).toLocaleString() :
                    'Not printed'}
                      </td>
                    </tr>
                )}
                </tbody>
              </table>
            </div>
          </div>
        }
        {activeTab === 'logs' &&
        <div className="bg-white shadow rounded-lg p-6">
            <div className="mb-6 flex justify-between items-center">
              <h2 className="text-xl font-semibold text-gray-800">
                System Logs
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th
                    scope="col"
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    
                      Time
                    </th>
                    <th
                    scope="col"
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    
                      User
                    </th>
                    <th
                    scope="col"
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    
                      Action
                    </th>
                    <th
                    scope="col"
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    
                      Details
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {logs.map((log) =>
                <tr key={log.id}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {new Date(log.timestamp).toLocaleString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {log.user}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {log.action}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {log.details}
                      </td>
                    </tr>
                )}
                </tbody>
              </table>
            </div>
          </div>
        }
        {activeTab === 'reports' &&
        <div className="space-y-6">
            {/* Date Filter */}
            <div className="bg-white shadow rounded-lg p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold text-gray-800">
                  Revenue Reports
                </h2>
                <div className="flex space-x-2">
                  <button
                  onClick={() => setDateRange('all')}
                  className={`px-3 py-1 rounded-full text-sm font-medium ${dateRange === 'all' ? 'bg-blue-100 text-blue-800 border border-blue-200' : 'bg-gray-100 text-gray-800 border border-gray-200'}`}>
                  
                    All Time
                  </button>
                  <button
                  onClick={() => setDateRange('today')}
                  className={`px-3 py-1 rounded-full text-sm font-medium ${dateRange === 'today' ? 'bg-blue-100 text-blue-800 border border-blue-200' : 'bg-gray-100 text-gray-800 border border-gray-200'}`}>
                  
                    Today
                  </button>
                  <button
                  onClick={() => setDateRange('week')}
                  className={`px-3 py-1 rounded-full text-sm font-medium ${dateRange === 'week' ? 'bg-blue-100 text-blue-800 border border-blue-200' : 'bg-gray-100 text-gray-800 border border-gray-200'}`}>
                  
                    Last 7 Days
                  </button>
                  <button
                  onClick={() => setDateRange('month')}
                  className={`px-3 py-1 rounded-full text-sm font-medium ${dateRange === 'month' ? 'bg-blue-100 text-blue-800 border border-blue-200' : 'bg-gray-100 text-gray-800 border border-gray-200'}`}>
                  
                    Last 30 Days
                  </button>
                </div>
              </div>
              {/* Revenue Summary Cards */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                <button
                onClick={() => toggleSection('totalRevenue')}
                className="bg-green-50 p-4 rounded-lg border border-green-200 transition-all hover:bg-green-100 cursor-pointer">
                
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <DollarSignIcon
                      size={24}
                      className="text-green-600 mr-3" />
                    
                      <div>
                        <p className="text-sm text-green-600 font-medium">
                          Total Revenue
                        </p>
                        <p className="text-2xl font-bold text-green-800">
                          ₱{totalRevenue.toLocaleString()}
                        </p>
                      </div>
                    </div>
                    {expandedSection === 'totalRevenue' ?
                  <ChevronUpIcon size={20} className="text-green-600" /> :

                  <ChevronDownIcon size={20} className="text-green-600" />
                  }
                  </div>
                </button>
                <button
                onClick={() => toggleSection('cottageRevenue')}
                className="bg-blue-50 p-4 rounded-lg border border-blue-200 transition-all hover:bg-blue-100 cursor-pointer">
                
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <HomeIcon size={24} className="text-blue-600 mr-3" />
                      <div>
                        <p className="text-sm text-blue-600 font-medium">
                          Cottage Revenue
                        </p>
                        <p className="text-2xl font-bold text-blue-800">
                          ₱{cottageRevenue.toLocaleString()}
                        </p>
                      </div>
                    </div>
                    {expandedSection === 'cottageRevenue' ?
                  <ChevronUpIcon size={20} className="text-blue-600" /> :

                  <ChevronDownIcon size={20} className="text-blue-600" />
                  }
                  </div>
                </button>
                <button
                onClick={() => toggleSection('swimmerRevenue')}
                className="bg-cyan-50 p-4 rounded-lg border border-cyan-200 transition-all hover:bg-cyan-100 cursor-pointer">
                
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <UserIcon size={24} className="text-cyan-600 mr-3" />
                      <div>
                        <p className="text-sm text-cyan-600 font-medium">
                          Swimmer Revenue
                        </p>
                        <p className="text-2xl font-bold text-cyan-800">
                          ₱{swimmerRevenue.toLocaleString()}
                        </p>
                      </div>
                    </div>
                    {expandedSection === 'swimmerRevenue' ?
                  <ChevronUpIcon size={20} className="text-cyan-600" /> :

                  <ChevronDownIcon size={20} className="text-cyan-600" />
                  }
                  </div>
                </button>
                <button
                onClick={() => toggleSection('guestCount')}
                className="bg-purple-50 p-4 rounded-lg border border-purple-200 transition-all hover:bg-purple-100 cursor-pointer">
                
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <UsersIcon size={24} className="text-purple-600 mr-3" />
                      <div>
                        <p className="text-sm text-purple-600 font-medium">
                          Total Guests
                        </p>
                        <p className="text-2xl font-bold text-purple-800">
                          {totalGuests}
                        </p>
                      </div>
                    </div>
                    {expandedSection === 'guestCount' ?
                  <ChevronUpIcon size={20} className="text-purple-600" /> :

                  <ChevronDownIcon size={20} className="text-purple-600" />
                  }
                  </div>
                </button>
              </div>
              {/* Expanded Section Content */}
              {expandedSection === 'totalRevenue' &&
            <div className="bg-green-50 p-4 rounded-lg border border-green-200 mb-6 animate-fadeIn">
                  <h3 className="text-lg font-semibold text-green-800 mb-3">
                    Total Revenue Breakdown
                  </h3>
                  <p className="mb-4 text-green-700">
                    Click on any date to see detailed information
                  </p>
                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-green-200">
                      <thead>
                        <tr>
                          <th className="px-4 py-2 text-left text-xs font-medium text-green-700 uppercase tracking-wider">
                            Date
                          </th>
                          <th className="px-4 py-2 text-left text-xs font-medium text-green-700 uppercase tracking-wider">
                            Total Revenue
                          </th>
                          <th className="px-4 py-2 text-left text-xs font-medium text-green-700 uppercase tracking-wider">
                            Guest Count
                          </th>
                          <th className="px-4 py-2 text-left text-xs font-medium text-green-700 uppercase tracking-wider">
                            Actions
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-green-200">
                        {filteredRevenueData.map((data) =>
                    <tr
                      key={data.date}
                      className="hover:bg-green-100 cursor-pointer"
                      onClick={() => showRevenueDetails(data)}>
                      
                            <td className="px-4 py-3 text-sm text-green-800">
                              {new Date(data.date).toLocaleDateString('en-US', {
                          weekday: 'short',
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric'
                        })}
                            </td>
                            <td className="px-4 py-3 text-sm font-medium text-green-800">
                              ₱{data.totalRevenue.toLocaleString()}
                            </td>
                            <td className="px-4 py-3 text-sm text-green-800">
                              {data.guestCount}
                            </td>
                            <td className="px-4 py-3 text-sm text-green-800">
                              <button className="text-green-600 hover:text-green-800 flex items-center">
                                <span>View Details</span>
                                <ArrowRightIcon size={16} className="ml-1" />
                              </button>
                            </td>
                          </tr>
                    )}
                      </tbody>
                    </table>
                  </div>
                </div>
            }
              {expandedSection === 'cottageRevenue' &&
            <div className="bg-blue-50 p-4 rounded-lg border border-blue-200 mb-6 animate-fadeIn">
                  <h3 className="text-lg font-semibold text-blue-800 mb-3">
                    Cottage Revenue Breakdown
                  </h3>
                  <p className="mb-4 text-blue-700">
                    Click on any date to see detailed information
                  </p>
                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-blue-200">
                      <thead>
                        <tr>
                          <th className="px-4 py-2 text-left text-xs font-medium text-blue-700 uppercase tracking-wider">
                            Date
                          </th>
                          <th className="px-4 py-2 text-left text-xs font-medium text-blue-700 uppercase tracking-wider">
                            Cottage Revenue
                          </th>
                          <th className="px-4 py-2 text-left text-xs font-medium text-blue-700 uppercase tracking-wider">
                            % of Total
                          </th>
                          <th className="px-4 py-2 text-left text-xs font-medium text-blue-700 uppercase tracking-wider">
                            Actions
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-blue-200">
                        {filteredRevenueData.map((data) =>
                    <tr
                      key={data.date}
                      className="hover:bg-blue-100 cursor-pointer"
                      onClick={() => showRevenueDetails(data)}>
                      
                            <td className="px-4 py-3 text-sm text-blue-800">
                              {new Date(data.date).toLocaleDateString('en-US', {
                          weekday: 'short',
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric'
                        })}
                            </td>
                            <td className="px-4 py-3 text-sm font-medium text-blue-800">
                              ₱{data.cottageRevenue.toLocaleString()}
                            </td>
                            <td className="px-4 py-3 text-sm text-blue-800">
                              {data.totalRevenue > 0 ?
                        `${Math.round(data.cottageRevenue / data.totalRevenue * 100)}%` :
                        '0%'}
                            </td>
                            <td className="px-4 py-3 text-sm text-blue-800">
                              <button className="text-blue-600 hover:text-blue-800 flex items-center">
                                <span>View Details</span>
                                <ArrowRightIcon size={16} className="ml-1" />
                              </button>
                            </td>
                          </tr>
                    )}
                      </tbody>
                    </table>
                  </div>
                </div>
            }
              {expandedSection === 'swimmerRevenue' &&
            <div className="bg-cyan-50 p-4 rounded-lg border border-cyan-200 mb-6 animate-fadeIn">
                  <h3 className="text-lg font-semibold text-cyan-800 mb-3">
                    Swimmer Revenue Breakdown
                  </h3>
                  <p className="mb-4 text-cyan-700">
                    Click on any date to see detailed information
                  </p>
                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-cyan-200">
                      <thead>
                        <tr>
                          <th className="px-4 py-2 text-left text-xs font-medium text-cyan-700 uppercase tracking-wider">
                            Date
                          </th>
                          <th className="px-4 py-2 text-left text-xs font-medium text-cyan-700 uppercase tracking-wider">
                            Swimmer Revenue
                          </th>
                          <th className="px-4 py-2 text-left text-xs font-medium text-cyan-700 uppercase tracking-wider">
                            % of Total
                          </th>
                          <th className="px-4 py-2 text-left text-xs font-medium text-cyan-700 uppercase tracking-wider">
                            Actions
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-cyan-200">
                        {filteredRevenueData.map((data) =>
                    <tr
                      key={data.date}
                      className="hover:bg-cyan-100 cursor-pointer"
                      onClick={() => showRevenueDetails(data)}>
                      
                            <td className="px-4 py-3 text-sm text-cyan-800">
                              {new Date(data.date).toLocaleDateString('en-US', {
                          weekday: 'short',
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric'
                        })}
                            </td>
                            <td className="px-4 py-3 text-sm font-medium text-cyan-800">
                              ₱{data.swimmerRevenue.toLocaleString()}
                            </td>
                            <td className="px-4 py-3 text-sm text-cyan-800">
                              {data.totalRevenue > 0 ?
                        `${Math.round(data.swimmerRevenue / data.totalRevenue * 100)}%` :
                        '0%'}
                            </td>
                            <td className="px-4 py-3 text-sm text-cyan-800">
                              <button className="text-cyan-600 hover:text-cyan-800 flex items-center">
                                <span>View Details</span>
                                <ArrowRightIcon size={16} className="ml-1" />
                              </button>
                            </td>
                          </tr>
                    )}
                      </tbody>
                    </table>
                  </div>
                </div>
            }
              {expandedSection === 'guestCount' &&
            <div className="bg-purple-50 p-4 rounded-lg border border-purple-200 mb-6 animate-fadeIn">
                  <h3 className="text-lg font-semibold text-purple-800 mb-3">
                    Guest Count Breakdown
                  </h3>
                  <p className="mb-4 text-purple-700">
                    Click on any date to see detailed information
                  </p>
                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-purple-200">
                      <thead>
                        <tr>
                          <th className="px-4 py-2 text-left text-xs font-medium text-purple-700 uppercase tracking-wider">
                            Date
                          </th>
                          <th className="px-4 py-2 text-left text-xs font-medium text-purple-700 uppercase tracking-wider">
                            Guest Count
                          </th>
                          <th className="px-4 py-2 text-left text-xs font-medium text-purple-700 uppercase tracking-wider">
                            Revenue Per Guest
                          </th>
                          <th className="px-4 py-2 text-left text-xs font-medium text-purple-700 uppercase tracking-wider">
                            Actions
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-purple-200">
                        {filteredRevenueData.map((data) =>
                    <tr
                      key={data.date}
                      className="hover:bg-purple-100 cursor-pointer"
                      onClick={() => showRevenueDetails(data)}>
                      
                            <td className="px-4 py-3 text-sm text-purple-800">
                              {new Date(data.date).toLocaleDateString('en-US', {
                          weekday: 'short',
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric'
                        })}
                            </td>
                            <td className="px-4 py-3 text-sm font-medium text-purple-800">
                              {data.guestCount}
                            </td>
                            <td className="px-4 py-3 text-sm text-purple-800">
                              ₱
                              {data.guestCount > 0 ?
                        Math.round(
                          data.totalRevenue / data.guestCount
                        ).toLocaleString() :
                        '0'}
                            </td>
                            <td className="px-4 py-3 text-sm text-purple-800">
                              <button className="text-purple-600 hover:text-purple-800 flex items-center">
                                <span>View Details</span>
                                <ArrowRightIcon size={16} className="ml-1" />
                              </button>
                            </td>
                          </tr>
                    )}
                      </tbody>
                    </table>
                  </div>
                </div>
            }
              {/* Selected Revenue Details Modal */}
              {selectedRevenue &&
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                  <div className="bg-white rounded-lg shadow-xl max-w-3xl w-full max-h-[80vh] overflow-y-auto">
                    <div className="p-6">
                      <div className="flex justify-between items-center mb-4">
                        <h3 className="text-xl font-bold text-gray-900">
                          Revenue Details -{' '}
                          {new Date(selectedRevenue.date).toLocaleDateString(
                        'en-US',
                        {
                          weekday: 'long',
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        }
                      )}
                        </h3>
                        <button
                      onClick={() => setSelectedRevenue(null)}
                      className="text-gray-500 hover:text-gray-700">
                      
                          ✕
                        </button>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                        <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                          <h4 className="font-medium text-green-800 mb-1">
                            Total Revenue
                          </h4>
                          <p className="text-2xl font-bold text-green-800">
                            ₱{selectedRevenue.totalRevenue.toLocaleString()}
                          </p>
                        </div>
                        <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
                          <h4 className="font-medium text-purple-800 mb-1">
                            Total Guests
                          </h4>
                          <p className="text-2xl font-bold text-purple-800">
                            {selectedRevenue.guestCount}
                          </p>
                        </div>
                        <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                          <h4 className="font-medium text-blue-800 mb-1">
                            Cottage Revenue
                          </h4>
                          <p className="text-2xl font-bold text-blue-800">
                            ₱{selectedRevenue.cottageRevenue.toLocaleString()}
                          </p>
                          <p className="text-sm text-blue-600">
                            {selectedRevenue.totalRevenue > 0 ?
                        `${Math.round(selectedRevenue.cottageRevenue / selectedRevenue.totalRevenue * 100)}% of total` :
                        '0% of total'}
                          </p>
                        </div>
                        <div className="bg-cyan-50 p-4 rounded-lg border border-cyan-200">
                          <h4 className="font-medium text-cyan-800 mb-1">
                            Swimmer Revenue
                          </h4>
                          <p className="text-2xl font-bold text-cyan-800">
                            ₱{selectedRevenue.swimmerRevenue.toLocaleString()}
                          </p>
                          <p className="text-sm text-cyan-600">
                            {selectedRevenue.totalRevenue > 0 ?
                        `${Math.round(selectedRevenue.swimmerRevenue / selectedRevenue.totalRevenue * 100)}% of total` :
                        '0% of total'}
                          </p>
                        </div>
                      </div>
                      <h4 className="font-semibold text-gray-800 mb-3">
                        Guest Entries for this Date
                      </h4>
                      <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                          <thead className="bg-gray-50">
                            <tr>
                              <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                ID
                              </th>
                              <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Type
                              </th>
                              <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Guests
                              </th>
                              <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Amount
                              </th>
                              <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Status
                              </th>
                            </tr>
                          </thead>
                          <tbody className="bg-white divide-y divide-gray-200">
                            {guests.
                        filter(
                          (guest) =>
                          new Date(guest.entryTime).
                          toISOString().
                          split('T')[0] === selectedRevenue.date
                        ).
                        map((guest) =>
                        <tr key={guest.id} className="hover:bg-gray-50">
                                  <td className="px-4 py-2 text-sm font-medium text-gray-900">
                                    {guest.id}
                                  </td>
                                  <td className="px-4 py-2 text-sm text-gray-500">
                                    {guest.type}
                                  </td>
                                  <td className="px-4 py-2 text-sm text-gray-500">
                                    {guest.numberOfGuests}
                                  </td>
                                  <td className="px-4 py-2 text-sm font-medium text-gray-900">
                                    ₱{guest.amount.toLocaleString()}
                                  </td>
                                  <td className="px-4 py-2 text-sm">
                                    {getStatusBadge(guest.status)}
                                  </td>
                                </tr>
                        )}
                          </tbody>
                        </table>
                      </div>
                      <div className="mt-6 flex justify-end">
                        <button
                      onClick={() => setSelectedRevenue(null)}
                      className="px-4 py-2 bg-gray-100 text-gray-800 rounded-md hover:bg-gray-200 font-medium">
                      
                          Close
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
            }
            </div>
            {/* Original Statistics Cards */}
            <div className="bg-white shadow rounded-lg p-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-6">
                Ticket Summary
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <button
                className="bg-blue-50 p-4 rounded-lg border border-blue-200 hover:bg-blue-100 cursor-pointer transition-all"
                onClick={() => setFilter('all')}>
                
                  <div className="flex items-center">
                    <ClipboardListIcon
                    size={24}
                    className="text-blue-600 mr-3" />
                  
                    <div>
                      <p className="text-sm text-blue-600 font-medium">
                        Total Entries
                      </p>
                      <p className="text-2xl font-bold text-blue-800">
                        {totalEntries}
                      </p>
                    </div>
                  </div>
                </button>
                <button
                className="bg-yellow-50 p-4 rounded-lg border border-yellow-200 hover:bg-yellow-100 cursor-pointer transition-all"
                onClick={() => setFilter('new')}>
                
                  <div className="flex items-center">
                    <ClockIcon size={24} className="text-yellow-600 mr-3" />
                    <div>
                      <p className="text-sm text-yellow-600 font-medium">New</p>
                      <p className="text-2xl font-bold text-yellow-800">
                        {newEntries}
                      </p>
                    </div>
                  </div>
                </button>
                <button
                className="bg-blue-50 p-4 rounded-lg border border-blue-200 hover:bg-blue-100 cursor-pointer transition-all"
                onClick={() => setFilter('printed')}>
                
                  <div className="flex items-center">
                    <CheckCircleIcon size={24} className="text-blue-600 mr-3" />
                    <div>
                      <p className="text-sm text-blue-600 font-medium">
                        Printed
                      </p>
                      <p className="text-2xl font-bold text-blue-800">
                        {printedEntries}
                      </p>
                    </div>
                  </div>
                </button>
                <button
                className="bg-green-50 p-4 rounded-lg border border-green-200 hover:bg-green-100 cursor-pointer transition-all"
                onClick={() => setFilter('printed')}>
                
                  <div className="flex items-center">
                    <PrinterIcon size={24} className="text-green-600 mr-3" />
                    <div>
                      <p className="text-sm text-green-600 font-medium">
                        Printed
                      </p>
                      <p className="text-2xl font-bold text-green-800">
                        {printedEntries}
                      </p>
                    </div>
                  </div>
                </button>
              </div>
            </div>
            <div className="bg-white shadow rounded-lg p-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-6">
                Guest Type Distribution
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <button
                className="bg-blue-50 p-4 rounded-lg border border-blue-200 hover:bg-blue-100 cursor-pointer transition-all"
                onClick={() => {
                  setActiveTab('tickets');
                  setFilter('all');
                }}>
                
                  <div className="flex items-center">
                    <HomeIcon size={24} className="text-blue-600 mr-3" />
                    <div>
                      <p className="text-sm text-blue-600 font-medium">
                        With Cottage
                      </p>
                      <p className="text-2xl font-bold text-blue-800">
                        {cottageGuests}
                      </p>
                    </div>
                  </div>
                </button>
                <button
                className="bg-blue-50 p-4 rounded-lg border border-blue-200 hover:bg-blue-100 cursor-pointer transition-all"
                onClick={() => {
                  setActiveTab('tickets');
                  setFilter('all');
                }}>
                
                  <div className="flex items-center">
                    <UserIcon size={24} className="text-blue-600 mr-3" />
                    <div>
                      <p className="text-sm text-blue-600 font-medium">
                        Swimmers
                      </p>
                      <p className="text-2xl font-bold text-blue-800">
                        {swimmerGuests}
                      </p>
                    </div>
                  </div>
                </button>
              </div>
            </div>
          </div>
        }
      </main>
    </div>);

};
export default AdminDashboard;