/* North Castle Historical Society website: builds the pages from config.js.
   Volunteers: you should not need to change this file. Edit config.js instead. */
(function(){
  var L = SITE.links;
  L.phoneTel = 'tel:' + SITE.phone.replace(/[^0-9]/g,'');
  L.emailTo  = 'mailto:' + SITE.email;
  function photo(k){ return SITE.photos[k] || k; }
  document.querySelectorAll('[data-photo]').forEach(function(el){ el.src = photo(el.getAttribute('data-photo')); });
  function url(k){ if(!k) return ''; return L[k] || k; }
  function isExt(u){ return /^https?:/.test(u); }
  function esc(s){ var d=document.createElement('div'); d.textContent=s==null?'':String(s); return d.innerHTML; }
  function get(path){ return path.split('.').reduce(function(o,k){return o&&o[k];}, SITE); }
  function a(link, label, cls){ var u=url(link); var ext=isExt(u); return '<a class="'+(cls||'btn-o')+(ext?' ext':'')+'" href="'+esc(u)+'"'+(ext?' target="_blank" rel="noopener"':'')+'>'+esc(label)+'</a>'; }

  // fill simple text + links
  document.querySelectorAll('[data-cfg]').forEach(function(el){ el.textContent = get(el.getAttribute('data-cfg')); });
  document.querySelectorAll('[data-cfg-href]').forEach(function(el){ el.setAttribute('href', url(el.getAttribute('data-cfg-href'))); });

  // note
  document.getElementById('note-body').innerHTML = SITE.note.paragraphs.map(function(p){return '<p>'+esc(p)+'</p>';}).join('') + '<div class="sig">'+esc(SITE.note.signedBy)+'</div>';

  // events
  var M=['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'];
  function md(e){ if(e.date){var p=e.date.split('-');return [M[+p[1]-1],String(+p[2])];} return [e.mon||'',e.day||'']; }
  var today=new Date(); today.setHours(0,0,0,0);
  function past(e){ return e.date && new Date(e.date+'T23:59:59') < today; }
  function row(e){ var x=md(e); return '<article class="ev"><div class="dt"><div class="m">'+esc(x[0])+'</div><div class="d">'+esc(x[1])+'</div></div><div class="body"><h3>'+esc(e.title)+'</h3><p>'+esc(e.desc)+'</p><p class="when">'+esc(e.when)+', '+esc(e.where)+'</p></div>'+(e.link?'<div class="act">'+a(e.link,e.button||'Details')+'</div>':'')+'</article>'; }
  function card(e){ var x=md(e); return '<a class="evcard" href="#events" data-go="events"><div class="dt"><div class="m">'+esc(x[0])+'</div><div class="d">'+esc(x[1])+'</div></div><div><h3>'+esc(e.title)+'</h3><p>'+esc(e.when)+'</p></div></a>'; }
  var up=SITE.events.filter(function(e){return !past(e);}).sort(function(a,b){if(!a.date&&!b.date)return 0;if(!a.date)return 1;if(!b.date)return -1;return a.date<b.date?-1:1;});
  var pa=SITE.events.filter(past).sort(function(a,b){return a.date<b.date?1:-1;});
  document.getElementById('ev-upcoming').innerHTML = up.map(row).join('') || '<p class="muted">Nothing scheduled yet. Join the email list below to hear first.</p>';
  document.getElementById('ev-anytime').innerHTML = SITE.anytime.map(row).join('');
  document.getElementById('ev-past').innerHTML = pa.map(row).join('');
  document.getElementById('home-events').innerHTML = up.slice(0,3).map(card).join('');

  // visit
  document.getElementById('visit-facts').innerHTML =
    '<div class="fact"><div class="k">Hours</div><div class="v">'+esc(SITE.hoursShort)+'</div></div>'+
    '<div class="fact"><div class="k">Tours</div><div class="v">Docent-led, about an hour</div></div>'+
    '<div class="fact"><div class="k">Address</div><div class="v">'+esc(SITE.addressFull)+'</div></div>'+
    '<div class="fact"><div class="k">Directions</div><div class="v"><a href="'+esc(L.maps_directions)+'" target="_blank" rel="noopener">Open in Google Maps</a></div></div>';
  document.getElementById('visit-buildings').innerHTML = SITE.buildings.map(function(b){ return '<div class="bldg reveal"><img class="photo" style="--ph:340px" loading="lazy" src="'+esc(photo(b.photo))+'" alt="'+esc(b.name)+'"><div><h3>'+esc(b.name)+'</h3><p>'+esc(b.text)+'</p></div></div>'; }).join('');

  // stories / videos
  function storyCard(s){ var u=url(s.link),ext=isExt(u); return '<a class="cardlink" href="'+esc(u)+'"'+(ext?' target="_blank" rel="noopener"':'')+'><div class="yt '+s.tint+'">'+esc(s.big)+'</div><h3 class="card-h">'+esc(s.title)+(ext?' <span aria-hidden="true" style="font-size:.7em">↗</span>':'')+'</h3><p class="card-p">'+esc(s.text)+'</p></a>'; }
  document.getElementById('home-stories').innerHTML = SITE.stories.map(storyCard).join('');
  document.getElementById('history-stories').innerHTML = SITE.stories.slice(1).map(storyCard).join('');
  document.getElementById('video-list').innerHTML = SITE.videos.map(storyCard).join('');
  function resRow(r){ return '<div class="res"><div class="rb"><h3>'+esc(r.title)+'</h3><p>'+esc(r.text)+'</p></div>'+a(r.link,r.button)+'</div>'; }
  document.getElementById('research-list').innerHTML = SITE.research.map(resRow).join('');
  document.getElementById('rev-list').innerHTML = SITE.revolution.map(resRow).join('');
  document.getElementById('vet-list').innerHTML = SITE.veterans.map(resRow).join('');

  // tiers
  document.getElementById('tiers').innerHTML = SITE.tiers.map(function(t){ return '<div class="tier'+(t.featured?' featured':'')+'"><h3>'+esc(t.name)+'</h3><p>'+esc(t.text)+'</p>'+a('membership',t.button,t.featured?'btn':'btn-o')+'</div>'; }).join('');

  // mail forms: build a pre-filled email
  document.querySelectorAll('.mailform').forEach(function(f){
    f.addEventListener('submit', function(e){
      e.preventDefault();
      var lines=[], seen={};
      f.querySelectorAll('input,textarea,select').forEach(function(i){
        if(!i.name) return;
        if(i.type==='checkbox'){ if(i.checked){ (seen[i.name]=seen[i.name]||[]).push(i.value); } return; }
        if(i.value) lines.push(i.name+': '+i.value);
      });
      Object.keys(seen).forEach(function(k){ lines.push(k+': '+seen[k].join(', ')); });
      location.href = 'mailto:'+SITE.email+'?subject='+encodeURIComponent(f.getAttribute('data-subject'))+'&body='+encodeURIComponent(lines.join('\n'));
    });
  });

  // tabs
  function tabset(attr, panel){ var bs=document.querySelectorAll('['+attr+']'); bs.forEach(function(b){ b.addEventListener('click', function(){ bs.forEach(function(x){ var on=x===b; x.setAttribute('aria-selected',on?'true':'false'); var p=panel(x.getAttribute(attr)); if(p) p.hidden=!on; }); revealNow(); }); }); }
  tabset('data-etab', function(k){ return document.getElementById('ev-'+k); });
  tabset('data-htab', function(k){ return document.querySelector('[data-hpanel="'+k+'"]'); });

  // header height for the sticky story stage
  var hdr=document.getElementById('hdr');
  function setHH(){ document.documentElement.style.setProperty('--hh', hdr.offsetHeight+'px'); }
  setHH(); window.addEventListener('resize', setHH);

  // reveal on scroll
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function(es){ es.forEach(function(en){ if(en.isIntersecting){ en.target.classList.add('seen'); io.unobserve(en.target);} }); }, {rootMargin:'0px 0px -8% 0px'}) : null;
  function revealNow(){ document.querySelectorAll('.reveal:not(.seen)').forEach(function(el){ if(io && el.offsetParent!==null) io.observe(el); else if(!io) el.classList.add('seen'); }); }

  // scroll-driven crossfade story
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var story=document.getElementById('story'), stage=document.getElementById('stage');
  var layers=[].slice.call(stage.querySelectorAll('.layer')), dots=document.getElementById('dots'), cue=document.getElementById('cue');
  dots.innerHTML = layers.map(function(){return '<i></i>';}).join('');
  var dotEls=[].slice.call(dots.children);
  function clamp(v,a,b){return Math.max(a,Math.min(b,v));}
  function tick(){
    if(story.offsetParent===null) return;
    var r=story.getBoundingClientRect(), total=story.offsetHeight-stage.offsetHeight;
    var p = clamp((stage.getBoundingClientRect().top - r.top)/Math.max(total,1),0,1)*(layers.length-1);
    layers.forEach(function(l,i){
      var d=p-i, o=reduce?1:clamp(1-Math.abs(d)*1.35,0,1);
      l.style.opacity=o; l.classList.toggle('on', o>.5);
      var inner=l.querySelector('.in'), bg=l.querySelector('.bg');
      if(!reduce){ inner.style.transform='translate3d(0,'+(-d*70)+'px,0)'; if(bg) bg.style.transform='scale('+(1.04+Math.abs(d)*0.10)+')'; }
    });
    var cur=Math.round(p); dotEls.forEach(function(e,i){e.classList.toggle('on',i===cur);});
    cue.style.opacity = p<0.25 ? 1 : 0;
  }
  var ticking=false;
  window.addEventListener('scroll', function(){ if(!ticking){ ticking=true; requestAnimationFrame(function(){ tick(); ticking=false; }); } }, {passive:true});
  window.addEventListener('resize', tick);

  // views
  var V=['home','visit','events','history','join'];
  function show(v, sid){
    if(V.indexOf(v)<0) v='home';
    document.querySelectorAll('section.view').forEach(function(s){ s.hidden = s.getAttribute('data-view')!==v; });
    document.querySelectorAll('nav.main a[data-go]').forEach(function(x){ if(x.getAttribute('data-go')===v) x.setAttribute('aria-current','page'); else x.removeAttribute('aria-current'); });
    var t=sid&&document.getElementById(sid); if(t) t.scrollIntoView(); else window.scrollTo(0,0);
    revealNow(); tick();
  }
  document.addEventListener('click', function(ev){ var x=ev.target.closest('[data-go]'); if(!x) return; ev.preventDefault(); var v=x.getAttribute('data-go'); try{history.replaceState(null,'','#'+v);}catch(e){} show(v, x.getAttribute('data-scroll')); });
  window.addEventListener('hashchange', function(){ show(location.hash.slice(1)); });
  show(location.hash.slice(1));
})();
