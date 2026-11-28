/** NJ Transit rail lines: names people use and where each line runs. */

export interface LineInfo {
  name: string;
  short: string;
  nicknames: string[];
  /** Usual end points, as NJ Transit describes the route. */
  runs: string;
  /** Station code whose board shows this line's trains with their stops. */
  hub: string;
  /** Words matchesLine understands for this line. */
  query: string;
}

export const NJT_LINES: LineInfo[] = [
  { name: "Northeast Corridor Line", short: "NEC", nicknames: ["Northeast Corridor"], runs: "New York Penn to Trenton", hub: "NY", query: "nec" },
  { name: "North Jersey Coast Line", short: "NJCL", nicknames: ["Coast Line"], runs: "New York Penn and Hoboken to Long Branch and Bay Head", hub: "NY", query: "njcl" },
  { name: "Morristown Line", short: "M&E", nicknames: ["Morris & Essex"], runs: "New York Penn and Hoboken to Dover and Hackettstown", hub: "NY", query: "morristown" },
  { name: "Gladstone Branch", short: "GLAD", nicknames: ["Gladstone"], runs: "Hoboken and New York Penn to Gladstone, via Summit", hub: "HB", query: "gladstone" },
  { name: "Montclair-Boonton Line", short: "MOBO", nicknames: ["Montclair", "Boonton"], runs: "Hoboken and New York Penn to Montclair State University and Hackettstown", hub: "HB", query: "montclair" },
  { name: "Raritan Valley Line", short: "RVL", nicknames: ["Raritan"], runs: "Newark Penn (some trains New York Penn) to High Bridge", hub: "NP", query: "raritan" },
  { name: "Main Line", short: "MAIN", nicknames: [], runs: "Hoboken to Suffern", hub: "HB", query: "main" },
  { name: "Bergen County Line", short: "BERG", nicknames: ["Bergen"], runs: "Hoboken to Suffern", hub: "HB", query: "bergen" },
  { name: "Port Jervis Line", short: "PJ", nicknames: [], runs: "Hoboken to Port Jervis, via Suffern", hub: "HB", query: "port jervis" },
  { name: "Pascack Valley Line", short: "PVL", nicknames: ["Pascack"], runs: "Hoboken to Spring Valley", hub: "HB", query: "pascack" },
  { name: "Atlantic City Rail Line", short: "ACRL", nicknames: ["Atlantic City Line"], runs: "Philadelphia 30th Street to Atlantic City", hub: "AC", query: "atlantic city" },
  { name: "Princeton Branch", short: "PRIN", nicknames: ["Dinky"], runs: "Princeton Junction to Princeton", hub: "PJ", query: "princeton" },
  { name: "Meadowlands Rail Line", short: "MBPJ", nicknames: ["Meadowlands"], runs: "Secaucus Junction to Meadowlands, on event days", hub: "SE", query: "meadowlands" },
];
