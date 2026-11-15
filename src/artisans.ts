import artisanData from './data/artisans.json' with { type: 'json' };

export const campaigns = ['Prophecies', 'Factions', 'Nightfall', 'Eye of the North'] as const;
export type Campaign = typeof campaigns[number];
export interface Artisan {
  id: string;
  name: string;
  campaign: Campaign;
  location: string;
  wikiUrl: string;
  mapUrl: string;
  mapPath: string;
  materials: string[];
}

export const artisans = artisanData.artisans as Artisan[];
export const artisanSource = artisanData.source;

// Lower values are more convenient. Unranked artisans follow in name order.
export const convenienceRanks: Record<string, number> = {
  'xue-yi': 1,
  shinichiro: 2,
  kainu: 3,
  'artisan-daved': 4,
  'artisan-kristan': 5,
  'shalgrim-stonehart': 6,
  jakatu: 7,
  'dae-chung': 8,
  lormeh: 9,
  larmor: 10,
  enbe: 11,
  'etham-the-artisan': 12,
  'takara-taji': 13,
  'crafter-magnor': 14,
  matunbo: 15,
  pakasah: 16,
  itenda: 17,
  yunndae: 18,
  tsungfa: 19,
  'crafter-torgil': 20,
  'sennat-sen': 21,
  jormar: 22,
  lilita: 23,
  nerwar: 24,
  'artisan-orpah': 25,
  'shanda-ginkit': 26,
  'artisan-rudger': 27,
  'hadasha-the-artisan': 28,
  'artisan-sivan': 29,
  'nido-shabra': 30,
  khendi: 31,
  'crafter-hagrem': 32,
};

export function artisansFor(material: string, ranks = convenienceRanks): Artisan[] {
  return artisans.filter(artisan => artisan.materials.includes(material)).sort((a, b) =>
    (ranks[a.id] ?? Infinity) - (ranks[b.id] ?? Infinity)
    || a.name.localeCompare(b.name) || a.id.localeCompare(b.id));
}
