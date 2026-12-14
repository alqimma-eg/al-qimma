(() => {
  const products = [
    {id:'soap',name:'صابونة القمة',category:'الصابون',image:'assets/images/products/soap.jpg',description:'صابون من زيت بيور شفاف درجة أولى، بدون إضافات، ومختوم باسم القمة.',features:['زيت بيور شفاف درجة أولى','بدون إضافات','الكرتونة ٣٠ قطعة']}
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
