// script.js — minimal interactive behaviors

// insert current year
document.getElementById('year').innerText = new Date().getFullYear();

// smooth scroll for internal links
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click', function(e){
    const href = this.getAttribute('href');
    if(href.length>1){
      e.preventDefault();
      document.querySelector(href).scrollIntoView({behavior:'smooth', block:'start'});
    }
  });
});

// demo lead form handler (not sending real requests)
document.getElementById('leadForm').addEventListener('submit', function(e){
  e.preventDefault();
  const email = this.email.value.trim();
  if(!email) return alert('Please enter a valid email.');
  // simulate demo behavior: open a sample demo link in new tab
  const demoUrl = 'https://example.com/demo'; // change to your hosted demo or Netlify link
  window.open(demoUrl, '_blank');
  alert('Demo opened in a new tab. Use this link to show the client a live preview.');
});