const menu = document.querySelector('.menu');
const nav = document.querySelector('#navigation');
const mobile = window.matchMedia('(max-width: 650px)');
function sync(){menu.hidden = !mobile.matches;nav.hidden = mobile.matches;menu.setAttribute('aria-expanded', String(!mobile.matches));}
menu.addEventListener('click',()=>{nav.hidden = !nav.hidden;menu.setAttribute('aria-expanded',String(!nav.hidden));});
mobile.addEventListener('change',sync);sync();
