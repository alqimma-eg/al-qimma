(() => {
  const products = [
    {id:'soap',name:'صابون الغار',category:'الصابون',image:'assets/images/products/soap.jpg',description:'صابون غار تقليدي بزيت زيتون ٧٦٪، القطعة ١٦٠ جم ومختومة باسم القمة.',features:['٧٦٪ زيت زيتون','القطعة ١٦٠ جم','الكرتونة ٣٠ قطعة']},
    {id:'laundry',name:'منظفات الملابس',category:'منظفات الملابس',image:'assets/images/products/laundry.svg',description:'منظف غسيل من مصنعنا، بتغليفنا أو بعلامتك.',features:['منظف غسيل','تصنيع بعلامتك','الكميات على واتساب']},
    {id:'surface',name:'منظفات الأسطح',category:'منظفات الأسطح',image:'assets/images/products/surface.svg',description:'منظف أسطح من مصنعنا، للاستخدام المنزلي أو بعلامتك.',features:['منظف أسطح','تصنيع بعلامتك','الكميات على واتساب']},
    {id:'kitchen',name:'منظفات المطابخ',category:'منظفات المطابخ',image:'assets/images/products/kitchen.svg',description:'منظف مطابخ من مصنعنا، للاستخدام المنزلي أو بعلامتك.',features:['منظف مطابخ','تصنيع بعلامتك','الكميات على واتساب']},
    {id:'freshener',name:'المعطرات',category:'المعطرات',image:'assets/images/products/freshener.svg',description:'معطرات من مصنعنا، تقدر تطلبها بعلامتك.',features:['معطرات','تصنيع بعلامتك','اسأل عن الروائح المتاحة على واتساب']},
    {id:'polish',name:'منتجات التلميع',category:'التلميع',image:'assets/images/products/polish.svg',description:'منتجات تلميع من مصنعنا، بتغليفنا أو بعلامتك.',features:['تلميع','تصنيع بعلامتك','الكميات على واتساب']}
  ];

  const grid = document.querySelector('#productGrid');
  const modal = document.querySelector('#productModal');
  if(!grid || !modal) return;

  const render = filter => {
    grid.innerHTML = products
      .filter(p => filter === 'all' || p.category === filter)
      .map(p => `
        <article class="product-card reveal is-visible">
          <div class="product-media">
            <img src="${p.image}" alt="${p.name}" loading="lazy" onerror="this.src='assets/images/product-placeholder.svg'">
          </div>
          <div class="product-info">
            <div class="product-category">${p.category}</div>
            <h3 class="product-name">${p.name}</h3>
            <p class="product-description">${p.description}</p>
            <button class="product-link" type="button" data-product="${p.id}" aria-label="اكتشف ${p.name}">
              اكتشف المنتج <span>←</span>
            </button>
          </div>
        </article>
      `).join('');
  };

  const openProduct = id => {
    const p = products.find(x => x.id === id);
    if(!p) return;
    modal.querySelector('[data-modal-image]').src = p.image;
    modal.querySelector('[data-modal-image]').alt = p.name;
    modal.querySelector('[data-modal-category]').textContent = p.category;
    modal.querySelector('[data-modal-title]').textContent = p.name;
    modal.querySelector('[data-modal-description]').textContent = p.description;
    modal.querySelector('[data-modal-features]').innerHTML = p.features.map(f => `<div class="modal-feature">${f}</div>`).join('');
    modal.classList.add('open');
    document.body.classList.add('menu-open');
  };

  grid.addEventListener('click', e => {
    const btn = e.target.closest('[data-product]');
    if(btn) openProduct(btn.dataset.product);
  });

  document.querySelectorAll('[data-filter]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-filter]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      render(btn.dataset.filter);
    });
  });

  modal.querySelector('.modal-close')?.addEventListener('click', () => {
    modal.classList.remove('open');
    document.body.classList.remove('menu-open');
  });
  modal.addEventListener('click', e => {
    if(e.target === modal){
      modal.classList.remove('open');
      document.body.classList.remove('menu-open');
    }
  });

  render('all');
})();
