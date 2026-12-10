/**
 * Predefined campus pickup points for BRAC University.
 * Sellers can only choose from these trusted, safe locations.
 *
 * Coordinates are approximate — update if needed.
 */
export const BRACU_PICKUP_POINTS = [
  {
    id:      'main-gate',
    name:    'Main Gate',
    address: 'BRAC University Main Gate, 66 Mohakhali, Dhaka',
    lat:     23.78063,
    lng:     90.41938,
    icon:    '🚪',
    description: 'The primary entrance to BRACU — well lit, always staffed.'
  },
  {
    id:      'library',
    name:    'Library (Ayesha Abed Library)',
    address: 'BRAC University Library, 66 Mohakhali, Dhaka',
    lat:     23.78021,
    lng:     90.41905,
    icon:    '📚',
    description: 'Ground-floor entrance of the library building.'
  },
  {
    id:      'cafeteria',
    name:    'Cafeteria',
    address: 'BRAC University Cafeteria, 66 Mohakhali, Dhaka',
    lat:     23.78040,
    lng:     90.41960,
    icon:    '🍽️',
    description: 'Main student cafeteria — busy during lunch hours.'
  },
  {
    id:      'ub-lobby',
    name:    'UB Lobby (University Building)',
    address: 'BRAC University Building Lobby, 66 Mohakhali, Dhaka',
    lat:     23.78050,
    lng:     90.41900,
    icon:    '🏛️',
    description: 'Ground-floor lobby of the main university building.'
  },
  {
    id:      'student-lounge',
    name:    'Student Lounge',
    address: 'BRAC University Student Lounge, 66 Mohakhali, Dhaka',
    lat:     23.78005,
    lng:     90.41940,
    icon:    '🛋️',
    description: 'Common student seating area — safe and monitored.'
  },
  {
    id:      'rooftop-garden',
    name:    'Rooftop Garden',
    address: 'BRAC University Rooftop Garden, 66 Mohakhali, Dhaka',
    lat:     23.78070,
    lng:     90.41950,
    icon:    '🌿',
    description: 'Open rooftop area — good for quick handoffs.'
  },
  {
    id:      'back-gate',
    name:    'Back Gate',
    address: 'BRAC University Back Gate, Mohakhali, Dhaka',
    lat:     23.78090,
    lng:     90.41920,
    icon:    '🔙',
    description: 'Secondary campus exit — near the parking area.'
  },
];

/** Centre of BRACU campus — used as the default map centre */
export const BRACU_CENTER = { lat: 23.78050, lng: 90.41930 };
export const BRACU_ZOOM   = 18;
