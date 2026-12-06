/* =====================================================================
   DISPATCH TRIP PLANNER - EDITABLE DATA
   Update this file when prices change. No other file needs touching.

   FUEL PRICE: Energy Regulation Board (ERB), diesel, December 2026.
   TOLL RATES: National Road Fund Agency (NRFA), in force from 1 Jan 2026.
     A = car/van up to 3.5 t        B = light truck 3.5-6.5 t (2 axles)
     C = bus over 30 seats          D = medium rigid truck, 6.5 t+, 2-4 axles
     E = heavy articulated, 4+ axles
     "std" = standard plazas.  "mcs" = Michael Chilufya Sata plaza (higher).

   TOLL PLAZA POSITIONS ARE APPROXIMATE. NRFA does not publish coordinates.
   To make one exact: open Google Maps, right-click the plaza on the road,
   click the coordinates to copy them, and paste them into lat / lon below.
   "r" = how many km from the route line counts as "on the route".
   ===================================================================== */
window.DISPATCH_DATA = {
  fuelPrice: 38.18,
  fuelNote: "ERB diesel price, December 2026",
  tollNote: "NRFA toll rates, effective 1 January 2026",
  rates: {
    std: { A: 20, B: 40, C: 50, D: 200, E: 300 },
    mcs: { A: 20, B: 40, C: 50, D: 400, E: 600 }
  },
  plazas: [
    { name: "Shimabala",             road: "Lusaka - Kafue (T2)",        lat: -15.63, lon: 28.23, rate: "std", r: 12 },
    { name: "Daniel Munkombwe",      road: "Monze - Choma (T1)",         lat: -16.55, lon: 27.25, rate: "std", r: 12 },
    { name: "Kebby Musokotwane",     road: "Zimba - Livingstone (T1)",   lat: -17.56, lon: 26.02, rate: "std", r: 12 },
    { name: "Chongwe",               road: "Lusaka - Chongwe (T4)",      lat: -15.33, lon: 28.65, rate: "std", r: 12 },
    { name: "Katuba",                road: "Lusaka - Kabwe (T2)",        lat: -14.99, lon: 28.34, rate: "std", r: 14 },
    { name: "Manyumbi",              road: "Kabwe - Kapiri Mposhi (T2)", lat: -14.24, lon: 28.57, rate: "std", r: 12 },
    { name: "Kafulafuta",            road: "Kapiri Mposhi - Ndola (T3)", lat: -13.25, lon: 28.62, rate: "std", r: 15 },
    { name: "Michael Chilufya Sata", road: "Ndola - Kitwe (T3)",         lat: -12.89, lon: 28.42, rate: "mcs", r: 12 },
    { name: "Wilson Mofya Chakulya", road: "Kitwe - Chingola (T3)",      lat: -12.67, lon: 28.03, rate: "std", r: 12 },
    { name: "Konkola",               road: "Chingola - Kasumbalesa",     lat: -12.40, lon: 27.83, rate: "std", r: 10 },
    { name: "George Kunda",          road: "Kapiri Mposhi - Mkushi (T2)",lat: -13.78, lon: 29.05, rate: "std", r: 15 },
    { name: "Chilonga",              road: "Serenje - Mpika (T2)",       lat: -12.05, lon: 31.20, rate: "std", r: 15 },
    { name: "Chinsali - Isoka gate", road: "Chinsali - Isoka (T2)",      lat: -10.35, lon: 32.35, rate: "std", r: 18 },
    { name: "Isoka - Nakonde gate",  road: "Isoka - Nakonde (T2)",       lat:  -9.75, lon: 32.70, rate: "std", r: 18 }
  ]
};
