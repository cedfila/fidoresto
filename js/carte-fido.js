/*
 * Carte des commerces FidOresto (site fidoresto.fr).
 * Même carte que l'appli Android : Google Maps, même style (rues et villes,
 * sans les autres commerces), mêmes épingles (logo dans un carré arrondi,
 * contour vert, pointe en bas à gauche). Utilisé par carte-commerces.html
 * et par la mini-carte des pages d'accueil et commerçants.
 * Les deux clés ci-dessous sont des clés PUBLIQUES (faites pour être dans
 * une page web) : la clé Google n'accepte que fidoresto.fr.
 */
(function () {
  var GOOGLE_KEY = 'AIzaSyCrmbfMxCVd-x3gDEdPsUUJ8Q_iYk37f54';
  var API = 'https://nxubpqixukyoabgubope.supabase.co/rest/v1/rpc/fido_public_map';
  var SB_KEY = 'sb_publishable_00Kk8TJIBkhq0KZdTefH2w_EfnvaZq-';
  var BRAND = '#2F7D14', ACCENT = '#C54A1B';

  // Même style que l'appli (src/lib/mapConfig.ts → GOOGLE_MAP_STYLE).
  var STYLE = [
    { featureType: 'poi', stylers: [{ visibility: 'off' }] },
    { featureType: 'transit', stylers: [{ visibility: 'off' }] },
    { featureType: 'road', elementType: 'labels.icon', stylers: [{ visibility: 'off' }] },
    { featureType: 'administrative.land_parcel', stylers: [{ visibility: 'off' }] },
  ];

  // Icônes des commerces sans logo (mêmes que l'appli, Material Design Icons, licence Apache 2.0).
  var ICON_OF = { pizzeria: 'pizza', snack: 'hamburger', restaurant: 'fork', 'café': 'coffee', cafe: 'coffee', boulangerie: 'baguette', 'food truck': 'van', foodtruck: 'van', traiteur: 'service' };
  var PATHS = {
    van: 'M3 6.98Q2.16 6.98 1.57 7.57Q0.98 8.16 0.98 9V17.02H3Q3 18.23 3.87 19.12Q4.73 20.02 6 20.02Q7.27 20.02 8.13 19.12Q9 18.23 9 17.02H15Q15 18.23 15.87 19.12Q16.73 20.02 18 20.02Q19.27 20.02 20.13 19.12Q21 18.23 21 17.02H23.02V12.98Q23.02 12.19 22.43 11.6Q21.84 11.02 21 11.02L18 6.98ZM15 8.48H17.48L19.45 11.02H15ZM6 15.52Q6.61 15.52 7.05 15.94Q7.5 16.36 7.5 16.99Q7.5 17.62 7.05 18.07Q6.61 18.52 6 18.52Q5.39 18.52 4.95 18.07Q4.5 17.62 4.5 16.99Q4.5 16.36 4.95 15.94Q5.39 15.52 6 15.52ZM18 15.52Q18.61 15.52 19.05 15.94Q19.5 16.36 19.5 16.99Q19.5 17.62 19.05 18.07Q18.61 18.52 18 18.52Q17.39 18.52 16.95 18.07Q16.5 17.62 16.5 16.99Q16.5 16.36 16.95 15.94Q17.39 15.52 18 15.52Z',
    service: 'M12 5.02Q12.84 5.02 13.43 5.6Q14.02 6.19 14.02 6.98Q14.02 7.36 13.88 7.69Q15.89 8.11 17.51 9.3Q19.12 10.5 20.06 12.23Q21 13.97 21 15.98H3Q3 13.97 3.94 12.23Q4.88 10.5 6.49 9.3Q8.11 8.11 10.12 7.69Q9.98 7.36 9.98 6.98Q9.98 6.19 10.57 5.6Q11.16 5.02 12 5.02ZM21.98 18.98H2.02V17.02H21.98Z',
    pizza: 'M12 15a2 2 0 0 1-2-2 2 2 0 0 1 2-2 2 2 0 0 1 2 2 2 2 0 0 1-2 2M7 7c0-1.11.89-2 2-2a2 2 0 0 1 2 2 2 2 0 0 1-2 2 2 2 0 0 1-2-2m5-5C8.43 2 5.23 3.54 3 6l9 16 9-16c-2.22-2.46-5.43-4-9-4',
    hamburger: 'M22 13c0 1.11-.89 2-2 2H4a2 2 0 1 1 0-4h9l2.5 2 2.5-2h2a2 2 0 0 1 2 2M12 3C3 3 3 9 3 9h18s0-6-9-6M3 18c0 1.66 1.34 3 3 3h12c1.66 0 3-1.34 3-3v-1H3z',
    fork: 'M11 9H9V2H7v7H5V2H3v7c0 2.12 1.66 3.84 3.75 3.97V22h2.5v-9.03C11.34 12.84 13 11.12 13 9V2h-2zm5-3v8h2.5v8H21V2c-2.76 0-5 2.24-5 4',
    coffee: 'M2 21v-2h18v2zM20 8V5h-2v3zm0-5a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2h-2v3a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V3zm-4 2H6v8a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2z',
    baguette: 'M5 22c-1.32 0-1.85-2.36-1.96-3.3a5.56 5.56 0 0 1 .32-2.7 2.5 2.5 0 0 1 1.87-1.62c1.17-.2 2 .5 3.06.74a1.21 1.21 0 0 0 1.56-1.37C9.41 12.03 6.28 12 5 12c0-1.86 2.04-2.1 3.5-1.96a10.8 10.8 0 0 1 2.54.56c.5.17 1.08.6 1.63.56.83-.07 1-.93.64-1.56C12.44 8.12 9.97 8 8.5 8c0-2 1.73-2.38 3.39-2.08a11.6 11.6 0 0 1 2.49.79c.51.22 1.12.64 1.68.45 1.44-.44-.06-1.98-.7-2.35a6.6 6.6 0 0 0-1.42-.58c-.54-.16-1.2-.1-.71-.73a5.13 5.13 0 0 1 2.73-1.24c1.89-.44 4.5-.52 4.96 1.86a5.3 5.3 0 0 1-.85 3.58 39 39 0 0 1-6.85 8.63 36.6 36.6 0 0 1-4.6 3.99C7.62 21.04 6.3 22 5 22',
    shop: 'M5.06 3c-.43 0-.84.14-1.22.42s-.6.64-.7 1.08L2.11 8.91c-.25 1.09-.05 2.04.61 2.86l.28.28V19c0 .5.2 1 .61 1.39S4.5 21 5 21h14c.5 0 1-.2 1.39-.61S21 19.5 21 19v-6.95l.28-.28c.66-.82.86-1.77.61-2.86L20.86 4.5c-.13-.44-.36-.8-.73-1.08A1.88 1.88 0 0 0 18.94 3zm13.83 1.97 1.08 4.41c.09.43 0 .82-.28 1.17-.25.31-.56.45-.94.45-.31 0-.58-.1-.8-.34-.22-.23-.34-.5-.37-.82L16.97 5zM5.06 5h1.97l-.61 4.84C6.3 10.63 5.91 11 5.25 11c-.41 0-.72-.14-.94-.45-.28-.35-.37-.74-.28-1.17zm3.99 0H11v4.7c0 .35-.11.65-.36.92-.25.26-.56.38-.94.38-.34 0-.63-.12-.86-.41S8.5 10 8.5 9.66V9.5zM13 5h1.95l.55 4.5c.08.42 0 .77-.29 1.07-.26.3-.6.43-1.01.43-.31 0-.59-.12-.84-.38A1.3 1.3 0 0 1 13 9.7zm-5.55 7.05c.63.62 1.41.95 2.35.95.84 0 1.58-.33 2.2-.95.69.62 1.45.95 2.3.95.87 0 1.62-.33 2.25-.95.56.62 1.31.95 2.25.95h.23v6H5v-6h.25c.91 0 1.64-.33 2.2-.95',
  };

  function esc(t) { return String(t).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;'); }
  function norm(s) { s = String(s || '').toLowerCase().trim(); try { s = s.normalize('NFD').replace(/[̀-ͯ]/g, ''); } catch (e) {} return s; }
  function iconPath(category) { var k = String(category || '').toLowerCase().trim(); return PATHS[ICON_OF[k] || ICON_OF[norm(k)] || 'shop']; }

  /**
   * Épingle de l'appli (voir src/components/WebMap.tsx) : carré blanc arrondi,
   * contour vert (orange pour « votre commerce »), pointe en bas à gauche.
   * opts.focus : mise en avant ; opts.ghost : texte d'une épingle « Votre logo ici ».
   */
  var uid = 0;
  function pinSvg(s, opts) {
    opts = opts || {};
    var color = opts.focus || opts.ghost ? ACCENT : BRAND;
    var cid = 'fc' + (++uid);
    var inner;
    if (opts.ghost && !Array.isArray(opts.ghost)) {
      // « Votre logo ici » → 2 lignes : « Votre logo » / « ici ».
      var w = String(opts.ghost).split(' '), cut = Math.ceil(w.length / 2);
      opts.ghost = [w.slice(0, cut).join(' '), w.slice(cut).join(' ')];
    }
    if (opts.ghost) {
      inner = '<text x="30" y="24" font-size="9" font-weight="800" text-anchor="middle" fill="' + ACCENT + '" font-family="Archivo,system-ui,sans-serif">' + esc(opts.ghost[0]) + '</text>'
        + '<text x="30" y="35" font-size="9" font-weight="800" text-anchor="middle" fill="' + ACCENT + '" font-family="Archivo,system-ui,sans-serif">' + esc(opts.ghost[1]) + '</text>';
    } else if (s.logo_url) {
      inner = '<clipPath id="' + cid + '"><rect x="9.5" y="8.5" width="41" height="41" rx="10" ry="10"/></clipPath>'
        + '<image href="' + esc(s.logo_url) + '" x="9.5" y="8.5" width="41" height="41" preserveAspectRatio="xMidYMid meet" clip-path="url(#' + cid + ')"/>';
    } else {
      inner = '<g transform="translate(17.4,16.4) scale(1.05)"><path d="' + iconPath(s.category) + '" fill="' + BRAND + '"/></g>';
    }
    var fill = opts.ghost ? '#FDE9DD' : s.logo_url && s.logo_bg ? esc(s.logo_bg) : '#fff';
    var frame = '<rect x="8.25" y="7.25" width="43.5" height="43.5" rx="11" ry="11" fill="none" stroke="' + color + '" stroke-width="' + (opts.focus || opts.ghost ? 3 : 2.5) + '"' + (opts.ghost ? ' stroke-dasharray="5 3"' : '') + '/>';
    var halo = opts.focus || opts.ghost ? '<rect x="1" y="0" width="58" height="58" rx="16" fill="' + ACCENT + '" opacity=".16"/>' : '';
    var scale = opts.focus || opts.ghost ? 1.25 : 1;
    return '<svg xmlns="http://www.w3.org/2000/svg" width="' + Math.round(62 * scale) + '" height="' + Math.round(59 * scale) + '" viewBox="0 0 62 59" style="display:block;overflow:visible">'
      + halo + '<g style="filter:drop-shadow(0 1px 2px rgba(0,0,0,.3))"><polygon points="7,39 20,52 0,59" fill="' + color + '"/>'
      + '<rect x="8.25" y="7.25" width="43.5" height="43.5" rx="11" ry="11" fill="' + fill + '"/></g>' + inner + frame + '</svg>';
  }

  // Chargement de Google Maps (une seule fois).
  var gPromise = null;
  function loadGoogle(lang) {
    if (gPromise) return gPromise;
    gPromise = new Promise(function (resolve, reject) {
      if (window.google && window.google.maps) return resolve(window.google.maps);
      window.__fidoMapsReady = function () { resolve(window.google.maps); };
      var s = document.createElement('script');
      s.src = 'https://maps.googleapis.com/maps/api/js?key=' + GOOGLE_KEY + '&callback=__fidoMapsReady&loading=async&v=weekly&language=' + (lang === 'en' ? 'en-GB' : 'fr');
      s.async = true;
      s.onerror = function () { reject(new Error('google')); };
      document.head.appendChild(s);
    });
    return gPromise;
  }

  function fetchShops() {
    return fetch(API, { method: 'POST', headers: { apikey: SB_KEY, Authorization: 'Bearer ' + SB_KEY, 'Content-Type': 'application/json' }, body: '{}' })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (rows) { return (rows || []).filter(function (s) { return typeof s.latitude === 'number' && typeof s.longitude === 'number'; }); });
  }

  /** Épingle HTML posée sur la carte (pointe en bas à gauche, comme l'appli). */
  function addPin(map, lat, lng, html, onClick, z) {
    var g = google.maps;
    function Pin() { this.div = null; }
    Pin.prototype = new g.OverlayView();
    Pin.prototype.onAdd = function () {
      var d = document.createElement('div');
      d.style.position = 'absolute';
      d.style.cursor = onClick ? 'pointer' : 'default';
      d.style.zIndex = String(z || 1);
      d.innerHTML = html;
      if (onClick) { d.addEventListener('click', function (e) { e.stopPropagation(); onClick(); }); d.setAttribute('role', 'button'); }
      this.div = d;
      this.getPanes().overlayMouseTarget.appendChild(d);
    };
    Pin.prototype.draw = function () {
      var p = this.getProjection().fromLatLngToDivPixel(new g.LatLng(lat, lng));
      if (!p || !this.div) return;
      var h = this.div.firstChild ? this.div.firstChild.getAttribute('height') : 59;
      this.div.style.left = p.x + 'px';
      this.div.style.top = p.y - Number(h) + 'px';
    };
    Pin.prototype.onRemove = function () { if (this.div) { this.div.remove(); this.div = null; } };
    Pin.prototype.setHtml = function (h, zz) { html = h; if (this.div) { this.div.innerHTML = h; this.div.style.zIndex = String(zz || 1); this.draw(); } };
    var pin = new Pin();
    pin.setMap(map);
    return pin;
  }

  function newMap(el, opts) {
    var g = google.maps;
    return new g.Map(el, Object.assign({
      center: { lat: 20, lng: 0 }, zoom: 2, styles: STYLE, clickableIcons: false,
      mapTypeControl: false, streetViewControl: false, fullscreenControl: false, rotateControl: false,
      gestureHandling: 'cooperative',
    }, opts || {}));
  }

  function fit(map, shops) {
    var g = google.maps;
    if (!shops.length) return;
    if (shops.length === 1) { map.setCenter({ lat: shops[0].latitude, lng: shops[0].longitude }); map.setZoom(14); return; }
    var b = new g.LatLngBounds();
    shops.forEach(function (s) { b.extend({ lat: s.latitude, lng: s.longitude }); });
    map.fitBounds(b, 60);
    g.event.addListenerOnce(map, 'idle', function () { if (map.getZoom() > 14) map.setZoom(14); });
  }

  /**
   * Mini-carte des blocs « Vos clients vous trouvent sur la carte » :
   * chargée seulement quand le bloc devient visible ; si elle ne peut pas
   * se charger, l'illustration d'origine reste affichée.
   */
  function mini(el, lang) {
    var started = false;
    function start() {
      if (started) return; started = true;
      Promise.all([loadGoogle(lang), fetchShops()]).then(function (res) {
        var shops = res[1];
        if (!shops.length) return;
        var box = document.createElement('div');
        box.style.cssText = 'position:absolute;inset:0';
        el.appendChild(box);
        var map = newMap(box, { gestureHandling: 'none', zoomControl: false, keyboardShortcuts: false, disableDefaultUI: true });
        shops.forEach(function (s) { addPin(map, s.latitude, s.longitude, pinSvg(s), null, 1); });
        fit(map, shops);
        el.classList.add('live');
      }).catch(function () {});
    }
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { io.disconnect(); start(); } }); }, { rootMargin: '200px' });
      io.observe(el);
    } else start();
  }

  window.FIDO_MAP = { loadGoogle: loadGoogle, fetchShops: fetchShops, pinSvg: pinSvg, addPin: addPin, newMap: newMap, fit: fit, norm: norm, mini: mini };

  // Mini-cartes présentes sur la page.
  document.querySelectorAll('[data-minimap]').forEach(function (el) { mini(el, el.getAttribute('data-minimap')); });
})();
