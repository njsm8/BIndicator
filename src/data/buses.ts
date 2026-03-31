export interface BusRoute {
  id: string;
  number: string;
  from: string;
  to: string;
  stops: BusStop[];
  frequency: string;
  firstBus: string;
  lastBus: string;
}

export interface BusStop {
  id: string;
  name: string;
  order: number;
  routes: string[];
  distance?: string;
}

export const busRoutes: BusRoute[] = [
  {
    id: 'b1',
    number: '500-D',
    from: 'HEBBAL',
    to: 'SILK BOARD',
    frequency: '10 mins',
    firstBus: '05:30 AM',
    lastBus: '11:00 PM',
    stops: [
      { id: 'bs1', name: 'HEBBAL', order: 1, routes: ['500-D', '500-C', '401'] },
      { id: 'bs2', name: 'MEKHRI CIRCLE', order: 2, routes: ['500-D', '335-E'] },
      { id: 'bs3', name: 'KALYAN NAGAR', order: 3, routes: ['500-D', '333'] },
      { id: 'bs4', name: 'BABUSAPALAYA', order: 4, routes: ['500-D'] },
      { id: 'bs5', name: 'KASTURI NAGAR', order: 5, routes: ['500-D', '335-E'] },
      { id: 'bs6', name: 'TIN FACTORY', order: 6, routes: ['500-D', '500-C', '201'] },
      { id: 'bs7', name: 'MARATHAHALLI BRIDGE', order: 7, routes: ['500-D', '335-E', '333P'] },
      { id: 'bs8', name: 'MULTIPLEX', order: 8, routes: ['500-D', '500-K', 'G-4'] },
      { id: 'bs9', name: 'SILK BOARD', order: 9, routes: ['500-D', '500-C', '201', '335-E'] },
    ],
  },
  {
    id: 'b2',
    number: '500-C',
    from: 'HEBBAL',
    to: 'ELECTRONIC CITY',
    frequency: '15 mins',
    firstBus: '05:45 AM',
    lastBus: '10:30 PM',
    stops: [
      { id: 'bs10', name: 'HEBBAL', order: 1, routes: ['500-C', '500-D', '401'] },
      { id: 'bs11', name: 'ESTEEM MALL', order: 2, routes: ['500-C'] },
      { id: 'bs12', name: 'TIN FACTORY', order: 3, routes: ['500-C', '500-D', '201'] },
      { id: 'bs13', name: 'KR PURAM', order: 4, routes: ['500-C', '333'] },
      { id: 'bs14', name: 'MARATHAHALLI', order: 5, routes: ['500-C', '500-D'] },
      { id: 'bs15', name: 'SILK BOARD', order: 6, routes: ['500-C', '500-D'] },
      { id: 'bs16', name: 'ELECTRONIC CITY', order: 7, routes: ['500-C', '335-E'] },
    ],
  },
  {
    id: 'b3',
    number: '335-E',
    from: 'BANASHANKARI',
    to: 'WHITEFIELD',
    frequency: '20 mins',
    firstBus: '06:00 AM',
    lastBus: '10:00 PM',
    stops: [
      { id: 'bs17', name: 'BANASHANKARI', order: 1, routes: ['335-E'] },
      { id: 'bs18', name: 'JAYANAGAR', order: 2, routes: ['335-E', '201'] },
      { id: 'bs19', name: 'KORAMANGALA', order: 3, routes: ['335-E'] },
      { id: 'bs20', name: 'SILK BOARD', order: 4, routes: ['335-E', '500-D'] },
      { id: 'bs21', name: 'HSR LAYOUT', order: 5, routes: ['335-E'] },
      { id: 'bs22', name: 'MARATHAHALLI', order: 6, routes: ['335-E', '500-D'] },
      { id: 'bs23', name: 'WHITEFIELD', order: 7, routes: ['335-E'] },
    ],
  },
  {
    id: 'b4',
    number: '201',
    from: 'KEMPEGOWDA BUS STATION',
    to: 'ELECTRONIC CITY',
    frequency: '12 mins',
    firstBus: '05:30 AM',
    lastBus: '11:00 PM',
    stops: [
      { id: 'bs24', name: 'KEMPEGOWDA BUS STATION', order: 1, routes: ['201', '333'] },
      { id: 'bs25', name: 'SHANTHINAGAR', order: 2, routes: ['201'] },
      { id: 'bs26', name: 'JAYANAGAR', order: 3, routes: ['201', '335-E'] },
      { id: 'bs27', name: 'BTM LAYOUT', order: 4, routes: ['201'] },
      { id: 'bs28', name: 'SILK BOARD', order: 5, routes: ['201', '500-D'] },
      { id: 'bs29', name: 'BOMMANAHALLI', order: 6, routes: ['201'] },
      { id: 'bs30', name: 'ELECTRONIC CITY', order: 7, routes: ['201', '500-C'] },
    ],
  },
  {
    id: 'b5',
    number: '333',
    from: 'KEMPEGOWDA BUS STATION',
    to: 'HOSKOTE',
    frequency: '25 mins',
    firstBus: '06:00 AM',
    lastBus: '09:30 PM',
    stops: [
      { id: 'bs31', name: 'KEMPEGOWDA BUS STATION', order: 1, routes: ['333', '201'] },
      { id: 'bs32', name: 'SHIVAJINAGAR', order: 2, routes: ['333'] },
      { id: 'bs33', name: 'INDIRANAGAR', order: 3, routes: ['333'] },
      { id: 'bs34', name: 'KR PURAM', order: 4, routes: ['333', '500-C'] },
      { id: 'bs35', name: 'HOSKOTE', order: 5, routes: ['333'] },
    ],
  },
];

export const nearbyStops: BusStop[] = [
  { id: 'ns1', name: 'MARATHAHALLI BRIDGE', order: 0, routes: ['500-D', '335-E', '333P'], distance: '200m' },
  { id: 'ns2', name: 'MULTIPLEX', order: 0, routes: ['500-D', '500-K', 'G-4'], distance: '450m' },
  { id: 'ns3', name: 'KUNDALAHALLI GATE', order: 0, routes: ['500-C', '335-E'], distance: '800m' },
];
