    const basemap_dark = 'https://basemap.mapid.io/styles/dark/style.json?key=69edbd326b53837be3ddfd17';
    const basemap_street = 'https://basemap.mapid.io/styles/street-2d-building/style.json?key=69edbd326b53837be3ddfd17';
    const basemap_satelite = 'https://basemap.mapid.io/styles/satellite/style.json?key=69edbd326b53837be3ddfd17';

    //nanti kalau mau ganti ganti basemap, di style nya nnti tinggal panggil variabel nya aja
    const map = new maplibregl.Map({
    container:'map',
    style: basemap_street, //ini basemapnya
    center: [95.318186, 5.551669],//koordinat wilayah yang bakal dipanggil, formatnya x y
    zoom: 13 //tinggkat zoomnya 0-22, 0 itu bisa seluruh dunia
})

const url_pariwisata = 'https://geoserver.mapid.io/layers_new/get_layer?api_key=4246a96e4ee94655b5c0f3104d630d95&layer_id=69edff1c1adb68b4b7d9c930&project_id=69edfefac37c0f35bb707850';
const url_admBandaAceh = 'https://geoserver.mapid.io/layers_new/get_layer?api_key=4246a96e4ee94655b5c0f3104d630d95&layer_id=69ee0c59c37c0f35bb732579&project_id=69edfefac37c0f35bb707850'

map.on('load', () =>{
  async function loadData(){            //membuat fungsi asyncronus
    //mengambil data pariwisata dari API
    const pariwisataResponse = await fetch(url_pariwisata);    //await dipake karena ini asyncronus
    //mengonversi respons menjadi format JSOn
    const pariwisataData = await pariwisataResponse.json();   //untuk ubah data jadi file json
    
    //menampilkan data pariwisata di konsol untuk di verfikasi
    console.log(pariwisataResponse);
    console.log(pariwisataData);

    //menambah data pariwisata ke peta
    map.addSource('pariwisata', {
      type: 'geojson',
      data: pariwisataData
    });

    //menambhakan layer
    map.addLayer({
      id: 'PariwisataLayer',
      source: 'pariwisata',
      type: 'circle',
      paint: {
        'circle-color': '#CA1551',
        'circle-radius': 5,
        'circle-stroke-width': 1,
        'circle-stroke-color': '#FFFFFF'
      },
      layout:{
        'visibility': 'visible'
      }
    })

    //DATA ADM
    //mengambil data dari API
    const administrasiResponse = await fetch(url_admBandaAceh);    //await dipake karena ini asyncronus
    //mengonversi respons menjadi format JSOn
    const adminstrasiData = await administrasiResponse.json();   //untuk ubah data jadi file json
    
    //menambah data  ke peta
    map.addSource('administrasi', {
      type: 'geojson',
      data: adminstrasiData
    });

     //menambhakan layer
    map.addLayer({
      id: 'AdministrasiLayer',
      source: 'administrasi',
      type: 'fill',
      paint: {
        'fill-color': '#03CEA4',
        'fill-opacity': 0.5
      },
      layout:{
        'visibility': 'visible'
      }

    }, 'PariwisataLayer') // ini fungsinya biar si adm dibawah pariwisata tanpa perlu ubah posisi barisnya di js

  }
  loadData(); //diperlukan untuk memanggil data karena map nya menggunakan funsi
})

//buat pop up
map.on('click', 'PariwisataLayer', (event)=>{     //event bisa disingkat e
  
  //buat dapetin koordinat dan feature kalau di klik
  const coordinates = event.lngLat;
  const features = event.features[0].properties;

  // buat nampilin data yang di klik di console
  console.log('Features', features);
  console.log('Hasil Klik', event);

  //ini buat konten html yang bakal keluar kalau di klik
  const html = `
        <div>
          <h1> Informasi Wisata </h1>
          <p> Nama Lokasi: "${features.NAMA}"<br>
          Tipe Wisata: ${features.TIPE_3}<br>
          Alamat: ${features.ALAMAT}
          </p>
        <div>
  `
  new maplibregl.Popup()    //buat popup
  .setHTML(html)            //atur konten html buat popup
  .setLngLat(coordinates)   //atur posisi popup
  .addTo(map);              //nambahin popup ke peta 
});

map.on('click', 'AdministrasiLayer', (event)=>{     //event bisa disingkat e
  
  const coordinates = event.lngLat;
  const features = event.features[0].properties;

  console.log('Features', features);
  console.log('Hasil Klik', event);

  const html = `
        <div>
          <h1><b> Selamat Datang di Banda Aceh^^ </b></h1>
          <p> Ayo pilih lokasi tujuan kamu!<br>
          Disini, jangan lupa pake <i>sunscreen</i> ya!
          </p>
        <div>
  `
  new maplibregl.Popup().setHTML(html).setLngLat(coordinates).addTo(map);
});

//basemap switcher
window.updateStyleToSatelite = ()=>{
  map.setStyle(basemap_satelite)
}

window.updateStyleToDark = ()=>{
  map.setStyle(basemap_dark)
}

window.updateStyleToStreet = ()=>{
  map.setStyle(basemap_street)
}


//buat toggle layer
window.toggleLayerPariwisata = () =>{
  const visibility = map.getLayoutProperty('PariwisataLayer', 'visibility')
  const nextState = visibility === 'visible' ? 'none' : 'visible';    //ini mirip kaya if else
  console.log('visibility', visibility);
  map.setLayoutProperty('PariwisataLayer', 'visibility', nextState);
}

window.toggleLayerAdministrasi = () =>{
  const visibility = map.getLayoutProperty('AdministrasiLayer', 'visibility')
  const nextState = visibility === 'visible' ? 'none' : 'visible';    //ini mirip kaya if else
  console.log('visibility', visibility);
  map.setLayoutProperty('AdministrasiLayer', 'visibility', nextState);
}
//





// //ini file point di peta yang mau dimasukin, di ambilnya dari geojson.io
// const geojsonTitik = ( //ini dibuat const baru untuk manggil si point itu tadi
//     {
//   "type": "FeatureCollection",
//   "features": [
//     {
//       "type": "Feature",
//       "properties": {
//         "nama": "Museum Aceh"
//       },
//       "geometry": {
//         "coordinates": [
//           95.32102446986426,
//           5.54874377196802
//         ],
//         "type": "Point"
//       }
//     },
//     {
//       "type": "Feature",
//       "properties": {
//       "nama": "Museum Tsunami"
//       },
//       "geometry": {
//         "coordinates": [
//           95.31502880328594,
//           5.547661276091446
//         ],
//         "type": "Point"
//       }
//     }
//   ]
// }
// )

// const geojsonJalan = (
//     {
//   "type": "FeatureCollection",
//   "features": [
//     {
//       "type": "Feature",
//       "geometry": {
//         "coordinates": [
//           [
//             95.31285255862491,
//             5.548861722867159
//           ],
//           [
//             95.31740773742354,
//             5.54775204225021
//           ],
//           [
//             95.31901081125454,
//             5.547392979560485
//           ],
//           [
//             95.31952048160963,
//             5.547392979560485
//           ],
//           [
//             95.32028498714322,
//             5.548058788587127
//           ],
//           [
//             95.32025313274562,
//             5.5512927074489795
//           ],
//           [
//             95.3201257151573,
//             5.55329011906143
//           ],
//           [
//             95.32184585260603,
//             5.556080142995256
//           ]
//         ],
//         "type": "LineString"
//       },
//       "properties": {}
//     }
//   ]
// }
// )

// const geojsonTaman = (
//     {
//   "type": "FeatureCollection",
//   "features": [
//     {
//       "type": "Feature",
//       "properties": {},
//       "geometry": {
//         "coordinates": [
//           [
//             [
//               95.31744729711045,
//               5.552460511849603
//             ],
//             [
//               95.31704963906458,
//               5.551343815458168
//             ],
//             [
//               95.31778814375286,
//               5.551174190579189
//             ],
//             [
//               95.3181431940838,
//               5.55231915756265
//             ],
//             [
//               95.31744729711045,
//               5.552460511849603
//             ]
//           ]
//         ],
//         "type": "Polygon"
//       }
//     }
//   ]
// }
// )

// //buat source biar bisa munculin file point ke browser
// map.on('load', ()=> {
//     map.addSource('point', {    //'point' ini identitias source nya
//         type: 'geojson',    //ini tipe data
//         data: geojsonTitik   //nama si variabel
//     });     //addSource gunanya untuk membuat source baru thd data yang diinginkan

//     map.addSource('jalan', {
//         type: 'geojson',
//         data: geojsonJalan
//     });

//     map.addSource('taman', {
//         type: 'geojson',
//         data: geojsonTaman
//     });

//     /**catatan! type maplibre untuk addlayer
//     * circle > untuk Point
//     * line > untuk garis
//     * fill > untuk polygon
//     * symbol > untuk ikon
//     * raster > raster tile
//     * heatmap > visualisasi density
//     * hillshade > terrain
//     * backgrounde > bg map
//     *

//     /**catatan! maplibre mengatur symbologi dalam 2 hal:
//      * layout = mengatur struktur dan penempatan objek //ketinggiannya, ukurannya
//      * paint = mengatur tampilan visual layer //warna apa

//     property untuk circle layer:
//     'circle-radius' - ukuran lingkaran dalam px
//     'circle-color' - warna
//     'circle-blur' - keburaman
//     'circle-opacity' - tingkat transparan (0-1)
//     'circle-stroke-width' - garis tepi
//     'circle-stroke-color' - warna garis tepi
//     'circle-stroke-opacity' - transparansi garis tepi
//     'circle-translate' - 
//     'circle-translate-anchor' -

//     property untuk line layer:
//     layout:
//     'line-cap' - ngatur bentuk kalau ketemu garis lain
//     'line-join' - ngatur ujung garis
//     'line-miter-limit'
//     'line-round-limit'

//     paint:
//     'line-opacity'
//     'line-color'
//     'line-width'
//     'line-gap-width'
//     'line-offset'
//     'line-blur'
//     'line-dasharray' - mengatur bentuk garis putus putus [a,b] a=panjang garis ; b= gap antar garis
//     'line-pattern'
    
//     property fill layer:
//     'fill-opacity'
//     'fill-colr'
//     'fill-outline-color'
//     'fill-translate' - perpindahan isi polygon dalam pixel
//     'fill-translate-anchor'
//     'fill-pattern'
//     */
// /// DALAM ADD LAYER, BARIS YG DI TAMPILIN DI PERTAMA, ITU YG DITARO DIBAWAH KALO DI BROWSER, DAN SEBALIKNYA
//     map.addLayer({
//         id: 'point-layer',          //identitas si layer yang mau dibuat //dinamain point-layer karena pake filepoint (biarmudah)
//         source: 'point',            //source data yang bakal dijadiin layer, ngikutin yang nama id di map.addSource
//         type: 'circle',             //ini tipe layer
//         paint:{
//             'circle-radius':5,
//             'circle-color': '#CA3C25',
//             'circle-stroke-width': 2,
//             'circle-stroke-color': "#fff",
//         },
//         layout:{},                  //circle biasanya gapake layout, biasanya dipake cuma di line
//     });                            //buat layer dan terapin kedalam source

//     map.addLayer({
//         id: 'taman-layer',          //identitas si layer yang mau dibuat //dinamain point-layer karena pake filepoint (biarmudah)
//         source: 'taman',            //source data yang bakal dijadiin layer, ngikutin yang nama id di map.addSource
//         type: 'fill',             //ini tipe layer
//         paint:{
//             'fill-color': '#7FB069',
//         },
//         layout:{},
//     });                            //buat layer dan terapin kedalam source

//     map.addLayer({
//         id: 'taman-outline-layer',          //identitas si layer yang mau dibuat //dinamain point-layer karena pake filepoint (biarmudah)
//         source: 'taman',            //source data yang bakal dijadiin layer, ngikutin yang nama id di map.addSource
//         type: 'line',             //ini tipe layer
//         paint:{
//             'line-color': '#1D1A05',
//             'line-width': 2,
//             'line-dasharray': [1,2]
//         },
//         layout:{},
//     });                            //buat layer dan terapin kedalam source

//     map.addLayer({
//         id: 'jalan-layer',          //identitas si layer yang mau dibuat //dinamain point-layer karena pake filepoint (biarmudah)
//         source: 'jalan',            //source data yang bakal dijadiin layer, ngikutin yang nama id di map.addSource
//         type: 'line',             //ini tipe layer
//         paint:{
//             'line-color': '#1D1A05',
//             'line-width': 2,
//             'line-dasharray': [1,2]
//         },
//         layout:{},
//     });                            //buat layer dan terapin kedalam source
// })