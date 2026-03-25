import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/shared/Navbar';
import Button from '../components/shared/Button';
import { useAuth } from '../context/AuthContext';
import { initialCottages, Cottage } from '../utils/mockData';
import { CheckIcon, AlertCircleIcon } from 'lucide-react';
const GuestEntryForm: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [cottages, setCottages] = useState<Cottage[]>(initialCottages);
  const [notification, setNotification] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    guestType: 'Swimmer',
    numberOfGuests: 1,
    assignedCottage: '',
    paymentStatus: 'Pending'
  });
  const availableCottages = cottages.filter(
    (cottage) => cottage.status === 'Available'
  );
  const handleChange = (
  e: React.ChangeEvent<HTMLSelectElement | HTMLInputElement>) =>
  {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Validate form
    if (!formData.name.trim()) {
      setNotification({
        type: 'error',
        message: 'Please enter the guest name'
      });
      return;
    }
    if (formData.guestType === 'With cottage' && !formData.assignedCottage) {
      setNotification({
        type: 'error',
        message: 'Please select a cottage for the guest'
      });
      return;
    }
    // In a real app, this would send data to backend
    // For demo, we'll just show a success message
    setNotification({
      type: 'success',
      message: 'Guest entry logged successfully! Ready to print.'
    });
    // Reset form after successful submission
    setTimeout(() => {
      setFormData({
        name: '',
        guestType: 'Swimmer',
        numberOfGuests: 1,
        assignedCottage: '',
        paymentStatus: 'Pending'
      });
      setNotification(null);
      navigate('/receptionist');
    }, 2000);
  };
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar title="Resort Management System" />
      <main className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">New Guest Entry</h1>
          <p className="text-gray-600">
            Fill out the form to register a new guest
          </p>
        </div>
        {notification &&
        <div
          className={`mb-6 p-4 rounded-md ${notification.type === 'success' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
          
            <div className="flex">
              <div className="flex-shrink-0">
                {notification.type === 'success' ?
              <CheckIcon className="h-5 w-5 text-green-400" /> :

              <AlertCircleIcon className="h-5 w-5 text-red-400" />
              }
              </div>
              <div className="ml-3">
                <p className="text-sm font-medium">{notification.message}</p>
              </div>
            </div>
          </div>
        }
        <div className="bg-white shadow rounded-lg p-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-6">
              <div className="sm:col-span-6">
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-gray-700">
                  
                  Guest Name
                </label>
                <input
                  type="text"
                  name="name"
                  id="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter guest name"
                  className="mt-1 focus:ring-blue-500 focus:border-blue-500 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md"
                  required />
                
              </div>
              <div className="sm:col-span-3">
                <label
                  htmlFor="guestType"
                  className="block text-sm font-medium text-gray-700">
                  
                  Guest Type
                </label>
                <select
                  id="guestType"
                  name="guestType"
                  value={formData.guestType}
                  onChange={handleChange}
                  className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md">
                  
                  <option value="Swimmer">Swimmer only</option>
                  <option value="With cottage">With cottage</option>
                </select>
              </div>
              <div className="sm:col-span-3">
                <label
                  htmlFor="numberOfGuests"
                  className="block text-sm font-medium text-gray-700">
                  
                  Number of Guests
                </label>
                <input
                  type="number"
                  name="numberOfGuests"
                  id="numberOfGuests"
                  min="1"
                  max="20"
                  value={formData.numberOfGuests}
                  onChange={handleChange}
                  className="mt-1 focus:ring-blue-500 focus:border-blue-500 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md" />
                
              </div>
              <div className="sm:col-span-3">
                <label
                  htmlFor="entryDate"
                  className="block text-sm font-medium text-gray-700">
                  
                  Entry Date & Time
                </label>
                <input
                  type="text"
                  name="entryDate"
                  id="entryDate"
                  value={new Date().toLocaleString()}
                  disabled
                  className="mt-1 bg-gray-50 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md" />
                
              </div>
              <div className="sm:col-span-3">
                <label
                  htmlFor="paymentStatus"
                  className="block text-sm font-medium text-gray-700">
                  
                  Payment Status
                </label>
                <select
                  id="paymentStatus"
                  name="paymentStatus"
                  value={formData.paymentStatus}
                  onChange={handleChange}
                  className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md">
                  
                  <option value="Paid">Paid</option>
                  <option value="Pending">Pending</option>
                </select>
              </div>
              {formData.guestType === 'With cottage' &&
              <div className="sm:col-span-6">
                  <label
                  htmlFor="assignedCottage"
                  className="block text-sm font-medium text-gray-700">
                  
                    Assign Cottage
                  </label>
                  <select
                  id="assignedCottage"
                  name="assignedCottage"
                  value={formData.assignedCottage}
                  onChange={handleChange}
                  className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md">
                  
                    <option value="">Select a cottage</option>
                    {availableCottages.map((cottage) =>
                  <option key={cottage.id} value={cottage.id}>
                        {cottage.name} (Capacity: {cottage.capacity})
                      </option>
                  )}
                  </select>
                </div>
              }
              <div className="sm:col-span-6">
                <label
                  htmlFor="receptionist"
                  className="block text-sm font-medium text-gray-700">
                  
                  Receptionist
                </label>
                <input
                  type="text"
                  name="receptionist"
                  id="receptionist"
                  value={user?.username || ''}
                  disabled
                  className="mt-1 bg-gray-50 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md" />
                
              </div>
            </div>
            <div className="flex justify-end space-x-3">
              <Button
                type="button"
                variant="secondary"
                onClick={() => navigate('/receptionist')}>
                
                Cancel
              </Button>
              <Button type="submit" variant="primary">
                Submit Entry
              </Button>
            </div>
          </form>
        </div>
      </main>
    </div>);

};
export default GuestEntryForm;