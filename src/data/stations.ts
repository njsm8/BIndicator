export interface Station {
  id: string;
  name: string;
  line: 'purple' | 'green' | 'yellow' | 'blue';
  order: number;
  interchange?: string;
  platform?: string;
  landmark?: string;
}

export const purpleLineStations: Station[] = [
  { id: 'p1', name: 'CHALLAGHATTA', line: 'purple', order: 1, platform: 'PL 01' },
  { id: 'p2', name: 'KENGERI', line: 'purple', order: 2, platform: 'PL 01' },
  { id: 'p3', name: 'KENGERI BUS TERMINAL', line: 'purple', order: 3, platform: 'PL 02' },
  { id: 'p4', name: 'PATTANAGERE', line: 'purple', order: 4, platform: 'PL 01' },
  { id: 'p5', name: 'JNANABHARATHI', line: 'purple', order: 5, platform: 'PL 01' },
  { id: 'p6', name: 'RAJARAJESHWARI NAGAR', line: 'purple', order: 6, platform: 'PL 02' },
  { id: 'p7', name: 'NAYANDAHALLI', line: 'purple', order: 7, platform: 'PL 01' },
  { id: 'p8', name: 'MYSORE ROAD', line: 'purple', order: 8, platform: 'PL 01' },
  { id: 'p9', name: 'DEEPANJALI NAGAR', line: 'purple', order: 9, platform: 'PL 02' },
  { id: 'p10', name: 'ATTIGUPPE', line: 'purple', order: 10, platform: 'PL 01' },
  { id: 'p11', name: 'VIJAYANAGAR', line: 'purple', order: 11, platform: 'PL 01' },
  { id: 'p12', name: 'HOSAHALLI', line: 'purple', order: 12, platform: 'PL 02' },
  { id: 'p13', name: 'MAGADI ROAD', line: 'purple', order: 13, platform: 'PL 02' },
  { id: 'p14', name: 'KSR STATION', line: 'purple', order: 14, platform: 'PL 01', interchange: 'green', landmark: 'City Railway Station' },
  { id: 'p15', name: 'NADAPRABHU KEMPEGOWDA', line: 'purple', order: 15, platform: 'PL 01', landmark: 'Majestic' },
  { id: 'p16', name: 'CUBBON PARK', line: 'purple', order: 16, platform: 'PL 01', landmark: 'Cubbon Park' },
  { id: 'p17', name: 'MG ROAD', line: 'purple', order: 17, platform: 'PL 01', interchange: 'green', landmark: 'MG Road' },
  { id: 'p18', name: 'TRINITY', line: 'purple', order: 18, platform: 'PL 01', landmark: 'Business Hub' },
  { id: 'p19', name: 'HALASURU', line: 'purple', order: 19, platform: 'PL 02' },
  { id: 'p20', name: 'INDIRANAGAR', line: 'purple', order: 20, platform: 'PL 01', landmark: 'Restaurant Row' },
  { id: 'p21', name: 'SWAMI VIVEKANANDA ROAD', line: 'purple', order: 21, platform: 'PL 01' },
  { id: 'p22', name: 'BAIYAPPANAHALLI', line: 'purple', order: 22, platform: 'PL 01' },
  { id: 'p23', name: 'WHITEFIELD', line: 'purple', order: 23, platform: 'PL 01', landmark: 'IT Hub' },
];

export const greenLineStations: Station[] = [
  { id: 'g1', name: 'MADAVARA', line: 'green', order: 1, platform: 'PL 01' },
  { id: 'g2', name: 'CHIKKABIDARAKALLU', line: 'green', order: 2, platform: 'PL 01' },
  { id: 'g3', name: 'MANJUNATHANAGAR', line: 'green', order: 3, platform: 'PL 02' },
  { id: 'g4', name: 'NAGASANDRA', line: 'green', order: 4, platform: 'PL 01' },
  { id: 'g5', name: 'DASARAHALLI', line: 'green', order: 5, platform: 'PL 01' },
  { id: 'g6', name: 'JALAHALLI', line: 'green', order: 6, platform: 'PL 02' },
  { id: 'g7', name: 'PEENYA INDUSTRY', line: 'green', order: 7, platform: 'PL 01' },
  { id: 'g8', name: 'PEENYA', line: 'green', order: 8, platform: 'PL 01' },
  { id: 'g9', name: 'GORAGUNTEPALYA', line: 'green', order: 9, platform: 'PL 02' },
  { id: 'g10', name: 'YESHWANTHPUR', line: 'green', order: 10, platform: 'PL 01' },
  { id: 'g11', name: 'SANDAL SOAP FACTORY', line: 'green', order: 11, platform: 'PL 01' },
  { id: 'g12', name: 'MAHALAKSHMI', line: 'green', order: 12, platform: 'PL 02' },
  { id: 'g13', name: 'RAJAJINAGAR', line: 'green', order: 13, platform: 'PL 01' },
  { id: 'g14', name: 'KUVEMPU ROAD', line: 'green', order: 14, platform: 'PL 01' },
  { id: 'g15', name: 'SRIRAMPURA', line: 'green', order: 15, platform: 'PL 02' },
  { id: 'g16', name: 'SAMPIGE ROAD', line: 'green', order: 16, platform: 'PL 01' },
  { id: 'g17', name: 'NADAPRABHU KEMPEGOWDA', line: 'green', order: 17, platform: 'PL 02', interchange: 'purple', landmark: 'Majestic' },
  { id: 'g18', name: 'CHICKPETE', line: 'green', order: 18, platform: 'PL 01' },
  { id: 'g19', name: 'KRISHNA RAJENDRA MARKET', line: 'green', order: 19, platform: 'PL 01' },
  { id: 'g20', name: 'NATIONAL COLLEGE', line: 'green', order: 20, platform: 'PL 02' },
  { id: 'g21', name: 'LALBAGH', line: 'green', order: 21, platform: 'PL 01', landmark: 'Botanical Garden' },
  { id: 'g22', name: 'SOUTH END CIRCLE', line: 'green', order: 22, platform: 'PL 01' },
  { id: 'g23', name: 'JAYANAGAR', line: 'green', order: 23, platform: 'PL 02' },
  { id: 'g24', name: 'RV ROAD', line: 'green', order: 24, platform: 'PL 01' },
  { id: 'g25', name: 'BANASHANKARI', line: 'green', order: 25, platform: 'PL 01' },
  { id: 'g26', name: 'JP NAGAR', line: 'green', order: 26, platform: 'PL 02' },
  { id: 'g27', name: 'YELACHENAHALLI', line: 'green', order: 27, platform: 'PL 01' },
  { id: 'g28', name: 'KONANAKUNTE CROSS', line: 'green', order: 28, platform: 'PL 01' },
  { id: 'g29', name: 'DODDAKALLASANDRA', line: 'green', order: 29, platform: 'PL 02' },
  { id: 'g30', name: 'VAJARAHALLI', line: 'green', order: 30, platform: 'PL 01' },
  { id: 'g31', name: 'TALAGHATTAPURA', line: 'green', order: 31, platform: 'PL 01' },
  { id: 'g32', name: 'SILK INSTITUTE', line: 'green', order: 32, platform: 'PL 01' },
];

export const yellowLineStations: Station[] = [
  { id: 'y1', name: 'BOMMASANDRA', line: 'yellow', order: 1, platform: 'PL 01' },
  { id: 'y2', name: 'HOSA ROAD', line: 'yellow', order: 2, platform: 'PL 01' },
  { id: 'y3', name: 'KUDLU GATE', line: 'yellow', order: 3, platform: 'PL 02' },
  { id: 'y4', name: 'SINGASANDRA', line: 'yellow', order: 4, platform: 'PL 01' },
  { id: 'y5', name: 'CENTRAL SILK BOARD', line: 'yellow', order: 5, platform: 'PL 01' },
  { id: 'y6', name: 'HSR LAYOUT', line: 'yellow', order: 6, platform: 'PL 02' },
  { id: 'y7', name: 'AGARA', line: 'yellow', order: 7, platform: 'PL 01' },
  { id: 'y8', name: 'IBBALUR', line: 'yellow', order: 8, platform: 'PL 01' },
  { id: 'y9', name: 'BELLANDUR', line: 'yellow', order: 9, platform: 'PL 02' },
  { id: 'y10', name: 'KADUBEESANAHALLI', line: 'yellow', order: 10, platform: 'PL 01' },
];

export const allStations = [...purpleLineStations, ...greenLineStations, ...yellowLineStations];

export const getLineColor = (line: string) => {
  switch (line) {
    case 'purple': return '#9B59B6';
    case 'green': return '#27AE60';
    case 'yellow': return '#F1C40F';
    case 'blue': return '#2980B9';
    default: return '#888888';
  }
};
