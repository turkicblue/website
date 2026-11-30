// "Palace of Bilga Qaghan": an interactive 3D scene and satellite map of Mongolia with ten places.
// The scene is a static page in public/experiences/palace-of-bilga-qaghan/ (it is not indexed: this
// page is). The place texts are in messages/*.json under Palace.places.<id>; the data that doesn't
// change with the language is here. Coordinates are from Wikipedia and Wikidata; the pin for
// Khongoryn Els is on the dune belt visible in the imagery.

export const PALACE_PATH = "/research/palace-of-bilga-qaghan";
/** Where the scene's files are served from, below the site's base path. */
export const PALACE_SCENE = "/experiences/palace-of-bilga-qaghan/";

export type PalacePlace = {
  id: "altai" | "olgii" | "khovsgol" | "bugut" | "khoshoo" | "ordu" | "noin" | "tonyukuk" | "burkhan" | "gobi";
  lat: number;
  lon: number;
  photo: { file: string; width: number; height: number; position: string; author: string; licence: string; licenceUrl: string; source: string };
};

const BY_SA_3 = "https://creativecommons.org/licenses/by-sa/3.0/";
const BY_SA_4 = "https://creativecommons.org/licenses/by-sa/4.0/";
const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`;

/** West to east through the north and centre, then the Gobi in the south: the order of the scene's list. */
export const PALACE_PLACES: PalacePlace[] = [
  { id: "altai", lat: 49.08, lon: 88.0, photo: { file: "ph_altai.jpg", width: 960, height: 663, position: "50% 50%", author: "Altaihunters", licence: "CC BY-SA 3.0", licenceUrl: BY_SA_3, source: commons("Tavan_Bogd_Mountain.jpg") } },
  { id: "olgii", lat: 48.9656, lon: 89.9632, photo: { file: "ph_olgii.jpg", width: 960, height: 433, position: "72% 40%", author: "Altaihunters", licence: "CC BY-SA 3.0", licenceUrl: BY_SA_3, source: commons("Young_eagle_hunter.JPG") } },
  { id: "khovsgol", lat: 51.1, lon: 100.5, photo: { file: "ph_khovsgol.jpg", width: 960, height: 638, position: "50% 55%", author: "lamoix", licence: "CC BY 2.0", licenceUrl: "https://creativecommons.org/licenses/by/2.0/", source: commons("Clouds_over_Hovsgol_II_(3790949838).jpg") } },
  { id: "bugut", lat: 47.8204, lon: 101.2822, photo: { file: "ph_bugut.jpg", width: 750, height: 1000, position: "50% 36%", author: "Kerem Yücel", licence: "CC BY-SA 4.0", licenceUrl: BY_SA_4, source: commons("Bugut2.jpg") } },
  { id: "khoshoo", lat: 47.5606, lon: 102.8411, photo: { file: "ph_khoshoo.jpg", width: 750, height: 1000, position: "50% 38%", author: "Betta27", licence: "public domain", licenceUrl: "https://creativecommons.org/publicdomain/mark/1.0/", source: commons("Kultegin_monument_Mongolia.JPG") } },
  { id: "ordu", lat: 47.4311, lon: 102.6594, photo: { file: "ph_ordu.jpg", width: 960, height: 622, position: "50% 55%", author: "James A. Glazier", licence: "CC BY-SA 3.0", licenceUrl: BY_SA_3, source: commons("Ordu-baliq.jpg") } },
  { id: "noin", lat: 48.3862, lon: 106.755, photo: { file: "ph_noin.jpg", width: 960, height: 478, position: "42% 50%", author: "unknown photographer", licence: "public domain", licenceUrl: "https://creativecommons.org/publicdomain/mark/1.0/", source: commons("Noin-Ula_carpet.jpg") } },
  { id: "tonyukuk", lat: 47.6945, lon: 107.4759, photo: { file: "ph_tonyukuk.jpg", width: 960, height: 640, position: "42% 50%", author: "Vezirtonyukuk", licence: "CC BY-SA 4.0", licenceUrl: BY_SA_4, source: commons("Bilge_Tonyukuk_-_Orkhon_Inscriptions.jpeg") } },
  { id: "burkhan", lat: 48.762, lon: 109.0103, photo: { file: "ph_burkhan.jpg", width: 960, height: 638, position: "50% 50%", author: "Ganzorig Gavaa", licence: "CC BY-SA 2.0", licenceUrl: "https://creativecommons.org/licenses/by-sa/2.0/", source: commons("Burkhan_Khaldun_mount3.jpg") } },
  { id: "gobi", lat: 43.717, lon: 102.449, photo: { file: "ph_gobi.jpg", width: 960, height: 609, position: "50% 62%", author: "Bernard Gagnon", licence: "CC0", licenceUrl: "https://creativecommons.org/publicdomain/zero/1.0/", source: commons("Khongoryn_Els_04.jpg") } },
];

export const PALACE_SOURCES = [
  { name: "NASA Global Imagery Browse Services (GIBS)", url: "https://www.earthdata.nasa.gov/engage/open-data-services-software/earthdata-developer-portal/gibs-api" },
  { name: "Harmonized Landsat Sentinel-2 (HLS), NASA LP DAAC", url: "https://www.earthdata.nasa.gov/data/projects/hls" },
  { name: "Wikimedia Commons", url: "https://commons.wikimedia.org/" },
  { name: "Natural Earth (country outline)", url: "https://www.naturalearthdata.com/" },
];
