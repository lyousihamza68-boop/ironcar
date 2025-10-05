// Car data loader. Names are derived from image filenames or provided explicitly
// via a manifest at assets/cars.json so names match pictures.
(function(){
  const PLACEHOLDER = 'assets/logo.png';
  const FALLBACK_FILES = [
    '208.png','A5.png','accent.png','clio5.png','cupra.png','duster.png','golf8.png','logan.png','megane.png','MERCEDES CLASSE A.png','mercedes.png','porche.png','Q3.png','Q8.png','RANGE.png','troc.png','Tuarge.png','tucson.png'
  ];
  function titleCase(str){
    return str.replace(/[_-]+/g,' ').replace(/\s+/g,' ').trim()
      .split(' ').map(w=> w ? w[0].toUpperCase()+w.slice(1) : '').join(' ');
  }
  function nameFromFile(file){
    const base = (file||'').split('/').pop().replace(/\.[^.]+$/,'');
    // Replace separators and title-case words and numbers
    return titleCase(base.replace(/(\d+)/g,' $1'));
  }
  function normalizeUrl(file){
    if (!file) return '';
    if (/^https?:\/\//i.test(file) || file.startsWith('/')) return file;
    // default folder for car images (repo has /cars at root)
    return `cars/${file}`;
  }

  function synthDefaults(count){
    const items = [];
    for (let i=1;i<=count;i++){
      const file = `car${i}.png`;
      items.push({
        id: i,
        name: nameFromFile(file),
        brand: 'IRON CAR',
        year: 2020 + (i%5),
        pricePerDay: 40 + i*5,
        seats: [4,5,5,7][i%4],
        doors: 4,
        transmission: (i%2===0? 'Automatic':'Manual'),
        fuel: (i%4===0?'EV': i%4===1?'Hybrid': i%4===2?'Petrol':'Diesel'),
        luggage: 2 + (i%3),
        deposit: 200 + i*20,
        features: ['Bluetooth','A/C','GPS','USB','Backup Camera'].slice(0, 3+(i%3)),
        tags: ['premium','best-seller','new'].slice(0, 1+(i%3)),
        thumbnail: normalizeUrl(file),
        gallery: Array.from({length:6},()=>normalizeUrl(file)),
        available: i%3!==0,
        rating: 4 + (i%2?0:0.5)
      });
    }
    return items;
  }

  function finalize(cars){
    window.CARS = cars.map((c,idx)=>{
      const file = c.file || c.thumbnail || '';
      const name = c.name || nameFromFile(file);
      let url = c.thumbnail ? c.thumbnail : (file ? normalizeUrl(file) : PLACEHOLDER);
      try { url = encodeURI(url); } catch(e) {}
      return {
        id: c.id || (idx+1),
        name,
        brand: c.brand || 'IRON CAR',
        year: c.year || 2022,
        pricePerDay: c.pricePerDay || 50,
        seats: c.seats || 5,
        doors: c.doors || 4,
        transmission: c.transmission || 'Automatic',
        fuel: c.fuel || 'Petrol',
        luggage: c.luggage || 2,
        deposit: c.deposit || 200,
        features: c.features || ['Bluetooth','A/C','GPS'],
        tags: c.tags || ['premium'],
        thumbnail: url,
        gallery: c.gallery && c.gallery.length ? c.gallery.map(x=>{ let u=normalizeUrl(x); try { return encodeURI(u); } catch(e){ return u; } }) : Array.from({length:6},()=>url||PLACEHOLDER),
        available: typeof c.available==='boolean' ? c.available : true,
        rating: c.rating || 4.5
      };
    });
    document.dispatchEvent(new CustomEvent('cars:ready'));
  }

  // Try to load manifest; fallback to synthetic placeholders
  fetch('assets/cars.json', {cache:'no-cache'})
    .then(r=> r.ok ? r.json() : Promise.reject(new Error('No manifest')))
    .then(json=> Array.isArray(json) ? json : (json && Array.isArray(json.cars) ? json.cars : []))
    .then(items=>{
      if (!items || items.length===0) throw new Error('Empty manifest');
      finalize(items);
    })
    .catch(()=>{
      // Fallback to known repo images for offline/file:// usage
      finalize(FALLBACK_FILES.map(file=>({ file })));
    });
})();
