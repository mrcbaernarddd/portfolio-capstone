import React, { useState } from 'react';
import Navbar from '../components/shared/Navbar';
import Button from '../components/shared/Button';
import { initialCottages, Cottage } from '../utils/mockData';
import { HomeIcon, RefreshCwIcon, FilterIcon } from 'lucide-react';
const CottageMonitoring: React.FC = () => {
  const [cottages, setCottages] = useState<Cottage[]>(initialCottages);
  const [filter, setFilter] = useState<
    'all' | 'available' | 'occupied' | 'maintenance'>(
    'all');
  const filteredCottages =
  filter === 'all' ?
  cottages :
  cottages.filter((cottage) => cottage.status.toLowerCase() === filter);
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Available':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'Occupied':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'Maintenance':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar title="Resort Management System" />
      <main className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              Cottage Monitoring
            </h1>
            <p className="text-gray-600">
              Monitor and manage cottage availability
            </p>
          </div>
          <div className="flex space-x-2">
            <Button
              variant="secondary"
              size="sm"
              icon={<RefreshCwIcon size={16} />}
              onClick={() => setCottages([...initialCottages])}>
              
              Refresh
            </Button>
          </div>
        </div>
        <div className="bg-white shadow rounded-lg p-6">
          <div className="mb-6 flex flex-wrap gap-2">
            <button
              onClick={() => setFilter('all')}
              className={`px-3 py-1 rounded-full text-sm font-medium ${filter === 'all' ? 'bg-blue-100 text-blue-800 border border-blue-200' : 'bg-gray-100 text-gray-800 border border-gray-200'}`}>
              
              All Cottages
            </button>
            <button
              onClick={() => setFilter('available')}
              className={`px-3 py-1 rounded-full text-sm font-medium ${filter === 'available' ? 'bg-green-100 text-green-800 border border-green-200' : 'bg-gray-100 text-gray-800 border border-gray-200'}`}>
              
              Available
            </button>
            <button
              onClick={() => setFilter('occupied')}
              className={`px-3 py-1 rounded-full text-sm font-medium ${filter === 'occupied' ? 'bg-red-100 text-red-800 border border-red-200' : 'bg-gray-100 text-gray-800 border border-gray-200'}`}>
              
              Occupied
            </button>
            <button
              onClick={() => setFilter('maintenance')}
              className={`px-3 py-1 rounded-full text-sm font-medium ${filter === 'maintenance' ? 'bg-yellow-100 text-yellow-800 border border-yellow-200' : 'bg-gray-100 text-gray-800 border border-gray-200'}`}>
              
              Maintenance
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCottages.map((cottage) =>
            <div
              key={cottage.id}
              className={`border rounded-lg overflow-hidden shadow-sm ${cottage.status === 'Available' ? 'border-green-200' : cottage.status === 'Occupied' ? 'border-red-200' : 'border-yellow-200'}`}>
              
                <div className="p-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">
                        {cottage.name}
                      </h3>
                      <p className="text-sm text-gray-500">
                        Capacity: {cottage.capacity} guests
                      </p>
                    </div>
                    <span
                    className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(cottage.status)}`}>
                    
                      {cottage.status}
                    </span>
                  </div>
                  {cottage.status === 'Occupied' &&
                <div className="mt-4 pt-4 border-t border-gray-100">
                      <p className="text-sm text-gray-600">
                        <span className="font-medium">Current guests:</span>{' '}
                        {cottage.currentGuests}
                      </p>
                      <p className="text-sm text-gray-600">
                        <span className="font-medium">Check-in:</span>{' '}
                        {new Date(cottage.checkInTime!).toLocaleString()}
                      </p>
                    </div>
                }
                  <div className="mt-4 pt-4 border-t border-gray-100">
                    <div className="flex justify-end space-x-2">
                      {cottage.status === 'Available' &&
                    <Button size="sm" variant="primary">
                          Assign to Guest
                        </Button>
                    }
                      {cottage.status === 'Occupied' &&
                    <Button size="sm" variant="secondary">
                          Check-out
                        </Button>
                    }
                      {cottage.status === 'Maintenance' &&
                    <Button size="sm" variant="success">
                          Mark Available
                        </Button>
                    }
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>);

};
export default CottageMonitoring;