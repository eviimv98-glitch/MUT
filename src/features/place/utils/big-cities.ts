import type { CountryID } from '@/features/journey/types/journey';

export interface BigCity {
  name: string;
  lat: number;
  lon: number;
  alts: string[];
}

// Cities of roughly 50,000 people or more: "Name|lat|lon|other spellings".
const RAW: Record<CountryID, string> = {
  de: `Berlin|52.52|13.405
Hamburg|53.551|9.994
Munich|48.137|11.575|München,Muenchen
Cologne|50.938|6.96|Köln,Koeln
Frankfurt|50.11|8.682|Frankfurt am Main
Stuttgart|48.776|9.183
Düsseldorf|51.227|6.774|Dusseldorf
Leipzig|51.34|12.375
Dortmund|51.514|7.468
Essen|51.456|7.012
Bremen|53.079|8.802
Dresden|51.05|13.738
Hanover|52.376|9.732|Hannover
Nuremberg|49.452|11.077|Nürnberg
Duisburg|51.435|6.762
Bochum|51.482|7.216
Wuppertal|51.256|7.151
Bielefeld|52.021|8.532
Bonn|50.737|7.098
Münster|51.96|7.626|Munster
Mannheim|49.487|8.466
Karlsruhe|49.007|8.404
Augsburg|48.371|10.898
Wiesbaden|50.078|8.24
Mönchengladbach|51.18|6.442
Gelsenkirchen|51.518|7.086
Aachen|50.776|6.084
Braunschweig|52.269|10.521
Kiel|54.323|10.123
Chemnitz|50.827|12.921
Halle|51.483|11.97|Halle (Saale)
Magdeburg|52.121|11.628
Freiburg|47.999|7.842|Freiburg im Breisgau
Krefeld|51.334|6.565
Mainz|49.993|8.247
Lübeck|53.866|10.687|Lubeck
Erfurt|50.978|11.029
Oberhausen|51.47|6.851
Rostock|54.092|12.099
Kassel|51.312|9.48
Hagen|51.362|7.463
Potsdam|52.391|13.065
Saarbrücken|49.24|6.997
Hamm|51.68|7.82
Ludwigshafen|49.477|8.445
Oldenburg|53.143|8.214
Mülheim an der Ruhr|51.418|6.884
Osnabrück|52.279|8.047
Leverkusen|51.046|6.984
Heidelberg|49.398|8.672
Darmstadt|49.873|8.651
Solingen|51.165|7.067
Regensburg|49.013|12.101
Herne|51.538|7.225
Paderborn|51.718|8.757
Neuss|51.2|6.69
Ingolstadt|48.766|11.426
Offenbach|50.1|8.766
Würzburg|49.792|9.953
Fürth|49.477|10.989
Ulm|48.401|9.987
Heilbronn|49.142|9.219
Pforzheim|48.892|8.695
Wolfsburg|52.423|10.787
Göttingen|51.541|9.916
Bottrop|51.524|6.929
Reutlingen|48.491|9.204
Koblenz|50.356|7.594
Bremerhaven|53.54|8.581
Recklinghausen|51.614|7.198
Bergisch Gladbach|50.992|7.136
Erlangen|49.59|11.004
Jena|50.928|11.589
Remscheid|51.179|7.193
Trier|49.75|6.637
Salzgitter|52.154|10.333
Moers|51.451|6.627
Siegen|50.875|8.024
Hildesheim|52.152|9.951
Cottbus|51.756|14.333
Gera|50.881|12.082
Schwerin|53.629|11.414
Neubrandenburg|53.557|13.261
Stralsund|54.309|13.081
Greifswald|54.093|13.387
Wismar|53.893|11.465
Flensburg|54.784|9.437
Lüneburg|53.252|10.414
Frankfurt (Oder)|52.347|14.551
Görlitz|51.153|14.987
Zwickau|50.718|12.496
Plauen|50.495|12.137
Dessau-Roßlau|51.833|12.243|Dessau
Brandenburg an der Havel|52.412|12.532
Konstanz|47.663|9.175
Kempten|47.728|10.316
Rosenheim|47.857|12.128
Passau|48.567|13.431
Landshut|48.537|12.152
Bamberg|49.898|10.902
Bayreuth|49.948|11.578
Kaiserslautern|49.444|7.769
Fulda|50.555|9.68
Marburg|50.81|8.771
Gießen|50.584|8.678
Emden|53.367|7.206
Wilhelmshaven|53.53|8.106
Celle|52.625|10.081
Detmold|51.938|8.879
Friedrichshafen|47.654|9.48
Offenburg|48.473|7.944
Tübingen|48.521|9.057`,
  es: `Madrid|40.417|-3.704
Barcelona|41.385|2.173
Valencia|39.47|-0.376|València
Sevilla|37.389|-5.984|Seville
Zaragoza|41.649|-0.889
Málaga|36.721|-4.421|Malaga
Murcia|37.992|-1.131
Palma|39.57|2.65|Palma de Mallorca
Las Palmas de Gran Canaria|28.124|-15.43|Las Palmas
Bilbao|43.263|-2.935
Alicante|38.345|-0.481|Alacant
Córdoba|37.888|-4.779|Cordoba
Valladolid|41.652|-4.724
Vigo|42.24|-8.721
Gijón|43.532|-5.661
L'Hospitalet de Llobregat|41.36|2.1
Vitoria-Gasteiz|42.847|-2.673|Vitoria
A Coruña|43.362|-8.411|La Coruña
Granada|37.177|-3.599
Elche|38.267|-0.698|Elx
Oviedo|43.361|-5.849
Santa Cruz de Tenerife|28.464|-16.251
Badalona|41.45|2.247
Cartagena|37.606|-0.986
Terrassa|41.561|2.008
Jerez de la Frontera|36.686|-6.137
Sabadell|41.548|2.108
Móstoles|40.322|-3.865
Alcalá de Henares|40.482|-3.364
Pamplona|42.812|-1.646|Iruña
Almería|36.834|-2.464
Fuenlabrada|40.284|-3.794
Leganés|40.328|-3.764
San Sebastián|43.318|-1.981|Donostia
Santander|43.462|-3.81
Burgos|42.344|-3.697
Castellón de la Plana|39.986|-0.051|Castelló
Albacete|38.994|-1.858
Getafe|40.305|-3.732
Logroño|42.465|-2.445
Salamanca|40.97|-5.664
Huelva|37.261|-6.945
Marbella|36.51|-4.883
León|42.599|-5.567
Tarragona|41.119|1.245
Cádiz|36.527|-6.288
Lleida|41.617|0.62|Lérida
Jaén|37.779|-3.785
Ourense|42.336|-7.864
Girona|41.979|2.821
Lugo|43.012|-7.556
Cáceres|39.475|-6.372
Santiago de Compostela|42.878|-8.544
Algeciras|36.133|-5.454
Torrevieja|37.978|-0.683
Benidorm|38.541|-0.122
Ponferrada|42.546|-6.59
Ibiza|38.909|1.433|Eivissa
Arrecife|28.963|-13.547
Toledo|39.863|-4.027
Badajoz|38.879|-6.97
Guadalajara|40.633|-3.167
Ciudad Real|38.985|-3.927
Palencia|42.01|-4.533
Zamora|41.503|-5.744
Talavera de la Reina|39.963|-4.83
Ceuta|35.889|-5.321
Melilla|35.292|-2.938`,
  fr: `Paris|48.857|2.352
Marseille|43.297|5.381
Lyon|45.764|4.836
Toulouse|43.605|1.444
Nice|43.71|7.262
Nantes|47.218|-1.554
Montpellier|43.611|3.877
Strasbourg|48.573|7.752
Bordeaux|44.838|-0.579
Lille|50.629|3.057
Rennes|48.117|-1.678
Reims|49.258|4.032
Toulon|43.124|5.928
Saint-Étienne|45.44|4.387
Le Havre|49.494|0.108
Grenoble|45.188|5.724
Dijon|47.322|5.041
Angers|47.478|-0.563
Nîmes|43.837|4.36
Clermont-Ferrand|45.778|3.087
Aix-en-Provence|43.53|5.447
Le Mans|48.006|0.199
Brest|48.39|-4.486
Tours|47.394|0.685
Amiens|49.894|2.296
Limoges|45.834|1.262
Annecy|45.9|6.129
Perpignan|42.699|2.895
Metz|49.12|6.176
Besançon|47.238|6.024
Orléans|47.903|1.909
Rouen|49.443|1.1
Mulhouse|47.75|7.336
Caen|49.183|-0.371
Nancy|48.692|6.184
Avignon|43.949|4.806
Poitiers|46.58|0.34
La Rochelle|46.16|-1.151
Pau|43.295|-0.371
Calais|50.951|1.858
Dunkerque|51.034|2.377|Dunkirk
Bayonne|43.493|-1.475
Cannes|43.552|7.017
Antibes|43.581|7.125
Ajaccio|41.919|8.738
Bastia|42.697|9.45
Béziers|43.344|3.216
Colmar|48.079|7.358
Troyes|48.297|4.074
Valence|44.933|4.892
Chambéry|45.564|5.917
Quimper|47.996|-4.102
Lorient|47.748|-3.37
Vannes|47.658|-2.76
Saint-Nazaire|47.273|-2.214
Niort|46.323|-0.465
Cherbourg-en-Cotentin|49.64|-1.616|Cherbourg
Saint-Malo|48.649|-2.026
Bourges|47.081|2.399
Chartres|48.446|1.489
Laval|48.073|-0.77
Arles|43.677|4.631
Montauban|44.018|1.355
Saint-Denis (Réunion)|-20.882|55.45`,
  ie: `Dublin|53.35|-6.26|Baile Átha Cliath
Cork|51.898|-8.471|Corcaigh
Limerick|52.668|-8.63|Luimneach
Galway|53.271|-9.057|Gaillimh
Waterford|52.259|-7.11|Port Láirge`,
  nl: `Amsterdam|52.37|4.895
Rotterdam|51.924|4.478
The Hague|52.078|4.288|Den Haag,'s-Gravenhage
Utrecht|52.091|5.122
Eindhoven|51.441|5.478
Groningen|53.219|6.567
Tilburg|51.556|5.091
Almere|52.371|5.222
Breda|51.589|4.776
Nijmegen|51.812|5.837
Apeldoorn|52.211|5.97
Haarlem|52.381|4.637
Arnhem|51.985|5.899
Enschede|52.222|6.894
Amersfoort|52.156|5.388
Zaanstad|52.457|4.751|Zaandam
'S-Hertogenbosch|51.697|5.304|Den Bosch,'s-Hertogenbosch
Zwolle|52.517|6.083
Leiden|52.16|4.497
Leeuwarden|53.201|5.799
Maastricht|50.851|5.69
Dordrecht|51.813|4.69
Zoetermeer|52.06|4.494
Ede|52.04|5.666
Westland|51.992|4.209|Naaldwijk
Alkmaar|52.632|4.749
Emmen|52.779|6.906
Delft|52.012|4.357
Venlo|51.37|6.172
Deventer|52.255|6.164
Sittard-Geleen|51.0|5.87|Sittard
Helmond|51.48|5.656
Oss|51.765|5.519
Amstelveen|52.304|4.86
Hilversum|52.223|5.176
Heerlen|50.888|5.98
Hoorn|52.643|5.06
Gouda|52.017|4.711
Middelburg|51.499|3.61
Assen|52.993|6.564
Vlissingen|51.442|3.573
Den Helder|52.959|4.76`,
  eu: `Brussels|50.85|4.352|Bruxelles,Brussel
Antwerp|51.219|4.402|Antwerpen
Ghent|51.054|3.717|Gent
Liège|50.633|5.567|Liege
Luxembourg|49.612|6.13
Vienna|48.208|16.373|Wien
Graz|47.071|15.439
Linz|48.306|14.286
Salzburg|47.81|13.055
Innsbruck|47.269|11.404
Zurich|47.377|8.541|Zürich
Geneva|46.204|6.143|Genève
Basel|47.56|7.589
Bern|46.948|7.447
Lausanne|46.52|6.633
Rome|41.903|12.496|Roma
Milan|45.464|9.19|Milano
Naples|40.852|14.268|Napoli
Turin|45.07|7.687|Torino
Palermo|38.116|13.361
Genoa|44.405|8.946|Genova
Bologna|44.494|11.343
Florence|43.77|11.256|Firenze
Bari|41.117|16.872
Catania|37.503|15.087
Venice|45.441|12.316|Venezia
Verona|45.438|10.992
Cagliari|39.224|9.121
Lisbon|38.722|-9.139|Lisboa
Porto|41.158|-8.629
Copenhagen|55.676|12.568|København
Aarhus|56.163|10.204
Stockholm|59.329|18.069
Gothenburg|57.709|11.975|Göteborg
Malmö|55.605|13.004|Malmo
Uppsala|59.859|17.639
Oslo|59.914|10.752
Bergen|60.391|5.322
Trondheim|63.43|10.395
Helsinki|60.17|24.938
Tampere|61.498|23.761
Turku|60.452|22.267
Reykjavík|64.147|-21.942|Reykjavik
Warsaw|52.23|21.012|Warszawa
Kraków|50.065|19.945|Krakow,Cracow
Wrocław|51.108|17.039|Wroclaw
Łódź|51.759|19.456|Lodz
Poznań|52.406|16.925|Poznan
Gdańsk|54.352|18.646|Gdansk
Prague|50.075|14.437|Praha
Brno|49.195|16.607
Bratislava|48.149|17.107
Budapest|47.498|19.04
Ljubljana|46.057|14.506
Zagreb|45.815|15.982
Split|43.508|16.44
Bucharest|44.427|26.103|București
Cluj-Napoca|46.771|23.624
Sofia|42.698|23.322
Athens|37.984|23.728|Athína
Thessaloniki|40.64|22.944
Nicosia|35.186|33.382
Limassol|34.707|33.022
Valletta|35.899|14.514
Tallinn|59.437|24.754
Riga|56.949|24.105
Vilnius|54.687|25.28
London|51.507|-0.128
Manchester|53.48|-2.242
Birmingham|52.486|-1.89
Edinburgh|55.953|-3.188
Glasgow|55.864|-4.252
Belfast|54.597|-5.93
Bristol|51.454|-2.588
Liverpool|53.408|-2.991
Leeds|53.8|-1.549
Cardiff|51.481|-3.179`,
};

function parse(raw: string): BigCity[] {
  return raw.split('\n').map((line) => {
    const [name, lat, lon, alts] = line.split('|');
    return { name, lat: Number(lat), lon: Number(lon), alts: alts ? alts.split(',') : [] };
  });
}

const CACHE: Partial<Record<CountryID, BigCity[]>> = {};

export function bigCities(country: CountryID): BigCity[] {
  const cached = CACHE[country];
  if (cached) return cached;
  const list = parse(RAW[country]);
  CACHE[country] = list;
  return list;
}
