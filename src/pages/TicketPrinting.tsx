import React, { useEffect, useState, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Navbar from '../components/shared/Navbar';
import Button from '../components/shared/Button';
import { initialGuests, Guest } from '../utils/mockData';
import { PrinterIcon, CheckCircleIcon, ArrowLeftIcon } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
const TicketPrinting: React.FC = () => {
  const { id } = useParams<{
    id: string;
  }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [guest, setGuest] = useState<Guest | undefined>();
  const [isPrinted, setIsPrinted] = useState(false);
  const [signature, setSignature] = useState('');
  const ticketRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    // In a real app, this would be an API call
    const foundGuest = initialGuests.find((g) => g.id === id);
    setGuest(foundGuest);
  }, [id]);
  const handlePrint = () => {
    if (!signature) {
      alert('Please add your signature before printing');
      return;
    }
    // Simulate printing
    setIsPrinted(true);
    // In a real app, this would update the status in the database
    setTimeout(() => {
      navigate('/receptionist');
    }, 3000);
  };
  if (!guest) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar title="Resort Management System" />
        <main className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-xl font-semibold text-gray-800">
              Guest entry not found
            </h2>
            <Button
              variant="primary"
              onClick={() =>
              navigate(user?.role === 'admin' ? '/admin' : '/receptionist')
              }
              className="mt-4">
              
              Return to Dashboard
            </Button>
          </div>
        </main>
      </div>);

  }
  // If admin is viewing (they should only monitor)
  if (user?.role === 'admin') {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar title="Resort Management System" />
        <main className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex items-center">
            <button
              onClick={() => navigate('/admin')}
              className="mr-4 text-gray-600 hover:text-gray-900">
              
              <ArrowLeftIcon size={20} />
            </button>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Ticket Information
              </h1>
              <p className="text-gray-600">View ticket details (admin view)</p>
            </div>
          </div>
          <div className="bg-blue-50 border border-blue-200 text-blue-700 px-4 py-3 rounded flex items-center mb-6">
            <CheckCircleIcon size={20} className="mr-2" />
            <span>
              As an administrator, you can view ticket details but only
              receptionists can print tickets.
            </span>
          </div>
          <div className="bg-white shadow rounded-lg p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">
              Ticket Details
            </h2>
            <div className="border-2 border-blue-200 rounded-lg p-6 bg-white">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <img
                    src="https://placehold.co/200x80?text=Resort+Logo"
                    alt="Resort Logo"
                    className="h-16 w-auto" />
                  
                </div>
                <div className="text-right">
                  <h3 className="text-lg font-bold text-blue-600">
                    ENTRY TICKET
                  </h3>
                  <p className="text-sm text-gray-500">Ticket ID: {guest.id}</p>
                </div>
              </div>
              <div className="border-t border-b border-gray-200 py-4 mb-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-500">Guest Name:</p>
                    <p className="font-medium">{guest.name}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Entry Type:</p>
                    <p className="font-medium">{guest.type}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Number of Guests:</p>
                    <p className="font-medium">{guest.numberOfGuests}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Entry Date & Time:</p>
                    <p className="font-medium">
                      {new Date(guest.entryTime).toLocaleString()}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Payment Status:</p>
                    <p
                      className={`font-medium ${guest.paymentStatus === 'Paid' ? 'text-green-600' : 'text-yellow-600'}`}>
                      
                      {guest.paymentStatus}
                    </p>
                  </div>
                  {guest.assignedCottage &&
                  <div>
                      <p className="text-sm text-gray-500">Assigned Cottage:</p>
                      <p className="font-medium">{guest.assignedCottage}</p>
                    </div>
                  }
                  <div>
                    <p className="text-sm text-gray-500">Receptionist:</p>
                    <p className="font-medium">{guest.receptionist}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Status:</p>
                    <p className="font-medium">{guest.status}</p>
                  </div>
                  {guest.printedTime &&
                  <div>
                      <p className="text-sm text-gray-500">Printed Time:</p>
                      <p className="font-medium">
                        {new Date(guest.printedTime).toLocaleString()}
                      </p>
                    </div>
                  }
                </div>
              </div>
            </div>
          </div>
          <div className="mt-6">
            <Button variant="primary" onClick={() => navigate('/admin')}>
              Return to Dashboard
            </Button>
          </div>
        </main>
      </div>);

  }
  // If ticket is already printed
  if (guest.status === 'Printed') {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar title="Resort Management System" />
        <main className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex items-center">
            <button
              onClick={() => navigate('/receptionist')}
              className="mr-4 text-gray-600 hover:text-gray-900">
              
              <ArrowLeftIcon size={20} />
            </button>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Ticket Information
              </h1>
              <p className="text-gray-600">
                This ticket has already been printed
              </p>
            </div>
          </div>
          <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded flex items-center mb-6">
            <CheckCircleIcon size={20} className="mr-2" />
            <span>
              This ticket has already been printed on{' '}
              {guest.printedTime ?
              new Date(guest.printedTime).toLocaleString() :
              'an earlier date'}
              .
            </span>
          </div>
          <Button variant="primary" onClick={() => navigate('/receptionist')}>
            Return to Dashboard
          </Button>
        </main>
      </div>);

  }
  // For receptionist to print a new ticket
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar title="Resort Management System" />
      <main className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex items-center">
          <button
            onClick={() => navigate('/receptionist')}
            className="mr-4 text-gray-600 hover:text-gray-900">
            
            <ArrowLeftIcon size={20} />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              Ticket Printing
            </h1>
            <p className="text-gray-600">Print guest entry ticket</p>
          </div>
        </div>
        {isPrinted &&
        <div className="mb-6 bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded flex items-center">
            <CheckCircleIcon size={20} className="mr-2" />
            <span>Ticket printed successfully!</span>
          </div>
        }
        <div className="flex flex-col md:flex-row gap-6">
          <div className="bg-white shadow rounded-lg p-6 md:w-2/3">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">
              Ticket Preview
            </h2>
            <div
              ref={ticketRef}
              className="border-2 border-blue-200 rounded-lg p-6 bg-white">
              
              <div className="flex justify-between items-start mb-6">
                <div>
                  <img
                    src="https://placehold.co/200x80?text=Resort+Logo"
                    alt="Resort Logo"
                    className="h-16 w-auto" />
                  
                </div>
                <div className="text-right">
                  <h3 className="text-lg font-bold text-blue-600">
                    ENTRY TICKET
                  </h3>
                  <p className="text-sm text-gray-500">Ticket ID: {guest.id}</p>
                </div>
              </div>
              <div className="border-t border-b border-gray-200 py-4 mb-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-500">Guest Name:</p>
                    <p className="font-medium">{guest.name}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Entry Type:</p>
                    <p className="font-medium">{guest.type}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Number of Guests:</p>
                    <p className="font-medium">{guest.numberOfGuests}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Entry Date & Time:</p>
                    <p className="font-medium">
                      {new Date(guest.entryTime).toLocaleString()}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Payment Status:</p>
                    <p
                      className={`font-medium ${guest.paymentStatus === 'Paid' ? 'text-green-600' : 'text-yellow-600'}`}>
                      
                      {guest.paymentStatus}
                    </p>
                  </div>
                  {guest.assignedCottage &&
                  <div>
                      <p className="text-sm text-gray-500">Assigned Cottage:</p>
                      <p className="font-medium">{guest.assignedCottage}</p>
                    </div>
                  }
                  <div>
                    <p className="text-sm text-gray-500">Receptionist:</p>
                    <p className="font-medium">{guest.receptionist}</p>
                  </div>
                </div>
              </div>
              <div className="mb-4">
                <p className="text-sm text-gray-500">Signature:</p>
                <div className="h-12 border border-gray-300 rounded p-2 mt-1">
                  {signature &&
                  <p className="font-signature text-lg">{signature}</p>
                  }
                </div>
              </div>
              <div className="text-xs text-gray-500 text-center mt-6">
                <p>Please keep this ticket with you during your stay.</p>
                <p>
                  Valid for one-time entry on{' '}
                  {new Date(guest.entryTime).toLocaleDateString()}
                </p>
              </div>
            </div>
          </div>
          <div className="bg-white shadow rounded-lg p-6 md:w-1/3">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">
              Ticket Actions
            </h2>
            <div className="space-y-4">
              <div>
                <label
                  htmlFor="signature"
                  className="block text-sm font-medium text-gray-700 mb-1">
                  
                  Receptionist Signature
                </label>
                <input
                  type="text"
                  id="signature"
                  name="signature"
                  value={signature}
                  onChange={(e) => setSignature(e.target.value)}
                  className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                  placeholder="Type your name to sign"
                  required />
                
              </div>
              <Button
                variant="primary"
                fullWidth
                icon={<PrinterIcon size={16} />}
                onClick={handlePrint}
                disabled={isPrinted}>
                
                {isPrinted ? 'Printed Successfully' : 'Print Ticket'}
              </Button>
              <p className="text-sm text-gray-500 mt-2">
                This will print the ticket for the guest and mark the entry as
                processed.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>);

};
export default TicketPrinting;