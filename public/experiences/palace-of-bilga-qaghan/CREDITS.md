# Credits for the Palace of Bilga Qaghan scene

This folder is static: `index.html`, the pictures in `img/`, a copy of three.js r128 (MIT) in `vendor/` and the fonts in `fonts/`. The sound is synthesised in the browser with the Web Audio API, so there are no audio files.

## Satellite imagery (open data)

All maps come from **NASA GIBS** (Global Imagery Browse Services, part of NASA EOSDIS), an open service whose imagery is free to use with an acknowledgement. Google Maps imagery is *not* used: it is not open data, its terms forbid copying it, and a page like this one is not allowed to load it.

> We acknowledge the use of imagery provided by services from NASA's Global Imagery Browse Services (GIBS), part of NASA's Earth Observing System Data and Information System (EOSDIS).

| File | Source |
| --- | --- |
| `img/overview.jpg` | GIBS layer `BlueMarble_ShadedRelief` (NASA Earth Observatory, Blue Marble), Web Mercator tile level 8, cut to 87.2–120.4° E, 41.1–52.6° N |
| `img/p_<place>.jpg` | GIBS layer `HLS_S30_Nadir_BRDF_Adjusted_Reflectance` (Harmonized Landsat Sentinel-2, 30 m), tile level 12 (level 11 for Lake Khövsgöl). Each picture is the per-pixel median of six scenes from June to September 2024–25, which removes clouds, cloud shadows and smoke. |

HLS contains modified Copernicus Sentinel data (2024–25), processed by NASA / USGS. The country outline is Natural Earth data via the `world-atlas` package (public domain).

Scenes used for each patch (date of acquisition):

| Place | Scenes |
| --- | --- |
| Altai Tavan Bogd | 2024-08-20, 2024-08-15, 2025-07-16, 2025-07-21, 2025-07-26, 2025-08-02 |
| Ölgii | 2024-08-27, 2024-09-01, 2025-07-28, 2025-08-02, 2025-08-05, 2025-08-12 |
| Lake Khövsgöl | 2024-07-14, 2024-08-18, 2025-06-19, 2025-08-08, 2025-08-13, 2025-09-17 |
| Bugut | 2024-07-16, 2024-09-09, 2024-09-24, 2025-07-28, 2025-08-05, 2025-09-09 |
| Khöshöö Tsaidam and Ordu-Baliq | 2024-06-23, 2024-09-06, 2024-09-11, 2024-09-16, 2025-07-15, 2025-07-28 |
| Noin-Ula | 2024-08-04, 2024-08-24, 2025-06-15, 2025-06-20, 2025-07-02, 2025-07-05 |
| Tonyukuk | 2024-08-26, 2025-06-07, 2025-06-29, 2025-07-17, 2025-09-20, 2025-09-25 |
| Burkhan Khaldun | 2024-09-25, 2025-06-07, 2025-06-09, 2025-07-02, 2025-09-20, 2025-09-25 |
| Khongoryn Els | 2024-06-23, 2024-09-06, 2025-07-15, 2025-08-24, 2025-09-06, 2025-09-13 |

## Photographs (Wikimedia Commons)

| File | Work | Author | Licence |
| --- | --- | --- | --- |
| `img/ph_altai.jpg` | [Tavan Bogd Mountain.jpg](https://commons.wikimedia.org/wiki/File:Tavan_Bogd_Mountain.jpg) | Altaihunters | CC BY-SA 3.0 |
| `img/ph_olgii.jpg` | [Young eagle hunter.JPG](https://commons.wikimedia.org/wiki/File:Young_eagle_hunter.JPG) | Altaihunters | CC BY-SA 3.0 |
| `img/ph_khovsgol.jpg` | [Clouds over Hovsgol II (3790949838).jpg](https://commons.wikimedia.org/wiki/File:Clouds_over_Hovsgol_II_(3790949838).jpg) | lamoix | CC BY 2.0 |
| `img/ph_bugut.jpg` | [Bugut2.jpg](https://commons.wikimedia.org/wiki/File:Bugut2.jpg) | Kerem Yücel | CC BY-SA 4.0 |
| `img/ph_khoshoo.jpg` | [Kultegin monument Mongolia.JPG](https://commons.wikimedia.org/wiki/File:Kultegin_monument_Mongolia.JPG) | Betta27 | public domain |
| `img/ph_ordu.jpg` | [Ordu-baliq.jpg](https://commons.wikimedia.org/wiki/File:Ordu-baliq.jpg) | James A. Glazier | CC BY-SA 3.0 |
| `img/ph_noin.jpg` | [Noin-Ula carpet.jpg](https://commons.wikimedia.org/wiki/File:Noin-Ula_carpet.jpg) | unidentified photographer | public domain |
| `img/ph_tonyukuk.jpg` | [Bilge Tonyukuk - Orkhon Inscriptions.jpeg](https://commons.wikimedia.org/wiki/File:Bilge_Tonyukuk_-_Orkhon_Inscriptions.jpeg) | Vezirtonyukuk | CC BY-SA 4.0 |
| `img/ph_burkhan.jpg` | [Burkhan Khaldun mount3.jpg](https://commons.wikimedia.org/wiki/File:Burkhan_Khaldun_mount3.jpg) | Ganzorig Gavaa | CC BY-SA 2.0 |
| `img/ph_gobi.jpg` | [Khongoryn Els 04.jpg](https://commons.wikimedia.org/wiki/File:Khongoryn_Els_04.jpg) | Bernard Gagnon | CC0 |

The photographs were scaled down to at most 1000 px; nothing else was changed. The author and licence of each one are also printed under it on the page.

## Facts

The paragraphs about the ten places follow Wikipedia and standard references; coordinates come from Wikipedia / Wikidata (the pin for Khongoryn Els sits on the dune belt visible in the imagery, and the Altai pin on the Tavan Bogd glaciers).

## Fonts and libraries

Jost and Noto Sans Old Turkic (SIL Open Font License, texts in `fonts/`), three.js r128 (MIT, `vendor/three.min.js`).
