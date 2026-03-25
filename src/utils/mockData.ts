export interface Guest {
  id: string;
  name: string;
  type: 'Swimmer' | 'With cottage';
  numberOfGuests: number;
  entryTime: string;
  assignedCottage: string | null;
  paymentStatus: 'Paid' | 'Pending';
  receptionist: string;
  status: 'New' | 'Printed';
  printedTime?: string;
  amount: number;
}
export interface Cottage {
  id: string;
  name: string;
  capacity: number;
  status: 'Available' | 'Occupied' | 'Maintenance';
  currentGuests?: string;
  checkInTime?: string;
  checkOutTime?: string;
}
export interface SystemLog {
  id: string;
  timestamp: string;
  user: string;
  action: string;
  details: string;
}
// Revenue data by date
export interface RevenueData {
  date: string;
  swimmerRevenue: number;
  cottageRevenue: number;
  totalRevenue: number;
  guestCount: number;
}
// Initial mock data
export const initialGuests: Guest[] = [
{
  id: 'G001',
  name: 'John Smith',
  type: 'With cottage',
  numberOfGuests: 4,
  entryTime: '2023-07-10T09:30:00',
  assignedCottage: 'C001',
  paymentStatus: 'Paid',
  receptionist: 'Jane Doe',
  status: 'New',
  amount: 2000
},
{
  id: 'G002',
  name: 'Maria Garcia',
  type: 'Swimmer',
  numberOfGuests: 2,
  entryTime: '2023-07-10T10:15:00',
  assignedCottage: null,
  paymentStatus: 'Paid',
  receptionist: 'Jane Doe',
  status: 'New',
  amount: 300
},
{
  id: 'G003',
  name: 'David Johnson',
  type: 'With cottage',
  numberOfGuests: 6,
  entryTime: '2023-07-10T11:00:00',
  assignedCottage: 'C003',
  paymentStatus: 'Pending',
  receptionist: 'John Smith',
  status: 'Printed',
  printedTime: '2023-07-10T11:10:00',
  amount: 3000
},
{
  id: 'G004',
  name: 'Sarah Williams',
  type: 'Swimmer',
  numberOfGuests: 3,
  entryTime: '2023-07-11T09:00:00',
  assignedCottage: null,
  paymentStatus: 'Paid',
  receptionist: 'Jane Doe',
  status: 'Printed',
  printedTime: '2023-07-11T09:15:00',
  amount: 450
},
{
  id: 'G005',
  name: 'Michael Brown',
  type: 'With cottage',
  numberOfGuests: 5,
  entryTime: '2023-07-11T10:30:00',
  assignedCottage: 'C002',
  paymentStatus: 'Paid',
  receptionist: 'John Smith',
  status: 'Printed',
  printedTime: '2023-07-11T10:40:00',
  amount: 2500
},
{
  id: 'G006',
  name: 'Jennifer Lee',
  type: 'Swimmer',
  numberOfGuests: 4,
  entryTime: '2023-07-12T11:45:00',
  assignedCottage: null,
  paymentStatus: 'Paid',
  receptionist: 'Jane Doe',
  status: 'Printed',
  printedTime: '2023-07-12T11:55:00',
  amount: 600
},
{
  id: 'G007',
  name: 'Robert Taylor',
  type: 'With cottage',
  numberOfGuests: 8,
  entryTime: '2023-07-12T14:20:00',
  assignedCottage: 'C004',
  paymentStatus: 'Paid',
  receptionist: 'John Smith',
  status: 'Printed',
  printedTime: '2023-07-12T14:30:00',
  amount: 4000
}];

export const initialCottages: Cottage[] = [
{
  id: 'C001',
  name: 'Beachside Villa 1',
  capacity: 4,
  status: 'Occupied',
  currentGuests: 'Family of 4',
  checkInTime: '2023-07-10T09:30:00'
},
{
  id: 'C002',
  name: 'Beachside Villa 2',
  capacity: 4,
  status: 'Available'
},
{
  id: 'C003',
  name: 'Garden Cottage 1',
  capacity: 6,
  status: 'Occupied',
  currentGuests: 'Group of 6',
  checkInTime: '2023-07-10T11:00:00'
},
{
  id: 'C004',
  name: 'Garden Cottage 2',
  capacity: 6,
  status: 'Available'
},
{
  id: 'C005',
  name: 'Poolside Cabana 1',
  capacity: 2,
  status: 'Maintenance'
},
{
  id: 'C006',
  name: 'Poolside Cabana 2',
  capacity: 2,
  status: 'Available'
}];

export const initialSystemLogs: SystemLog[] = [
{
  id: 'L001',
  timestamp: '2023-07-10T09:30:00',
  user: 'Jane Doe (Receptionist)',
  action: 'Guest Entry',
  details: 'Created new guest entry G001'
},
{
  id: 'L002',
  timestamp: '2023-07-10T10:15:00',
  user: 'Jane Doe (Receptionist)',
  action: 'Guest Entry',
  details: 'Created new guest entry G002'
},
{
  id: 'L003',
  timestamp: '2023-07-10T10:20:00',
  user: 'Admin User (Admin)',
  action: 'Ticket Approval',
  details: 'Approved ticket G002'
},
{
  id: 'L004',
  timestamp: '2023-07-10T11:00:00',
  user: 'John Smith (Receptionist)',
  action: 'Guest Entry',
  details: 'Created new guest entry G003'
},
{
  id: 'L005',
  timestamp: '2023-07-10T11:05:00',
  user: 'Admin User (Admin)',
  action: 'Ticket Approval',
  details: 'Approved ticket G003'
},
{
  id: 'L006',
  timestamp: '2023-07-10T11:10:00',
  user: 'John Smith (Receptionist)',
  action: 'Ticket Printing',
  details: 'Printed ticket G003'
}];


// Generate revenue data from guests
export const generateRevenueData = (guests: Guest[]): RevenueData[] => {
  const revenueByDate: {[key: string]: RevenueData;} = {};
  guests.forEach((guest) => {
    // Extract date part only
    const date = new Date(guest.entryTime).toISOString().split('T')[0];
    if (!revenueByDate[date]) {
      revenueByDate[date] = {
        date,
        swimmerRevenue: 0,
        cottageRevenue: 0,
        totalRevenue: 0,
        guestCount: 0
      };
    }
    if (guest.paymentStatus === 'Paid') {
      if (guest.type === 'Swimmer') {
        revenueByDate[date].swimmerRevenue += guest.amount;
      } else {
        revenueByDate[date].cottageRevenue += guest.amount;
      }
      revenueByDate[date].totalRevenue += guest.amount;
    }
    revenueByDate[date].guestCount += guest.numberOfGuests;
  });
  return Object.values(revenueByDate).sort(
    (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
  );
};