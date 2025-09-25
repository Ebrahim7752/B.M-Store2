/* js/main.js */
/* وظائف بسيطة: بحث، إضافة للسلة محلياً، تعامل مع صفحة المنتج */

document.addEventListener('DOMContentLoaded', function(){
    // بحث في صفحة المنتجات
    const searchInput = document.getElementById('searchInput');
    if (searchInput){
      searchInput.addEventListener('input', function(){
        const q = this.value.toLowerCase();
        const cards = document.querySelectorAll('.product-card');
        cards.forEach(c=>{
          const name = (c.dataset.name || '').toLowerCase();
          c.style.display = name.includes(q) ? '' : 'none';
        });
      });
    }
// زر تغيير الألوان العشوائية
const colorBtn = document.getElementById('colorToggleBtn');
if(colorBtn){
  // عند تحميل الصفحة، استرجاع الألوان من localStorage
  const savedColors = JSON.parse(localStorage.getItem('bm_colors'));
  if(savedColors){
    Object.keys(savedColors).forEach(key => {
      document.documentElement.style.setProperty(key, savedColors[key]);
    });
  }

  // عند الضغط على الزر لتوليد ألوان جديدة
  colorBtn.addEventListener('click', () => {
    const randomLightColor = () => {
      const r = 200 + Math.floor(Math.random() * 56);
      const g = 200 + Math.floor(Math.random() * 56);
      const b = 200 + Math.floor(Math.random() * 56);
      return `rgb(${r},${g},${b})`;
    };
    const randomDarkishColor = () => {
      const r = 50 + Math.floor(Math.random() * 100);
      const g = 50 + Math.floor(Math.random() * 100);
      const b = 50 + Math.floor(Math.random() * 100);
      return `rgb(${r},${g},${b})`;
    };

    // توليد الألوان الجديدة
    const newColors = {
      '--primary': randomDarkishColor(),
      '--muted': randomDarkishColor(),
      '--bg': randomLightColor(),
      '--card': randomLightColor(),
      '--text': randomDarkishColor()
    };

    // تطبيق الألوان على CSS
    Object.keys(newColors).forEach(key => {
      document.documentElement.style.setProperty(key, newColors[key]);
    });

    // حفظ الألوان في localStorage لتطبيقها على باقي الصفحات
    localStorage.setItem('bm_colors', JSON.stringify(newColors));
  });
}
  
    // إضافة للسلة - تخزين بسيط في localStorage
    document.querySelectorAll('.add-cart').forEach(btn=>{
      btn.addEventListener('click', function(){
        const id = this.dataset.id;
        let cart = JSON.parse(localStorage.getItem('bm_cart') || '[]');
        // إذا موجود زيادة الكمية
        const found = cart.find(i=>i.id==id);
        if (found) found.qty++;
        else cart.push({id:id, qty:1});
        localStorage.setItem('bm_cart', JSON.stringify(cart));
        alert('تمت إضافة المنتج إلى السلة ');
      });
    });
  
    // صفحة السلة: عرض العناصر البسيط
    if (document.getElementById('cartBody')){
      const cart = JSON.parse(localStorage.getItem('bm_cart') || '[]');
      const cartBody = document.getElementById('cartBody');
      const cartList = document.getElementById('cartList');
      const cartEmpty = document.getElementById('cartEmpty');
      if (cart.length===0){
        cartList.style.display = 'none';
        cartEmpty.style.display = 'block';
      } else {
        cartList.style.display = 'block';
        cartEmpty.style.display = 'none';
        // بيانات ثابتة للعرض (لأننا لا نستخدم backend هنا)
        const productData = {
          '1': {name:'Z3X Box', price:120},
          '2': {name:'Chimera', price:90},
          '3': {name:'Octoplus', price:110},
          '4': {name:'UFI Box', price:75},
          '5': {name:'Miracle Box', price:85},
          '6': {name:'SigmaBox', price:95},
          '7': {name:'HCU', price:70},
          '8': {name:'Z3X All-in-one', price:140},
          '9': {name:'Infinity Box', price:80},
          '10': {name:'FRP Tool', price:60}
        };
        let total = 0;
        cart.forEach(item=>{
          const pd = productData[item.id] || {name:'منتج', price:0};
          const row = document.createElement('tr');
          row.innerHTML = `<td>${pd.name}</td><td>${item.qty}</td><td>$${pd.price * item.qty}</td>
            <td><button class="btn small remove" data-id="${item.id}">إزالة</button></td>`;
          cartBody.appendChild(row);
          total += pd.price * item.qty;
        });
        document.getElementById('cartTotal').textContent = 'الإجمالي: $' + total;
        // إزالة عنصر
        document.querySelectorAll('.remove').forEach(r=>{
          r.addEventListener('click', function(){
            const id = this.dataset.id;
            let cart = JSON.parse(localStorage.getItem('bm_cart') || '[]');
            cart = cart.filter(i=>i.id !== id);
            localStorage.setItem('bm_cart', JSON.stringify(cart));
            location.reload();
          });
        });
        document.getElementById('checkoutBtn').addEventListener('click', function(){
          alert('✅ تم استلام طلبك                                                                            (شكرًا لاختيارك B.M Store. طلبك قيد المعالجة وسيصلك قريبًا. 🚀)');
        });
      }
    }
  
    // Contact form simple handler
    const contactForm = document.getElementById('contactForm');
    if (contactForm){
      contactForm.addEventListener('submit', function(e){
        e.preventDefault();
        alert('تم استلام رسالتك .');
        contactForm.reset();
      });
    }
  });
  