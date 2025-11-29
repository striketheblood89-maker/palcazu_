var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var lyr_geo_raster_1 = new ol.layer.Image({
        opacity: 1,
        
    title: 'geo_raster<br />\
    <img src="styles/legend/geo_raster_1_0.png" /> <= 894<br />\
    <img src="styles/legend/geo_raster_1_1.png" /> 894 - 1557<br />\
    <img src="styles/legend/geo_raster_1_2.png" /> 1557 - 2221<br />\
    <img src="styles/legend/geo_raster_1_3.png" /> 2221 - 2884<br />\
    <img src="styles/legend/geo_raster_1_4.png" /> > 2884<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/geo_raster_1.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [-8405904.110936, -1185067.831313, -8348208.778930, -1104004.433066]
        })
    });
var lyr_aspecto_2 = new ol.layer.Image({
        opacity: 1,
        
    title: 'aspecto<br />\
    <img src="styles/legend/aspecto_2_0.png" /> norte<br />\
    <img src="styles/legend/aspecto_2_1.png" /> este<br />\
    <img src="styles/legend/aspecto_2_2.png" /> oeste<br />\
    <img src="styles/legend/aspecto_2_3.png" /> sur<br />\
    <img src="styles/legend/aspecto_2_4.png" /> norte<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/aspecto_2.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [-8405904.110936, -1185067.831313, -8348208.778930, -1104004.433066]
        })
    });
var lyr_pendiente_3 = new ol.layer.Image({
        opacity: 1,
        
    title: 'pendiente<br />\
    <img src="styles/legend/pendiente_3_0.png" /> <= 10.0000<br />\
    <img src="styles/legend/pendiente_3_1.png" /> 10.0000 - 25.0000<br />\
    <img src="styles/legend/pendiente_3_2.png" /> 25.0000 - 35.0000<br />\
    <img src="styles/legend/pendiente_3_3.png" /> 35.0000 - 45.0000<br />\
    <img src="styles/legend/pendiente_3_4.png" /> 45.0000 - 50.0000<br />\
    <img src="styles/legend/pendiente_3_5.png" /> 50.0000 - 55.0000<br />\
    <img src="styles/legend/pendiente_3_6.png" /> > 55.0000<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/pendiente_3.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [-8405904.110936, -1185067.831313, -8348208.778930, -1104004.433066]
        })
    });
var format_NuevoGeoPackagecurvas_de_nivel_4 = new ol.format.GeoJSON();
var features_NuevoGeoPackagecurvas_de_nivel_4 = format_NuevoGeoPackagecurvas_de_nivel_4.readFeatures(json_NuevoGeoPackagecurvas_de_nivel_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_NuevoGeoPackagecurvas_de_nivel_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_NuevoGeoPackagecurvas_de_nivel_4.addFeatures(features_NuevoGeoPackagecurvas_de_nivel_4);
var lyr_NuevoGeoPackagecurvas_de_nivel_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_NuevoGeoPackagecurvas_de_nivel_4, 
                style: style_NuevoGeoPackagecurvas_de_nivel_4,
                popuplayertitle: 'Nuevo GeoPackage — curvas_de_nivel',
                interactive: true,
    title: 'Nuevo GeoPackage — curvas_de_nivel<br />\
    <img src="styles/legend/NuevoGeoPackagecurvas_de_nivel_4_0.png" /> -670 - 310<br />\
    <img src="styles/legend/NuevoGeoPackagecurvas_de_nivel_4_1.png" /> 310 - 360<br />\
    <img src="styles/legend/NuevoGeoPackagecurvas_de_nivel_4_2.png" /> 360 - 720<br />\
    <img src="styles/legend/NuevoGeoPackagecurvas_de_nivel_4_3.png" /> 720 - 1360<br />\
    <img src="styles/legend/NuevoGeoPackagecurvas_de_nivel_4_4.png" /> 1360 - 3580<br />' });

lyr_OSMStandard_0.setVisible(true);lyr_geo_raster_1.setVisible(true);lyr_aspecto_2.setVisible(true);lyr_pendiente_3.setVisible(true);lyr_NuevoGeoPackagecurvas_de_nivel_4.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_geo_raster_1,lyr_aspecto_2,lyr_pendiente_3,lyr_NuevoGeoPackagecurvas_de_nivel_4];
lyr_NuevoGeoPackagecurvas_de_nivel_4.set('fieldAliases', {'fid': 'fid', 'ID': 'ID', 'ELEV': 'ELEV', });
lyr_NuevoGeoPackagecurvas_de_nivel_4.set('fieldImages', {'fid': '', 'ID': '', 'ELEV': '', });
lyr_NuevoGeoPackagecurvas_de_nivel_4.set('fieldLabels', {'fid': 'no label', 'ID': 'no label', 'ELEV': 'inline label - always visible', });
lyr_NuevoGeoPackagecurvas_de_nivel_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});