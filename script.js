document.addEventListener('DOMContentLoaded',()=>{
  // set year
  const y=document.getElementById('year');if(y) y.textContent=new Date().getFullYear();

  // mobile nav toggle
  const nav=document.getElementById('nav');const btn=document.getElementById('navToggle');
  btn.addEventListener('click',()=>{nav.style.display = nav.style.display === 'flex' ? 'none' : 'flex'});

  // smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click',e=>{
      const href=a.getAttribute('href');
      if(href.length>1 && document.querySelector(href)){
        e.preventDefault();
        document.querySelector(href).scrollIntoView({behavior:'smooth',block:'start'});
        // close nav on mobile
        if(window.innerWidth<720) nav.style.display='none';
      }
    })
  })

  // reveal on scroll
  const io=new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting) e.target.classList.add('visible');
    })
  },{threshold:0.12});
  document.querySelectorAll('.section, .project-card, .skill-card, .mini-card').forEach(el=>{el.classList.add('reveal');io.observe(el)});
});
