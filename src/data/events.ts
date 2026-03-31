export interface CityEvent {
  id: string;
  name: string;
  category: 'TECH' | 'MUSIC' | 'COMEDY' | 'FOOD' | 'THEATRE';
  venue: string;
  date: string;
  time: string;
  price: string;
  cta: string;
  color: string;
}

export const cityEvents: CityEvent[] = [
  {
    id: 'e1',
    name: "UNFOLD '24: WEB3 HACKATHON",
    category: 'TECH',
    venue: 'KTPO, Whitefield',
    date: '2024-10-14',
    time: '10:00 AM',
    price: 'FREE',
    cta: 'REGISTER_',
    color: '#2980B9',
  },
  {
    id: 'e2',
    name: 'LIVE: JAZZ AT THE PARK',
    category: 'MUSIC',
    venue: 'Cubbon Park Pavilion',
    date: '2024-10-14',
    time: '07:30 PM',
    price: '₹499',
    cta: 'BOOK_TICKETS',
    color: '#9B59B6',
  },
  {
    id: 'e3',
    name: 'OPEN MIC NIGHT: BLR SPECIAL',
    category: 'COMEDY',
    venue: 'That Comedy Club, Indiranagar',
    date: '2024-10-14',
    time: '08:00 PM',
    price: '₹250',
    cta: 'RESERVE_',
    color: '#E74C3C',
  },
  {
    id: 'e4',
    name: 'REACT CONF BANGALORE',
    category: 'TECH',
    venue: 'Radisson Blu, ORR',
    date: '2024-10-15',
    time: '09:00 AM',
    price: '₹1,500',
    cta: 'REGISTER_',
    color: '#2980B9',
  },
  {
    id: 'e5',
    name: 'KANNADA NATAK: SANKRANTI',
    category: 'THEATRE',
    venue: 'Ranga Shankara, JP Nagar',
    date: '2024-10-15',
    time: '06:30 PM',
    price: '₹300',
    cta: 'BOOK_TICKETS',
    color: '#27AE60',
  },
  {
    id: 'e6',
    name: 'ELECTRONICA: BASS CAMP',
    category: 'MUSIC',
    venue: 'Phoenix Marketcity, Whitefield',
    date: '2024-10-16',
    time: '09:00 PM',
    price: '₹799',
    cta: 'BOOK_TICKETS',
    color: '#9B59B6',
  },
  {
    id: 'e7',
    name: 'STARTUP PITCH DAY',
    category: 'TECH',
    venue: 'WeWork, Koramangala',
    date: '2024-10-16',
    time: '02:00 PM',
    price: 'FREE',
    cta: 'RSVP_',
    color: '#2980B9',
  },
  {
    id: 'e8',
    name: 'FOOD TRUCK FESTIVAL',
    category: 'FOOD',
    venue: 'Jayamahal Palace Grounds',
    date: '2024-10-17',
    time: '11:00 AM',
    price: '₹200',
    cta: 'GET_PASS_',
    color: '#E67E22',
  },
  {
    id: 'e9',
    name: 'BISKIT: STAND UP SPECIAL',
    category: 'COMEDY',
    venue: 'BFlat, 100ft Road',
    date: '2024-10-17',
    time: '08:30 PM',
    price: '₹499',
    cta: 'RESERVE_',
    color: '#E74C3C',
  },
  {
    id: 'e10',
    name: 'ACOUSTIC SUNSET SESSION',
    category: 'MUSIC',
    venue: 'Atta Galatta, Koramangala',
    date: '2024-10-14',
    time: '05:00 PM',
    price: '₹150',
    cta: 'BOOK_TICKETS',
    color: '#9B59B6',
  },
];
