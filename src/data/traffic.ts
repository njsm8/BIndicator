export interface TrafficIncident {
  id: string;
  location: string;
  description: string;
  impact: 'HIGH IMPACT' | 'MEDIUM' | 'LOW';
  speed: number;
  updatedAgo: string;
}

export const trafficIncidents: TrafficIncident[] = [
  {
    id: 't1',
    location: 'SILK BOARD JUNCTION',
    description: 'Water logging near flyover. Expect 45 min delay from HSR side.',
    impact: 'HIGH IMPACT',
    speed: 4,
    updatedAgo: '2M AGO',
  },
  {
    id: 't2',
    location: 'INDIRANAGAR 100FT RD',
    description: 'Vehicle breakdown near Metro station. Traffic moving slowly.',
    impact: 'MEDIUM',
    speed: 12,
    updatedAgo: '5M AGO',
  },
  {
    id: 't3',
    location: 'HEBBAL FLYOVER',
    description: 'Massive bottleneck towards Airport. Construction work narrowed lanes.',
    impact: 'HIGH IMPACT',
    speed: 8,
    updatedAgo: '3M AGO',
  },
  {
    id: 't4',
    location: 'ORR — MARATHAHALLI',
    description: 'Heavy congestion due to peak hour traffic. All lanes slow.',
    impact: 'HIGH IMPACT',
    speed: 6,
    updatedAgo: '1M AGO',
  },
  {
    id: 't5',
    location: 'KR PURAM RAILWAY GATE',
    description: 'Railway gate closure. Expected to reopen in 15 mins.',
    impact: 'MEDIUM',
    speed: 0,
    updatedAgo: '8M AGO',
  },
  {
    id: 't6',
    location: 'KORAMANGALA 5TH BLOCK',
    description: 'Minor accident cleared. Traffic resuming slowly.',
    impact: 'LOW',
    speed: 18,
    updatedAgo: '12M AGO',
  },
];

export const criticalAlert = 'CRITICAL: 12 Incidents reported in the last 30 mins. Heavy congestion on ORR.';
