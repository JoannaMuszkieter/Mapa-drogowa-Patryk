var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' &nbsp &middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'http://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_Mapadrogowa2025_1 = new ol.format.GeoJSON();
var features_Mapadrogowa2025_1 = format_Mapadrogowa2025_1.readFeatures(json_Mapadrogowa2025_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Mapadrogowa2025_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Mapadrogowa2025_1.addFeatures(features_Mapadrogowa2025_1);
var lyr_Mapadrogowa2025_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Mapadrogowa2025_1, 
                style: style_Mapadrogowa2025_1,
                popuplayertitle: 'Mapa drogowa 2025',
                interactive: true,
                title: '<img src="styles/legend/Mapadrogowa2025_1.png" /> Mapa drogowa 2025'
            });
var format_Mapadrogowa2025_2 = new ol.format.GeoJSON();
var features_Mapadrogowa2025_2 = format_Mapadrogowa2025_2.readFeatures(json_Mapadrogowa2025_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Mapadrogowa2025_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Mapadrogowa2025_2.addFeatures(features_Mapadrogowa2025_2);
var lyr_Mapadrogowa2025_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Mapadrogowa2025_2, 
                style: style_Mapadrogowa2025_2,
                popuplayertitle: 'Mapa drogowa 2025',
                interactive: true,
                title: '<img src="styles/legend/Mapadrogowa2025_2.png" /> Mapa drogowa 2025'
            });
var format_Aktywnelokalizacjewwektorze_3 = new ol.format.GeoJSON();
var features_Aktywnelokalizacjewwektorze_3 = format_Aktywnelokalizacjewwektorze_3.readFeatures(json_Aktywnelokalizacjewwektorze_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Aktywnelokalizacjewwektorze_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Aktywnelokalizacjewwektorze_3.addFeatures(features_Aktywnelokalizacjewwektorze_3);
var lyr_Aktywnelokalizacjewwektorze_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Aktywnelokalizacjewwektorze_3, 
                style: style_Aktywnelokalizacjewwektorze_3,
                popuplayertitle: 'Aktywne lokalizacje w wektorze',
                interactive: true,
                title: '<img src="styles/legend/Aktywnelokalizacjewwektorze_3.png" /> Aktywne lokalizacje w wektorze'
            });
var format_SklepyBricomarchebricomarche_4 = new ol.format.GeoJSON();
var features_SklepyBricomarchebricomarche_4 = format_SklepyBricomarchebricomarche_4.readFeatures(json_SklepyBricomarchebricomarche_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SklepyBricomarchebricomarche_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SklepyBricomarchebricomarche_4.addFeatures(features_SklepyBricomarchebricomarche_4);
var lyr_SklepyBricomarchebricomarche_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SklepyBricomarchebricomarche_4, 
                style: style_SklepyBricomarchebricomarche_4,
                popuplayertitle: 'Sklepy Bricomarche — bricomarche',
                interactive: true,
                title: '<img src="styles/legend/SklepyBricomarchebricomarche_4.png" /> Sklepy Bricomarche — bricomarche'
            });
var group_MapyPodkadowe = new ol.layer.Group({
                                layers: [lyr_OpenStreetMap_0,lyr_Mapadrogowa2025_1,lyr_Mapadrogowa2025_2,lyr_Aktywnelokalizacjewwektorze_3,lyr_SklepyBricomarchebricomarche_4,],
                                fold: 'open',
                                title: 'Mapy Podkładowe'});

lyr_OpenStreetMap_0.setVisible(true);lyr_Mapadrogowa2025_1.setVisible(true);lyr_Mapadrogowa2025_2.setVisible(true);lyr_Aktywnelokalizacjewwektorze_3.setVisible(true);lyr_SklepyBricomarchebricomarche_4.setVisible(true);
var layersList = [group_MapyPodkadowe];
lyr_Mapadrogowa2025_1.set('fieldAliases', {'fid': 'fid', 'miasta mapa drogowa': 'miasta mapa drogowa', 'Priorytet': 'Priorytet', 'województwo': 'województwo', 'powiat': 'powiat', 'result_num': 'result_num', 'osm_id': 'osm_id', 'display_name': 'display_name', 'category': 'category', 'type': 'type', 'latlong': 'latlong', });
lyr_Mapadrogowa2025_2.set('fieldAliases', {'fid': 'fid', 'miasta mapa drogowa': 'miasta mapa drogowa', 'Priorytet': 'Priorytet', 'województwo': 'województwo', 'powiat': 'powiat', 'result_num': 'result_num', 'osm_id': 'osm_id', 'display_name': 'display_name', 'category': 'category', 'type': 'type', 'latlong': 'latlong', });
lyr_Aktywnelokalizacjewwektorze_3.set('fieldAliases', {'fid': 'fid', 'Lokalizacja': 'Lokalizacja', 'result_num': 'result_num', 'osm_id': 'osm_id', 'display_name': 'display_name', 'category': 'category', 'type': 'type', 'latlong': 'latlong', });
lyr_SklepyBricomarchebricomarche_4.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'id_pdv': 'Numer PDV', 'adr_city': 'Miasto', 'com_name': 'Nazwa spółki', 'adr_street': 'Ulica', 'adr_postcode': 'Kod pocztowy', 'adr_woj': 'Województwo', 'com_adh': 'Adheron spółki', 'com_reg': 'Region', 'com_warehouse': 'Skład budowlany', 'com_nip': 'NIP', 'sale_area': 'Powierzchnia sprzedaży (Archiwalna)', 'idPRNG': 'idPRNG', 'n_id_ter': 'n_id_ter', 'adm_gmi': 'Gmina', 'adm_pow': 'Powiat', 'adm_woj': 'Województwo (2)', 'loc_seg': 'Segment demograficzny', 'loc_format': 'Format sklepu', 'loc_type': 'Typ lokalizacji', 'ogrzewana': 'Powierzchnia ogrzewana', 'area_a': 'area_a', 'area_sale_room': 'area_sale_room', 'Powierzchnia handlowa zewnętrzna sezonowa (Typ B)': 'Powierzchnia handlowa zewnętrzna sezonowa (Typ B)', 'Ilość kas fiskalnych w sklepie (loc_checkout)': 'Ilość kas fiskalnych w sklepie (loc_checkout)', 'Ogród (Całość z uwzglednieniem Cieniownik oraz namioty)': 'Ogród (Całość z uwzglednieniem Cieniownik oraz namioty)', 'powierzchnia całkowita handlowa (loc_retail_area_all)': 'Powierzchnia zewnętrzna', 'loc_bricomat': 'Bricomat', 'loc_parcel': 'Paczkomat inny', 'loc_im': 'Rynek Muszkieterów', 'loc_comp': 'Szyld komplementarny', 'loc_petrol': 'Stacja paliw', 'loc_carwash': 'Myjnia samochodowa', 'dem_20': 'Mieszkańcy strefy 20 minut', 'iso_20_OBI_count': 'Sklepy OBI w strefie', 'iso_20_OBI_area': 'Powierzchnia sklepów OBI w strefie', 'iso_20_LM_count': 'Sklepy Leroy Merlin w strefie', 'iso_20_LM_area': 'Powierzchnia sklepów Leroy Merlin w strefie', 'iso_20_CASTO_count': 'Sklepy Castoramy w strefie', 'iso_20_CASTO_area': 'Powierzchnia sklepów Castorama w strefie', 'iso_20_BrMAN_count': 'Sklepy Bricoman w strefie', 'iso_20_BrMAN_sum': 'Powierzchnia sklepów BricoMan w strefie', 'iso_20_BrDEPO_count': 'Sklepy BricoDepot w strefie', 'iso_20_BrDEPO_sum': 'Powierzchnia sklepów BricoDepot w strefie', 'bm_shops_20': 'Sklepy BM w strefie', 'bm_area_20': 'Powierzchnia sklepów BM w strefie', 'bm_count_20': 'Liczba sklepów BM w strefie', 'x_wgs84': 'x_wgs84', 'y_wgs84': 'y_wgs84', 'x': 'x', 'y': 'y', });
lyr_Mapadrogowa2025_1.set('fieldImages', {'fid': 'TextEdit', 'miasta mapa drogowa': 'TextEdit', 'Priorytet': 'TextEdit', 'województwo': 'TextEdit', 'powiat': 'TextEdit', 'result_num': 'TextEdit', 'osm_id': 'TextEdit', 'display_name': 'TextEdit', 'category': 'TextEdit', 'type': 'TextEdit', 'latlong': 'TextEdit', });
lyr_Mapadrogowa2025_2.set('fieldImages', {'fid': 'TextEdit', 'miasta mapa drogowa': 'TextEdit', 'Priorytet': 'TextEdit', 'województwo': 'TextEdit', 'powiat': 'TextEdit', 'result_num': 'TextEdit', 'osm_id': 'TextEdit', 'display_name': 'TextEdit', 'category': 'TextEdit', 'type': 'TextEdit', 'latlong': 'TextEdit', });
lyr_Aktywnelokalizacjewwektorze_3.set('fieldImages', {'fid': 'TextEdit', 'Lokalizacja': 'TextEdit', 'result_num': 'TextEdit', 'osm_id': 'TextEdit', 'display_name': 'TextEdit', 'category': 'TextEdit', 'type': 'TextEdit', 'latlong': 'TextEdit', });
lyr_SklepyBricomarchebricomarche_4.set('fieldImages', {'fid': 'TextEdit', 'id': 'Range', 'id_pdv': 'TextEdit', 'adr_city': 'TextEdit', 'com_name': 'TextEdit', 'adr_street': 'TextEdit', 'adr_postcode': 'TextEdit', 'adr_woj': 'TextEdit', 'com_adh': 'TextEdit', 'com_reg': 'TextEdit', 'com_warehouse': 'TextEdit', 'com_nip': 'TextEdit', 'sale_area': 'Range', 'idPRNG': 'Range', 'n_id_ter': 'TextEdit', 'adm_gmi': 'TextEdit', 'adm_pow': 'TextEdit', 'adm_woj': 'TextEdit', 'loc_seg': 'TextEdit', 'loc_format': 'TextEdit', 'loc_type': 'TextEdit', 'ogrzewana': 'Range', 'area_a': 'Range', 'area_sale_room': 'TextEdit', 'Powierzchnia handlowa zewnętrzna sezonowa (Typ B)': 'TextEdit', 'Ilość kas fiskalnych w sklepie (loc_checkout)': 'Range', 'Ogród (Całość z uwzglednieniem Cieniownik oraz namioty)': 'TextEdit', 'powierzchnia całkowita handlowa (loc_retail_area_all)': 'TextEdit', 'loc_bricomat': 'TextEdit', 'loc_parcel': 'TextEdit', 'loc_im': 'TextEdit', 'loc_comp': 'TextEdit', 'loc_petrol': 'TextEdit', 'loc_carwash': 'TextEdit', 'dem_20': 'TextEdit', 'iso_20_OBI_count': 'Range', 'iso_20_OBI_area': 'Range', 'iso_20_LM_count': 'Range', 'iso_20_LM_area': 'Range', 'iso_20_CASTO_count': 'Range', 'iso_20_CASTO_area': 'Range', 'iso_20_BrMAN_count': 'Range', 'iso_20_BrMAN_sum': 'Range', 'iso_20_BrDEPO_count': 'Range', 'iso_20_BrDEPO_sum': 'Range', 'bm_shops_20': 'TextEdit', 'bm_area_20': 'Range', 'bm_count_20': 'Range', 'x_wgs84': 'TextEdit', 'y_wgs84': 'TextEdit', 'x': 'TextEdit', 'y': 'TextEdit', });
lyr_Mapadrogowa2025_1.set('fieldLabels', {'fid': 'hidden field', 'miasta mapa drogowa': 'no label', 'Priorytet': 'no label', 'województwo': 'no label', 'powiat': 'no label', 'result_num': 'hidden field', 'osm_id': 'hidden field', 'display_name': 'no label', 'category': 'hidden field', 'type': 'hidden field', 'latlong': 'no label', });
lyr_Mapadrogowa2025_2.set('fieldLabels', {'fid': 'hidden field', 'miasta mapa drogowa': 'no label', 'Priorytet': 'no label', 'województwo': 'no label', 'powiat': 'no label', 'result_num': 'hidden field', 'osm_id': 'hidden field', 'display_name': 'no label', 'category': 'hidden field', 'type': 'hidden field', 'latlong': 'no label', });
lyr_Aktywnelokalizacjewwektorze_3.set('fieldLabels', {'fid': 'hidden field', 'Lokalizacja': 'no label', 'result_num': 'hidden field', 'osm_id': 'hidden field', 'display_name': 'no label', 'category': 'hidden field', 'type': 'hidden field', 'latlong': 'no label', });
lyr_SklepyBricomarchebricomarche_4.set('fieldLabels', {'fid': 'hidden field', 'id': 'hidden field', 'id_pdv': 'hidden field', 'adr_city': 'no label', 'com_name': 'no label', 'adr_street': 'no label', 'adr_postcode': 'no label', 'adr_woj': 'hidden field', 'com_adh': 'no label', 'com_reg': 'hidden field', 'com_warehouse': 'hidden field', 'com_nip': 'no label', 'sale_area': 'no label', 'idPRNG': 'hidden field', 'n_id_ter': 'hidden field', 'adm_gmi': 'no label', 'adm_pow': 'no label', 'adm_woj': 'no label', 'loc_seg': 'hidden field', 'loc_format': 'no label', 'loc_type': 'hidden field', 'ogrzewana': 'no label', 'area_a': 'no label', 'area_sale_room': 'no label', 'Powierzchnia handlowa zewnętrzna sezonowa (Typ B)': 'no label', 'Ilość kas fiskalnych w sklepie (loc_checkout)': 'no label', 'Ogród (Całość z uwzglednieniem Cieniownik oraz namioty)': 'no label', 'powierzchnia całkowita handlowa (loc_retail_area_all)': 'no label', 'loc_bricomat': 'no label', 'loc_parcel': 'no label', 'loc_im': 'no label', 'loc_comp': 'no label', 'loc_petrol': 'no label', 'loc_carwash': 'no label', 'dem_20': 'no label', 'iso_20_OBI_count': 'no label', 'iso_20_OBI_area': 'no label', 'iso_20_LM_count': 'no label', 'iso_20_LM_area': 'no label', 'iso_20_CASTO_count': 'no label', 'iso_20_CASTO_area': 'no label', 'iso_20_BrMAN_count': 'no label', 'iso_20_BrMAN_sum': 'no label', 'iso_20_BrDEPO_count': 'no label', 'iso_20_BrDEPO_sum': 'no label', 'bm_shops_20': 'no label', 'bm_area_20': 'no label', 'bm_count_20': 'no label', 'x_wgs84': 'no label', 'y_wgs84': 'no label', 'x': 'no label', 'y': 'no label', });
lyr_SklepyBricomarchebricomarche_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});