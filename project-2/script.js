const button=document.querySelector('.menu-toggle');const nav=document.querySelector('.nav-links');
button.addEventListener('click',()=>{const open=nav.classList.toggle('open');button.setAttribute('aria-expanded',open)});
document.querySelectorAll('.nav-links a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');button.setAttribute('aria-expanded','false')}));
document.getElementById('year').textContent=new Date().getFullYear();
