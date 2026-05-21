var wms_layers = [];


        var lyr_Positronnolabelsretina_0 = new ol.layer.Tile({
            'title': 'Positron [no labels] (retina)',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://cartodb.com/basemaps/">Map tiles by CartoDB, under CC BY 3.0. Data by OpenStreetMap, under ODbL.</a>',
                url: 'https://a.basemaps.cartocdn.com/light_nolabels/{z}/{x}/{y}@2x.png'
            })
        });
var format_Folkeskoler_1 = new ol.format.GeoJSON();
var features_Folkeskoler_1 = format_Folkeskoler_1.readFeatures(json_Folkeskoler_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Folkeskoler_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Folkeskoler_1.addFeatures(features_Folkeskoler_1);
var lyr_Folkeskoler_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Folkeskoler_1, 
                style: style_Folkeskoler_1,
                popuplayertitle: 'Folkeskoler',
                interactive: true,
                title: '<img src="styles/legend/Folkeskoler_1.png" /> Folkeskoler'
            });
var format_Togstationer_2 = new ol.format.GeoJSON();
var features_Togstationer_2 = format_Togstationer_2.readFeatures(json_Togstationer_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Togstationer_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Togstationer_2.addFeatures(features_Togstationer_2);
var lyr_Togstationer_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Togstationer_2, 
                style: style_Togstationer_2,
                popuplayertitle: 'Togstationer',
                interactive: true,
                title: '<img src="styles/legend/Togstationer_2.png" /> Togstationer'
            });

lyr_Positronnolabelsretina_0.setVisible(true);lyr_Folkeskoler_1.setVisible(true);lyr_Togstationer_2.setVisible(true);
var layersList = [lyr_Positronnolabelsretina_0,lyr_Folkeskoler_1,lyr_Togstationer_2];
lyr_Folkeskoler_1.set('fieldAliases', {'Skolenavn': 'Skolenavn', 'Adresse': 'Adresse', 'By': 'By', 'Hjemmeside': 'Hjemmeside', 'result_num': 'result_num', 'osm_id': 'osm_id', 'display_na': 'display_na', 'category': 'category', 'type': 'type', 'latlong': 'latlong', });
lyr_Togstationer_2.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_Folkeskoler_1.set('fieldImages', {'Skolenavn': 'TextEdit', 'Adresse': 'TextEdit', 'By': 'TextEdit', 'Hjemmeside': 'TextEdit', 'result_num': 'Hidden', 'osm_id': 'Hidden', 'display_na': 'Hidden', 'category': 'Hidden', 'type': 'Hidden', 'latlong': 'Hidden', });
lyr_Togstationer_2.set('fieldImages', {'id': 'Hidden', 'Name': 'TextEdit', 'description': 'Hidden', 'timestamp': 'Hidden', 'begin': 'Hidden', 'end': 'Hidden', 'altitudeMode': 'Hidden', 'tessellate': 'Hidden', 'extrude': 'Hidden', 'visibility': 'Hidden', 'drawOrder': 'Hidden', 'icon': 'Hidden', });
lyr_Folkeskoler_1.set('fieldLabels', {'Skolenavn': 'inline label - visible with data', 'Adresse': 'inline label - always visible', 'By': 'inline label - always visible', 'Hjemmeside': 'inline label - always visible', });
lyr_Togstationer_2.set('fieldLabels', {'Name': 'inline label - always visible', });
lyr_Togstationer_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});