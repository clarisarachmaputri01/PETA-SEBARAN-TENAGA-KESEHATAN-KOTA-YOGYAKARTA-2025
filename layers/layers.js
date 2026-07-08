var wms_layers = [];


        var lyr_GoogleEarth_0 = new ol.layer.Tile({
            'title': 'Google Earth',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'http://www.google.cn/maps/vt?lyrs=s@189&gl=cn&x={x}&y={y}&z={z}'
            })
        });
var format_PETASEBARANTENAGAKESEHATANKOTAYOGYAKARTA_1 = new ol.format.GeoJSON();
var features_PETASEBARANTENAGAKESEHATANKOTAYOGYAKARTA_1 = format_PETASEBARANTENAGAKESEHATANKOTAYOGYAKARTA_1.readFeatures(json_PETASEBARANTENAGAKESEHATANKOTAYOGYAKARTA_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PETASEBARANTENAGAKESEHATANKOTAYOGYAKARTA_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PETASEBARANTENAGAKESEHATANKOTAYOGYAKARTA_1.addFeatures(features_PETASEBARANTENAGAKESEHATANKOTAYOGYAKARTA_1);
var lyr_PETASEBARANTENAGAKESEHATANKOTAYOGYAKARTA_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PETASEBARANTENAGAKESEHATANKOTAYOGYAKARTA_1, 
                style: style_PETASEBARANTENAGAKESEHATANKOTAYOGYAKARTA_1,
                popuplayertitle: 'PETA SEBARAN TENAGA KESEHATAN KOTA YOGYAKARTA',
                interactive: true,
    title: 'PETA SEBARAN TENAGA KESEHATAN KOTA YOGYAKARTA<br />\
    <img src="styles/legend/PETASEBARANTENAGAKESEHATANKOTAYOGYAKARTA_1_0.png" /> 22 Tenaga  - 26 Tenaga<br />\
    <img src="styles/legend/PETASEBARANTENAGAKESEHATANKOTAYOGYAKARTA_1_1.png" /> 26 Tenaga - 34 Tenaga<br />\
    <img src="styles/legend/PETASEBARANTENAGAKESEHATANKOTAYOGYAKARTA_1_2.png" /> 35 Tenaga  - 44 Tenaga<br />\
    <img src="styles/legend/PETASEBARANTENAGAKESEHATANKOTAYOGYAKARTA_1_3.png" /> 45 Tenaga - 54 Tenaga<br />\
    <img src="styles/legend/PETASEBARANTENAGAKESEHATANKOTAYOGYAKARTA_1_4.png" /> 55 Tenaga - 66 Tenaga<br />' });

lyr_GoogleEarth_0.setVisible(true);lyr_PETASEBARANTENAGAKESEHATANKOTAYOGYAKARTA_1.setVisible(true);
var layersList = [lyr_GoogleEarth_0,lyr_PETASEBARANTENAGAKESEHATANKOTAYOGYAKARTA_1];
lyr_PETASEBARANTENAGAKESEHATANKOTAYOGYAKARTA_1.set('fieldAliases', {'WADMKC': 'WADMKC', 'Perawat': 'Perawat', 'Bidan': 'Bidan', 'Tenaga Kefarmasian': 'Tenaga Kefarmasian', 'Tenaga Kesehatan Masyarakat': 'Tenaga Kesehatan Masyarakat', 'Tenaga Kesehatan Lingkungan': 'Tenaga Kesehatan Lingkungan', 'Tenaga Gizi': 'Tenaga Gizi', 'Tenaga Medis': 'Tenaga Medis', 'Tenaga Kesehatan Psikologi Klinis': 'Tenaga Kesehatan Psikologi Klinis', 'Tenaga Keteknisan Medis': 'Tenaga Keteknisan Medis', 'Tenaga Teknik Biomedika': 'Tenaga Teknik Biomedika', 'Total Tenaga Kesehatan': 'Total Tenaga Kesehatan', });
lyr_PETASEBARANTENAGAKESEHATANKOTAYOGYAKARTA_1.set('fieldImages', {'WADMKC': 'TextEdit', 'Perawat': 'Range', 'Bidan': 'Range', 'Tenaga Kefarmasian': 'Range', 'Tenaga Kesehatan Masyarakat': 'Range', 'Tenaga Kesehatan Lingkungan': 'Range', 'Tenaga Gizi': 'Range', 'Tenaga Medis': 'Range', 'Tenaga Kesehatan Psikologi Klinis': 'Range', 'Tenaga Keteknisan Medis': 'Range', 'Tenaga Teknik Biomedika': 'Range', 'Total Tenaga Kesehatan': 'Range', });
lyr_PETASEBARANTENAGAKESEHATANKOTAYOGYAKARTA_1.set('fieldLabels', {'WADMKC': 'no label', 'Perawat': 'inline label - visible with data', 'Bidan': 'inline label - visible with data', 'Tenaga Kefarmasian': 'inline label - visible with data', 'Tenaga Kesehatan Masyarakat': 'inline label - visible with data', 'Tenaga Kesehatan Lingkungan': 'inline label - visible with data', 'Tenaga Gizi': 'inline label - visible with data', 'Tenaga Medis': 'inline label - visible with data', 'Tenaga Kesehatan Psikologi Klinis': 'inline label - visible with data', 'Tenaga Keteknisan Medis': 'inline label - visible with data', 'Tenaga Teknik Biomedika': 'inline label - visible with data', 'Total Tenaga Kesehatan': 'inline label - visible with data', });
lyr_PETASEBARANTENAGAKESEHATANKOTAYOGYAKARTA_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});