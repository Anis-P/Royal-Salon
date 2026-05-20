
// Mobile menu
document.addEventListener('DOMContentLoaded',()=>{
  const btn=document.querySelector('.menu-btn');
  const links=document.querySelector('.nav-links');
  if(btn&&links){btn.addEventListener('click',()=>links.classList.toggle('open'))}

  // Reveal on scroll
  const io=new IntersectionObserver((entries)=>{
    entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})
  },{threshold:.12});
  document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

  // Counters
  const counters=document.querySelectorAll('[data-count]');
  const co=new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(!e.isIntersecting) return;
      const el=e.target; const target=+el.dataset.count; const dur=1600; const start=performance.now();
      const tick=(t)=>{const p=Math.min(1,(t-start)/dur); el.textContent=Math.floor(target*(1-Math.pow(1-p,3))); if(p<1) requestAnimationFrame(tick); else el.textContent=target+(el.dataset.suffix||'')};
      requestAnimationFrame(tick); co.unobserve(el);
    })
  },{threshold:.4});
  counters.forEach(c=>co.observe(c));

  // Booking form -> Formspree
  const form=document.querySelector('form[data-formspree]');
  if(form){
    form.addEventListener('submit', async (ev)=>{
      ev.preventDefault();
      const action=form.getAttribute('data-formspree');
      const msg=form.querySelector('.success-msg');
      try{
        const res=await fetch(action,{method:'POST',body:new FormData(form),headers:{'Accept':'application/json'}});
        if(res.ok){form.reset();if(msg){msg.textContent='Thank you! Your booking request has been sent. We will contact you shortly.';msg.classList.add('show')}}
        else{if(msg){msg.textContent='Something went wrong. Please call us at 9769365304.';msg.classList.add('show')}}
      }catch(err){
        if(msg){msg.textContent='Network error. Please WhatsApp us at 9769365304.';msg.classList.add('show')}
      }
    });
  }
});
