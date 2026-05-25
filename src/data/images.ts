const BASE = 'https://images.unsplash.com'

/** Build a consistent Unsplash URL — auto format, crop, warm editorial quality */
export function img(id: string, width: number) {
  return `${BASE}/${id}?auto=format&fit=crop&w=${width}&q=85`
}

/** Shared moody barbershop interior — hero & booking backdrop */
export const hero = img('photo-1572663459735-75425e957ab9', 1920)

/** Style wall — each look, men's grooming editorial */
export const styles = {
  fade: img('photo-1599351431202-1e0f0137899a', 900),
  crop: img('photo-1622286342621-4bd786c2447c', 900),
  beardBlend: img('photo-1517832606299-7ae9b720a186', 900),
  buzzCut: img('photo-1657105052497-f996284ffff8', 900),
  skinFade: img('photo-1493256338651-d82f7acb2b38', 900),
  texturedTop: img('photo-1584864650621-95648f07518e', 900),
  lineUp: img('photo-1635273051839-003bf06a8751', 900),
  taper: img('photo-1760641371942-e3d39565ac67', 900),
  hardPart: img('photo-1733995471061-eb3235d212b1', 900),
} as const

/** Service panels — barber at work / finished look */
export const services = {
  haircut: img('photo-1503951914875-452162b0f3f1', 1200),
  fade: img('photo-1593702275687-f8b402bf1fb5', 1200),
  beardTrim: img('photo-1621605815971-fbc98d665033', 1200),
  lineUp: img('photo-1648221122323-572c13a31663', 1200),
  fullGrooming: img('photo-1672642150228-3fcd5826ec26', 1200),
} as const

/** Fallback if any image fails to load */
export const fallback = img('photo-1599351431202-1e0f0137899a', 1200)
