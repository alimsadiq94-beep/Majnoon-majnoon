var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_Untitledmap_1 = new ol.format.GeoJSON();
var features_Untitledmap_1 = format_Untitledmap_1.readFeatures(json_Untitledmap_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Untitledmap_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Untitledmap_1.addFeatures(features_Untitledmap_1);
var lyr_Untitledmap_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Untitledmap_1, 
                style: style_Untitledmap_1,
                popuplayertitle: 'Untitled map',
                interactive: true,
                title: 'Untitled map'
            });
var format_Majnoon2roads_2 = new ol.format.GeoJSON();
var features_Majnoon2roads_2 = format_Majnoon2roads_2.readFeatures(json_Majnoon2roads_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Majnoon2roads_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Majnoon2roads_2.addFeatures(features_Majnoon2roads_2);
var lyr_Majnoon2roads_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Majnoon2roads_2, 
                style: style_Majnoon2roads_2,
                popuplayertitle: 'Majnoon2 — roads',
                interactive: true,
                title: '<img src="styles/legend/Majnoon2roads_2.png" /> Majnoon2 — roads'
            });
var format_Untitledmap_3 = new ol.format.GeoJSON();
var features_Untitledmap_3 = format_Untitledmap_3.readFeatures(json_Untitledmap_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Untitledmap_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Untitledmap_3.addFeatures(features_Untitledmap_3);
var lyr_Untitledmap_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Untitledmap_3, 
                style: style_Untitledmap_3,
                popuplayertitle: 'Untitled map',
                interactive: true,
                title: 'Untitled map'
            });
var format_majnoonpoints_4 = new ol.format.GeoJSON();
var features_majnoonpoints_4 = format_majnoonpoints_4.readFeatures(json_majnoonpoints_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_majnoonpoints_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_majnoonpoints_4.addFeatures(features_majnoonpoints_4);
var lyr_majnoonpoints_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_majnoonpoints_4, 
                style: style_majnoonpoints_4,
                popuplayertitle: 'majnoon — points',
                interactive: true,
                title: '<img src="styles/legend/majnoonpoints_4.png" /> majnoon — points'
            });

lyr_GoogleSatellite_0.setVisible(true);lyr_Untitledmap_1.setVisible(true);lyr_Majnoon2roads_2.setVisible(true);lyr_Untitledmap_3.setVisible(true);lyr_majnoonpoints_4.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_Untitledmap_1,lyr_Majnoon2roads_2,lyr_Untitledmap_3,lyr_majnoonpoints_4];
lyr_Untitledmap_1.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_Majnoon2roads_2.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_Untitledmap_3.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_majnoonpoints_4.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_Untitledmap_1.set('fieldImages', {'id': '', 'Name': '', 'description': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMode': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', });
lyr_Majnoon2roads_2.set('fieldImages', {'fid': '', 'id': '', 'Name': '', 'description': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMode': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', });
lyr_Untitledmap_3.set('fieldImages', {'id': '', 'Name': '', 'description': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMode': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', });
lyr_majnoonpoints_4.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'Name': 'TextEdit', 'description': 'TextEdit', 'timestamp': 'DateTime', 'begin': 'DateTime', 'end': 'DateTime', 'altitudeMode': 'TextEdit', 'tessellate': 'Range', 'extrude': 'Range', 'visibility': 'Range', 'drawOrder': 'Range', 'icon': 'TextEdit', });
lyr_Untitledmap_1.set('fieldLabels', {'id': 'no label', 'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_Majnoon2roads_2.set('fieldLabels', {'fid': 'no label', 'id': 'no label', 'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_Untitledmap_3.set('fieldLabels', {'id': 'no label', 'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_majnoonpoints_4.set('fieldLabels', {'fid': 'no label', 'id': 'no label', 'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_majnoonpoints_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});