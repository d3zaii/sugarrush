/* Mobile media and navigation safeguards */
(function(){
 if(!window.matchMedia||!window.matchMedia('(max-width:820px)').matches)return;
 document.documentElement.classList.add('mobile-layout');
 /* Re-apply after the page's later inline styles so mobile rules win the cascade. */
 var mobileStyle=document.createElement('link');mobileStyle.rel='stylesheet';mobileStyle.href='/mobile.css';document.head.appendChild(mobileStyle);
 var priority=[document.querySelector('nav img'),document.querySelector('#splash img'),document.querySelector('.collage img'),document.querySelector('.st-img.on')];
 document.querySelectorAll('img').forEach(function(img){img.decoding='async'});
 priority.forEach(function(img){if(img){img.loading='eager';img.decoding='async'}});
 document.querySelectorAll('.vframe video').forEach(function(video){video.pause();video.removeAttribute('autoplay');video.preload='none'});
 var burger=document.querySelector('.burger'),links=document.querySelector('nav .links');
 if(burger&&links){
  burger.setAttribute('aria-expanded','false');
  burger.addEventListener('click',function(){burger.setAttribute('aria-expanded',links.classList.contains('open')?'true':'false')});
  links.addEventListener('click',function(){burger.setAttribute('aria-expanded','false')});
  document.addEventListener('keydown',function(event){if(event.key==='Escape'){links.classList.remove('open');burger.setAttribute('aria-expanded','false')}});
 }
})();
