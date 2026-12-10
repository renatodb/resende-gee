// PROJETO 1 - RESENDE / RJ - Classificação 2024
// Autor: Renato Dantas
// Fonte: Sentinel-2 / MapBiomas

var resende = ee.FeatureCollection('IBGE/2022/municipios')
  .filter(ee.Filter.eq('NM_MUN', 'Resende'))
  .filter(ee.Filter.eq('SIGLA_UF', 'RJ'));

Map.centerObject(resende, 11);
Map.addLayer(resende, {}, 'Resende');

// Imagem Sentinel-2 2024
var s2 = ee.ImageCollection('COPERNICUS/S2_SR_HARMONIZED')
  .filterBounds(resende)
  .filterDate('2024-01-01', '2024-12-31')
  .filter(ee.Filter.lt('CLOUDY_PIXEL_PERCENTAGE', 10))
  .median()
  .clip(resende);

// Treinamento com MapBiomas 2024
var mapbiomas = ee.Image('projects/mapbiomas-public/assets/brazil/lulc/collection10/mapbiomas_collection10_integration_v1')
  .select('classification_2024')
  .clip(resende);

// Reclassificar: 3 = Floresta, 14 = Antropizado, 33 = Água
var training = mapbiomas.remap([3, 14, 33], [0, 1, 2]);

var bands = ['B2', 'B3', 'B4', 'B8', 'B11', 'B12'];
var trainingData = s2.select(bands).addBands(training.rename('classe'))
  .sample({region: resende, scale: 30, numPixels: 5000, seed: 42});

var classifier = ee.Classifier.smileRandomForest(50).train({
  features: trainingData,
  classProperty: 'classe',
  inputProperties: bands
});

var classified = s2.select(bands).classify(classifier).rename('classificacao');

Map.addLayer(classified,
  {min: 0, max: 2, palette: ['006400', 'FFD700', '0000FF']},
  'Resende Classificação 2024');

// Exportar GeoTIFF
Export.image.toDrive({
  image: classified,
  description: 'Resende_Classificacao_2024',
  folder: 'GEE_Resende',
  fileNamePrefix: 'Resende_Classificacao_2024',
  region: resende.geometry(),
  scale: 30,
  crs: 'EPSG:4326',
  maxPixels: 1e9
});

// Áreas em km2
var area = ee.Image.pixelArea().divide(1e6).addBands(classified);
var stats = area.reduceRegion({
  reducer: ee.Reducer.sum().group(1, 'classe'),
  geometry: resende.geometry(),
  scale: 30,
  maxPixels: 1e9
});
print('Áreas (km2):', stats);
