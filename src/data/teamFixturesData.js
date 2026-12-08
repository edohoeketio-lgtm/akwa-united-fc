export const NNL_CLUBS = {
  AKW: { code: 'AKW', name: 'AKWA UNITED', logo: '/akwa-united-logo.png', bg: '#FF6900', fg: '#FFFFFF', accent: '#000000' },
  SPL: { code: 'SPL', name: 'SPORTING LAGOS', logo: '/images/clubs/sporting-lagos.png', bg: '#1D4ED8', fg: '#FFFFFF', accent: '#FACC15' },
  BYL: { code: 'BYL', name: 'BAYELSA UNITED', logo: null, bg: '#EAB308', fg: '#000000', accent: '#111111' },
  BLF: { code: 'BLF', name: 'BEYOND LIMITS', logo: null, bg: '#0EA5E9', fg: '#FFFFFF', accent: '#F59E0B' },
  SOL: { code: 'SOL', name: 'SOLUTION FC', logo: null, bg: '#15803D', fg: '#FFFFFF', accent: '#FFFFFF' },
  SMC: { code: 'SMC', name: 'SMART CITY FC', logo: null, bg: '#6D28D9', fg: '#FFFFFF', accent: '#FDE047' },
  ABK: { code: 'ABK', name: 'ABAKALIKI FC', logo: null, bg: '#B91C1C', fg: '#FFFFFF', accent: '#FFFFFF' },
  R2W: { code: 'R2W', name: 'RIGHT2WIN FC', logo: null, bg: '#0F172A', fg: '#FF6900', accent: '#FF6900' },
  EKT: { code: 'EKT', name: 'EKITI UNITED', logo: null, bg: '#166534', fg: '#FACC15', accent: '#FACC15' },
  OSU: { code: 'OSU', name: 'OSUN UNITED', logo: null, bg: '#1E40AF', fg: '#FFFFFF', accent: '#FFFFFF' },
  CRV: { code: 'CRV', name: 'CALABAR ROVERS', logo: null, bg: '#DC2626', fg: '#FFFFFF', accent: '#000000' },
  DKR: { code: 'DKR', name: 'DOKKAR KHAIRU', logo: null, bg: '#047857', fg: '#FFFFFF', accent: '#FBBF24' },
};

export const SCHEDULE_26_27_LEAGUE = [
  { id: 1, round: 'MATCHDAY 1', date: 'Sat, 22 Aug', time: '16:00', home: 'AKW', away: 'CRV', homeScore: 3, awayScore: 0 },
  { id: 2, round: 'MATCHDAY 2', date: 'Sat, 29 Aug', time: '16:00', home: 'EKT', away: 'AKW', homeScore: 1, awayScore: 2 },
  { id: 3, round: 'MATCHDAY 3', date: 'Sat, 05 Sep', time: '16:00', home: 'AKW', away: 'SPL', homeScore: 2, awayScore: 1 },
  { id: 4, round: 'MATCHDAY 4', date: 'Sat, 12 Sep', time: '16:00', home: 'BYL', away: 'AKW', homeScore: 1, awayScore: 1 },
  { id: 5, round: 'MATCHDAY 5', date: 'Sat, 19 Sep', time: '16:00', home: 'AKW', away: 'BLF', homeScore: 2, awayScore: 0 },
  { id: 6, round: 'MATCHDAY 6', date: 'Sat, 26 Sep', time: '16:00', home: 'SOL', away: 'AKW', homeScore: 0, awayScore: 1 },
  { id: 7, round: 'MATCHDAY 7', date: 'Sat, 03 Oct', time: '16:00', home: 'AKW', away: 'SMC', homeScore: 3, awayScore: 1 },
  { id: 8, round: 'MATCHDAY 8', date: 'Sat, 17 Oct', time: '16:00', home: 'ABK', away: 'AKW', homeScore: 2, awayScore: 1 },
  { id: 9, round: 'MATCHDAY 9', date: 'Sat, 24 Oct', time: '16:00', home: 'AKW', away: 'R2W', homeScore: 2, awayScore: 0 },
  { id: 10, round: 'MATCHDAY 10', date: 'Sat, 31 Oct', time: '16:00', home: 'OSU', away: 'AKW', homeScore: 0, awayScore: 0 },
  { id: 11, round: 'MATCHDAY 11', date: 'Sat, 14 Nov', time: '16:00', home: 'AKW', away: 'DKR', homeScore: 4, awayScore: 1 },
  { id: 12, round: 'MATCHDAY 12', date: 'Sat, 28 Nov', time: '16:00', home: 'CRV', away: 'AKW', homeScore: 0, awayScore: 2 },
  { id: 13, round: 'MATCHDAY 13', date: 'Sat, 12 Dec', time: '16:00', home: 'AKW', away: 'EKT', homeScore: null, awayScore: null },
  { id: 14, round: 'MATCHDAY 14', date: 'Sat, 19 Dec', time: '16:00', home: 'SPL', away: 'AKW', homeScore: null, awayScore: null },
  { id: 15, round: 'MATCHDAY 15', date: 'Sat, 09 Jan', time: '16:00', home: 'AKW', away: 'BYL', homeScore: null, awayScore: null },
  { id: 16, round: 'MATCHDAY 16', date: 'Sat, 16 Jan', time: 'TBD', home: 'BLF', away: 'AKW', homeScore: null, awayScore: null },
];

export const SCHEDULE_26_27_CUP = [
  { id: 101, round: 'ROUND OF 32', date: 'Wed, 14 Oct', time: '15:00', home: 'AKW', away: 'OSU', homeScore: 2, awayScore: 0 },
  { id: 102, round: 'ROUND OF 16', date: 'Wed, 04 Nov', time: '15:00', home: 'SPL', away: 'AKW', homeScore: 1, awayScore: 2 },
];

// Full 12-team NNL Conference B 26/27 Standings (with W/D/L trend graph data)
export const STANDINGS_26_27 = [
  {
    code: 'AKW', p: 12, w: 9, d: 2, l: 1, gf: 23, ga: 7, pts: 29,
    home: { p: 6, w: 6, d: 0, l: 0, gf: 16, ga: 3, pts: 18 },
    away: { p: 6, w: 3, d: 2, l: 1, gf: 7, ga: 4, pts: 11 },
    trend: ['W','W','W','D','W','W','W','L','W','D','W','W'],
    trendDir: 'up',
  },
  {
    code: 'BLF', p: 12, w: 8, d: 2, l: 2, gf: 20, ga: 9, pts: 26,
    home: { p: 6, w: 5, d: 1, l: 0, gf: 13, ga: 4, pts: 16 },
    away: { p: 6, w: 3, d: 1, l: 2, gf: 7, ga: 5, pts: 10 },
    trend: ['W','D','W','W','L','W','W','W','D','W','L','W'],
    trendDir: 'up',
  },
  {
    code: 'SPL', p: 12, w: 7, d: 3, l: 2, gf: 18, ga: 10, pts: 24,
    home: { p: 6, w: 5, d: 1, l: 0, gf: 11, ga: 3, pts: 16 },
    away: { p: 6, w: 2, d: 2, l: 2, gf: 7, ga: 7, pts: 8 },
    trend: ['W','W','L','D','W','D','W','W','L','D','W','W'],
    trendDir: 'same',
  },
  {
    code: 'BYL', p: 12, w: 6, d: 4, l: 2, gf: 16, ga: 11, pts: 22,
    home: { p: 6, w: 4, d: 2, l: 0, gf: 10, ga: 4, pts: 14 },
    away: { p: 6, w: 2, d: 2, l: 2, gf: 6, ga: 7, pts: 8 },
    trend: ['D','W','W','D','W','L','D','W','W','D','L','W'],
    trendDir: 'down',
  },
  {
    code: 'ABK', p: 12, w: 6, d: 2, l: 4, gf: 15, ga: 13, pts: 20,
    home: { p: 6, w: 5, d: 0, l: 1, gf: 11, ga: 5, pts: 15 },
    away: { p: 6, w: 1, d: 2, l: 3, gf: 4, ga: 8, pts: 5 },
    trend: ['L','W','D','L','W','W','L','W','W','D','W','L'],
    trendDir: 'up',
  },
  {
    code: 'SOL', p: 12, w: 5, d: 3, l: 4, gf: 14, ga: 12, pts: 18,
    home: { p: 6, w: 4, d: 1, l: 1, gf: 9, ga: 4, pts: 13 },
    away: { p: 6, w: 1, d: 2, l: 3, gf: 5, ga: 8, pts: 5 },
    trend: ['W','L','D','W','D','L','W','L','W','D','W','L'],
    trendDir: 'same',
  },
  {
    code: 'SMC', p: 12, w: 4, d: 4, l: 4, gf: 13, ga: 14, pts: 16,
    home: { p: 6, w: 3, d: 2, l: 1, gf: 8, ga: 5, pts: 11 },
    away: { p: 6, w: 1, d: 2, l: 3, gf: 5, ga: 9, pts: 5 },
    trend: ['D','L','W','D','L','W','L','D','W','L','D','W'],
    trendDir: 'down',
  },
  {
    code: 'EKT', p: 12, w: 4, d: 3, l: 5, gf: 12, ga: 15, pts: 15,
    home: { p: 6, w: 3, d: 2, l: 1, gf: 8, ga: 5, pts: 11 },
    away: { p: 6, w: 1, d: 1, l: 4, gf: 4, ga: 10, pts: 4 },
    trend: ['L','L','W','D','L','W','D','L','W','D','L','W'],
    trendDir: 'up',
  },
  {
    code: 'OSU', p: 12, w: 3, d: 4, l: 5, gf: 10, ga: 14, pts: 13,
    home: { p: 6, w: 2, d: 3, l: 1, gf: 6, ga: 5, pts: 9 },
    away: { p: 6, w: 1, d: 1, l: 4, gf: 4, ga: 9, pts: 4 },
    trend: ['D','L','L','W','D','L','W','D','L','D','L','W'],
    trendDir: 'same',
  },
  {
    code: 'R2W', p: 12, w: 3, d: 2, l: 7, gf: 11, ga: 18, pts: 11,
    home: { p: 6, w: 2, d: 2, l: 2, gf: 7, ga: 7, pts: 8 },
    away: { p: 6, w: 1, d: 0, l: 5, gf: 4, ga: 11, pts: 3 },
    trend: ['L','W','L','L','D','L','W','L','L','W','D','L'],
    trendDir: 'down',
  },
  {
    code: 'CRV', p: 12, w: 2, d: 3, l: 7, gf: 9, ga: 20, pts: 9,
    home: { p: 6, w: 2, d: 2, l: 2, gf: 6, ga: 7, pts: 8 },
    away: { p: 6, w: 0, d: 1, l: 5, gf: 3, ga: 13, pts: 1 },
    trend: ['L','D','L','L','W','L','D','L','L','W','D','L'],
    trendDir: 'down',
  },
  {
    code: 'DKR', p: 12, w: 1, d: 2, l: 9, gf: 7, ga: 23, pts: 5,
    home: { p: 6, w: 1, d: 2, l: 3, gf: 5, ga: 9, pts: 5 },
    away: { p: 6, w: 0, d: 0, l: 6, gf: 2, ga: 14, pts: 0 },
    trend: ['L','L','D','L','L','L','W','L','D','L','L','L'],
    trendDir: 'same',
  },
];

export const SEASON_25_26_FIXTURES = [
  { id: 201, round: 'MATCHDAY 1', date: 'Sat, 23 Aug', time: '16:00', home: 'AKW', away: 'SPL', homeScore: 2, awayScore: 1 },
  { id: 202, round: 'MATCHDAY 2', date: 'Sat, 30 Aug', time: '16:00', home: 'ABK', away: 'AKW', homeScore: 1, awayScore: 1 },
  { id: 203, round: 'MATCHDAY 3', date: 'Sat, 06 Sep', time: '16:00', home: 'AKW', away: 'EKT', homeScore: 3, awayScore: 1 },
  { id: 204, round: 'MATCHDAY 4', date: 'Sat, 13 Sep', time: '16:00', home: 'SOL', away: 'AKW', homeScore: 2, awayScore: 1 },
  { id: 205, round: 'MATCHDAY 5', date: 'Sat, 20 Sep', time: '16:00', home: 'AKW', away: 'OSU', homeScore: 2, awayScore: 0 },
  { id: 206, round: 'MATCHDAY 6', date: 'Sat, 27 Sep', time: '16:00', home: 'CRV', away: 'AKW', homeScore: 0, awayScore: 2 },
  { id: 207, round: 'MATCHDAY 7', date: 'Sat, 04 Oct', time: '16:00', home: 'AKW', away: 'BLF', homeScore: 1, awayScore: 1 },
  { id: 208, round: 'MATCHDAY 8', date: 'Sat, 18 Oct', time: '16:00', home: 'SMC', away: 'AKW', homeScore: 1, awayScore: 2 },
  { id: 209, round: 'MATCHDAY 9', date: 'Sat, 25 Oct', time: '16:00', home: 'AKW', away: 'R2W', homeScore: 3, awayScore: 0 },
  { id: 210, round: 'MATCHDAY 10', date: 'Sat, 01 Nov', time: '16:00', home: 'BYL', away: 'AKW', homeScore: 1, awayScore: 0 },
];
