export interface TripOption {
  id: string;
  mode: 'M' | 'C' | 'A' | 'B';
  label: string;
  subtitle: string;
  price: string;
  duration: string;
  badge?: string;
  color: string;
}

export const mockTrips: TripOption[] = [
  {
    id: 'trip1',
    mode: 'M',
    label: 'PURPLE LINE',
    subtitle: 'Next train in 4 mins',
    price: '₹30.00',
    duration: '18 MINS',
    badge: 'FASTEST',
    color: '#9B59B6',
  },
  {
    id: 'trip2',
    mode: 'C',
    label: 'UBER / OLA',
    subtitle: '5 mins away • Prime',
    price: '₹245.00',
    duration: '34 MINS',
    color: '#F39C12',
  },
  {
    id: 'trip3',
    mode: 'A',
    label: 'Namma Yatri',
    subtitle: '2 mins away • Metered',
    price: '₹112.00',
    duration: '32 MINS',
    color: '#E67E22',
  },
  {
    id: 'trip4',
    mode: 'B',
    label: 'BMTC G-LINE',
    subtitle: 'Bus 335-E • Arriving',
    price: '₹20.00',
    duration: '45 MINS',
    color: '#E74C3C',
  },
];

export const walletTransactions = [
  { id: 'w1', name: 'INDIRANAGAR STATION', date: '14 OCT • 08:42 AM', amount: -28.00 },
  { id: 'w2', name: 'WALLET TOP-UP', date: '12 OCT • UPI-9921', amount: 500.00 },
  { id: 'w3', name: 'MG ROAD STATION', date: '11 OCT • 18:15 PM', amount: -17.00 },
  { id: 'w4', name: 'CUBBON PARK STATION', date: '11 OCT • 09:30 AM', amount: -17.00 },
  { id: 'w5', name: 'KSR STATION', date: '10 OCT • 07:45 AM', amount: -22.00 },
  { id: 'w6', name: 'WALLET TOP-UP', date: '08 OCT • UPI-4412', amount: 200.00 },
];
