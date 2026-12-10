# Land Use and Land Cover Mapping - Resende/RJ, Brazil (2024)

Supervised classification of Resende municipality (Rio de Janeiro, Brazil) using Sentinel-2 imagery in Google Earth Engine.

## Results

| Class | Area (km²) | % |
| --- | --- | --- |
| Forest / Mata Atlântica | 483.68 | 43.4% |
| Anthropized / Urban + Pasture | 607.77 | 54.6% |
| Water | 22.43 | 2.0% |
| **Total** | **1,113.89** | **100%** |

## Method

- **Platform:** Google Earth Engine (GEE)
- **Imagery:** Sentinel-2 SR Harmonized, median composite 2024, cloud cover < 10%
- **Classifier:** Random Forest (50 trees)
- **Bands used:** B2, B3, B4, B8, B11, B12 + NDVI + NDWI
- **Water correction:** NDWI > 0.15 forced as Water class. This was necessary because the Paraíba River is narrow (30-40m) and mountain shadows were being misclassified as water in the first version.
- **Boundary:** FAO GAUL 2015 Level 2 - Resende, Rio de Janeiro, Brazil

## Projection

- **CRS:** SIRGAS 2000 / UTM Zone 23S
- **EPSG:** 31983
- **Resolution:** 30m

## Files

- `Resende_Classificacao_2024.tif` - Classified raster (0 = Forest, 1 = Anthropized, 2 = Water)
- `resende_01_mapa.js` - Google Earth Engine script

## How to Reproduce

1. Open [code.earthengine.google.com](https://code.earthengine.google.com)
2. Paste `resende_01_mapa.js`
3. Click Run
4. Check Tasks tab to export to Google Drive

## Author

Renato Dantas Borges - 
Geography | Geoprocessing | Remote Sensing | GIS
