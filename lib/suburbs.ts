// Brisbane suburbs grouped by proximity
// Each suburb lists nearby suburbs within ~5-10km radius

export const NEARBY_SUBURBS: Record<string, string[]> = {
  'Sunnybank': ['Sunnybank', 'Eight Mile Plains', 'Runcorn', 'Macgregor', 'Robertson', 'Kuraby'],
  'Calamvale': ['Calamvale', 'Sunnybank', 'Stretton', 'Parkinson', 'Algester'],
  'Eight Mile Plains': ['Eight Mile Plains', 'Sunnybank', 'Runcorn', 'Macgregor', 'Robertson'],
  'Runcorn': ['Runcorn', 'Eight Mile Plains', 'Sunnybank', 'Kuraby', 'Macgregor'],
  'Macgregor': ['Macgregor', 'Sunnybank', 'Eight Mile Plains', 'Robertson', 'Runcorn'],
  'Robertson': ['Robertson', 'Macgregor', 'Sunnybank', 'Eight Mile Plains'],
  'Kuraby': ['Kuraby', 'Runcorn', 'Sunnybank', 'Stretton'],
  'Stretton': ['Stretton', 'Calamvale', 'Kuraby', 'Sunnybank'],
  'Parkinson': ['Parkinson', 'Calamvale', 'Algester', 'Stretton'],
  'Algester': ['Algester', 'Parkinson', 'Calamvale', 'Sunnybank']
}

export const BRISBANE_SUBURBS = Object.keys(NEARBY_SUBURBS)

// Get all suburbs to search (selected + nearby)
export function getNearbySuburbs(suburb: string): string[] {
  return NEARBY_SUBURBS[suburb] || [suburb]
}

// Check if instructor's suburb is the exact match or nearby
export function getProximity(searchedSuburb: string, instructorSuburb: string): 'exact' | 'nearby' {
  if (searchedSuburb === instructorSuburb) {
    return 'exact'
  }

  const nearbyList = NEARBY_SUBURBS[searchedSuburb] || []
  return nearbyList.includes(instructorSuburb) ? 'nearby' : 'exact'
}
