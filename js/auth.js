/* js/auth.js */
/* تحقق بسيط للـ login/register بدون backend - مجرد محاكاة */

document.addEventListener('DOMContentLoaded', function(){
  const registerForm = document.getElementById('registerForm');
  if (registerForm){
    registerForm.addEventListener('submit', function(e){
      e.preventDefault();
      const name = document.getElementById('regName').value.trim();
      const email = document.getElementById('regEmail').value.trim();
      const pass = document.getElementById('regPass').value;
      const pass2 = document.getElementById('regPass2').value;
      const err = document.getElementById('regError');

      if (!name || !email || !pass) {
        err.style.display='block'; err.textContent='الرجاء تعبئة كل الحقول.'; return;
      }
      if (pass !== pass2) {
        err.style.display='block'; err.textContent='كلمتا المرور غير متطابقتين.'; return;
      }

      const users = JSON.parse(localStorage.getItem('bm_users') || '[]');
      if (users.find(u=>u.email === email)){
        err.style.display='block'; err.textContent='البريد مستخدم من قبل.'; return;
      }
      users.push({name, email, pass});
      localStorage.setItem('bm_users', JSON.stringify(users));
      alert('تم إنشاء الحساب . يمكنك الآن تسجيل الدخول.');
      location.href = 'login.html'; // صحيح
    });
  }

  const loginForm = document.getElementById('loginForm');
  if (loginForm){
    loginForm.addEventListener('submit', function(e){
      e.preventDefault();
      const email = document.getElementById('loginEmail').value.trim();
      const pass = document.getElementById('loginPass').value;
      const err = document.getElementById('loginError');
      const users = JSON.parse(localStorage.getItem('bm_users') || '[]');
      const found = users.find(u=>u.email===email && u.pass===pass);
      if (!found){
        err.style.display='block'; err.textContent='خطأ في البريد أو كلمة المرور.';
        return;
      }
      localStorage.setItem('bm_logged', JSON.stringify({email:found.email, name:found.name}));
      alert('تم تسجيل الدخول محلياً.');
      location.href = '../index.html'; // تعديل الرابط ليتوافق مع مكان index.html
    });
  }
});
