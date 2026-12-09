/* BEN — theme, info toggle, nav, copy email, form, share, lightbox. No libraries. */
(function(){
  var root=document.documentElement;
  /* theme — black theme is the default; a saved choice wins */
  var savedTheme=null; try{savedTheme=localStorage.getItem("ben-theme");}catch(e){}
  if(savedTheme==="dark"||savedTheme==="light"){root.setAttribute("data-theme",savedTheme);}
  else{root.setAttribute("data-theme","dark");}
  function themeLabel(){return root.getAttribute("data-theme")==="dark"?"Light mode":"Dark mode";}
  function applyThemeBtn(btn){if(btn){btn.textContent=themeLabel();btn.setAttribute("aria-label",themeLabel());}}
  document.querySelectorAll("[data-theme-toggle]").forEach(function(btn){
    applyThemeBtn(btn);
    btn.addEventListener("click",function(){
      var next=root.getAttribute("data-theme")==="dark"?"light":"dark";
      root.setAttribute("data-theme",next);
      try{localStorage.setItem("ben-theme",next);}catch(e){}
      document.querySelectorAll("[data-theme-toggle]").forEach(applyThemeBtn);
    });
  });
  /* info on/off */
  var infoOn=true; try{var s=sessionStorage.getItem("ben-info"); if(s==="off")infoOn=false;}catch(e){}
  function applyInfo(){
    document.body.classList.toggle("info-off",!infoOn);
    document.querySelectorAll("[data-info-on]").forEach(function(b){b.setAttribute("aria-pressed",infoOn?"true":"false");});
    document.querySelectorAll("[data-info-off]").forEach(function(b){b.setAttribute("aria-pressed",!infoOn?"true":"false");});
  }
  document.querySelectorAll("[data-info-on]").forEach(function(b){b.addEventListener("click",function(){infoOn=true;try{sessionStorage.setItem("ben-info","on");}catch(e){}applyInfo();});});
  document.querySelectorAll("[data-info-off]").forEach(function(b){b.addEventListener("click",function(){infoOn=false;try{sessionStorage.setItem("ben-info","off");}catch(e){}applyInfo();});});
  applyInfo();
  /* mobile nav */
  var menuBtn=document.querySelector("[data-menu-btn]");
  var navList=document.querySelector("#nav-links");
  if(menuBtn&&navList){
    menuBtn.addEventListener("click",function(){
      var open=navList.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded",open?"true":"false");
    });
    navList.querySelectorAll("a").forEach(function(a){a.addEventListener("click",function(){navList.classList.remove("open");menuBtn.setAttribute("aria-expanded","false");});});
  }
  /* copy email */
  document.querySelectorAll("[data-copy-email]").forEach(function(btn){
    btn.addEventListener("click",function(){
      var email=(window.BEN&&window.BEN.email)||"benjiralahi.dev@gmail.com";
      var done=function(msg){var el=document.querySelector("[data-copy-status]");if(el){el.textContent=msg;}};
      if(navigator.clipboard&&navigator.clipboard.writeText){
        navigator.clipboard.writeText(email).then(function(){done("Email copied: "+email);},function(){done("Copy failed — email is: "+email);});
      }else{
        var ta=document.createElement("textarea");ta.value=email;document.body.appendChild(ta);ta.select();
        try{document.execCommand("copy");done("Email copied: "+email);}catch(e){done("Copy failed — email is: "+email);}
        document.body.removeChild(ta);
      }
    });
  });
  /* contact form -> FormSubmit (delivers to Ben's inbox). Validation only:
     a valid form is left to POST natively to FormSubmit, which emails Ben,
     shows its captcha if needed, then returns here with ?sent=1. */
  var form=document.querySelector("[data-contact-form]");
  if(form){
    form.addEventListener("submit",function(ev){
      var name=form.querySelector("[name=name]").value.trim();
      var email=form.querySelector("[name=email]").value.trim();
      var msg=form.querySelector("[name=message]").value.trim();
      var out=document.querySelector("[data-form-msg]");
      function fail(t){if(out){out.textContent=t;out.className="form-msg error";}}
      if(!name||!email||!msg){ev.preventDefault();fail("Please fill in your name, email and message.");return;}
      if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){ev.preventDefault();fail("Please enter a valid email address.");return;}
    });
    /* success message after FormSubmit redirects back with ?sent=1 */
    try{
      var qs=new URLSearchParams(location.search);
      if(qs.get("sent")==="1"){
        var out2=document.querySelector("[data-form-msg]");
        if(out2){out2.textContent="Thank you — your message was sent.";out2.className="form-msg";}
      }
    }catch(e){}
  }
  /* share */
  document.querySelectorAll("[data-share]").forEach(function(btn){
    btn.addEventListener("click",function(){
      var url=(window.BEN&&window.BEN.siteUrl)||location.href;
      var title=document.title;
      var done=function(msg){var el=document.querySelector("[data-share-status]");if(el){el.textContent=msg;}};
      if(navigator.share){navigator.share({title:title,url:url}).then(function(){done("Shared.");},function(){done("Share cancelled.");});}
      else if(navigator.clipboard){navigator.clipboard.writeText(url).then(function(){done("Link copied: "+url);},function(){done("Copy failed — link is: "+url);});}
      else{done("Link: "+url);}
    });
  });
  /* QR share */
  var qrShare=document.querySelector("[data-qr-share]");
  if(qrShare){
    qrShare.addEventListener("click",function(){
      var url=(window.BEN&&window.BEN.siteUrl)||"https://bencraft-io.github.io/portfolio/";
      if(navigator.share){navigator.share({title:"Ben — digital profile",url:url}).catch(function(){});}
      else if(navigator.clipboard){navigator.clipboard.writeText(url).then(function(){qrShare.textContent="Link copied";},function(){});}
    });
  }
  /* photography gallery — rendered from window.BEN.photos (data.js).
     To add a photo: one line in the photos array. Filters show one
     category at a time; the lightbox binding below runs after this render. */
  var gallery=document.querySelector("[data-gallery]");
  if(gallery&&window.BEN&&Array.isArray(window.BEN.photos)){
    var countEl=document.querySelector("[data-gallery-count]");
    window.BEN.photos.forEach(function(p){
      var fig=document.createElement("figure");
      fig.setAttribute("data-category",p.category);
      var btn=document.createElement("button");
      btn.type="button"; btn.setAttribute("data-lightbox-open","");
      var img=document.createElement("img");
      img.src=p.file; img.alt=p.alt||p.caption||"";
      btn.appendChild(img);
      var cap=document.createElement("figcaption");
      cap.appendChild(document.createTextNode(p.caption+" "));
      var small=document.createElement("small");
      small.textContent=p.tag||p.category;
      cap.appendChild(small);
      fig.appendChild(btn); fig.appendChild(cap);
      gallery.appendChild(fig);
    });
    var filterBtns=document.querySelectorAll("[data-filter]");
    function applyFilter(cat){
      var shown=0;
      gallery.querySelectorAll("figure").forEach(function(fig){
        var match=(cat==="all"||fig.getAttribute("data-category")===cat);
        fig.hidden=!match; if(match)shown++;
      });
      filterBtns.forEach(function(b){b.setAttribute("aria-pressed",b.getAttribute("data-filter")===cat?"true":"false");});
      if(countEl){countEl.textContent=shown+(shown===1?" photo":" photos")+(cat==="all"?"":" in this category");}
    }
    filterBtns.forEach(function(b){
      b.addEventListener("click",function(){applyFilter(b.getAttribute("data-filter"));});
    });
    applyFilter("all");
  }
  /* writing articles — rendered from window.BEN.articles (data.js).
     To add an article: copy writing/article-template.html to
     writing/<slug>.html, fill it in, then add one line to the articles
     array. Filters mirror the photo gallery. Separate from the gallery
     code above (own data attributes), so the two never interfere. */
  var articleList=document.querySelector("[data-articles]");
  if(articleList&&window.BEN&&Array.isArray(window.BEN.articles)){
    var articleCountEl=document.querySelector("[data-article-count]");
    var catLabel={botany:"Botany",tech:"Tech",learning:"Learning"};
    window.BEN.articles.forEach(function(a){
      var card=document.createElement("article");
      card.className="card";
      card.setAttribute("data-category",a.category);
      var badge=document.createElement("span");
      badge.className="badge "+a.category;
      badge.textContent=a.sample?"Sample":(catLabel[a.category]||a.category);
      card.appendChild(badge);
      var h=document.createElement("h3");
      h.textContent=a.title;
      card.appendChild(h);
      var p=document.createElement("p");
      p.textContent=a.excerpt;
      card.appendChild(p);
      var meta=document.createElement("p");
      meta.className="muted small";
      meta.textContent=(a.sample?"Sample entry · not yet published as a finished article":(catLabel[a.category]||a.category)+" · "+(a.date||"Date to be added"));
      card.appendChild(meta);
      var link=document.createElement("a");
      link.href=a.file;
      link.textContent=a.sample?"Read the article template →":"Read the article →";
      card.appendChild(link);
      articleList.appendChild(card);
    });
    var articleFilterBtns=document.querySelectorAll("[data-article-filter]");
    function applyArticleFilter(cat){
      var shown=0;
      articleList.querySelectorAll("article").forEach(function(card){
        var match=(cat==="all"||card.getAttribute("data-category")===cat);
        card.hidden=!match; if(match)shown++;
      });
      articleFilterBtns.forEach(function(b){b.setAttribute("aria-pressed",b.getAttribute("data-article-filter")===cat?"true":"false");});
      if(articleCountEl){articleCountEl.textContent=shown+(shown===1?" article":" articles")+(cat==="all"?"":" in this category");}
    }
    articleFilterBtns.forEach(function(b){
      b.addEventListener("click",function(){applyArticleFilter(b.getAttribute("data-article-filter"));});
    });
    applyArticleFilter("all");
  }
  /* lightbox (photography) */
  var lb=document.querySelector("[data-lightbox]");
  if(lb){
    var lbImg=lb.querySelector("img"), lbCap=lb.querySelector("figcaption");
    document.querySelectorAll("[data-lightbox-open]").forEach(function(btn){
      btn.addEventListener("click",function(){
        var img=btn.querySelector("img");
        lbImg.src=img.src; lbImg.alt=img.alt;
        var cap=btn.parentElement.querySelector("figcaption");
        lbCap.textContent=cap?cap.textContent:"";
        lb.classList.add("open"); lb.setAttribute("aria-hidden","false");
      });
    });
    lb.addEventListener("click",function(){lb.classList.remove("open");lb.setAttribute("aria-hidden","true");});
    document.addEventListener("keydown",function(e){if(e.key==="Escape"){lb.classList.remove("open");lb.setAttribute("aria-hidden","true");}});
  }
  /* background music + spectrum. Music NEVER autoplays with sound on first
     visit — browsers block it. It starts only after the visitor taps Play
     (prompt) or the speaker button. Choice persists in localStorage. */
  var audio=document.getElementById("bg-music");
  var fab=document.querySelector("[data-music-toggle]");
  var prompt=document.querySelector("[data-music-prompt]");
  var hint=document.querySelector("[data-music-hint]");
  var canvas=document.getElementById("spectrum");
  var menuBtn=document.querySelector("[data-music-menu]");
  var menu=document.querySelector("[data-music-menu-list]");
  var reducedMotion=false; try{reducedMotion=window.matchMedia("(prefers-reduced-motion: reduce)").matches;}catch(e){}
  var musicState="off"; /* off | on | muted */
  try{var ms=localStorage.getItem("ben-music"); if(ms==="on"||ms==="muted"||ms==="off")musicState=ms;}catch(e){}
  var actx=null, analyser=null, freqData=null, rafId=null, hintTimer=null;
  function saveMusic(){try{localStorage.setItem("ben-music",musicState);}catch(e){}}
  function ensureAudioGraph(){
    if(actx||!audio)return;
    try{
      var AC=window.AudioContext||window.webkitAudioContext;
      if(!AC)return;
      actx=new AC();
      var src=actx.createMediaElementSource(audio);
      analyser=actx.createAnalyser();
      analyser.fftSize=64;
      analyser.smoothingTimeConstant=0.8;
      freqData=new Uint8Array(analyser.frequencyBinCount);
      src.connect(analyser);
      analyser.connect(actx.destination);
    }catch(e){actx=null;}
  }
  function drawSpectrum(){
    if(!canvas||!analyser||!freqData)return;
    var ctx=canvas.getContext("2d");
    var W=canvas.width,H=canvas.height;
    ctx.clearRect(0,0,W,H);
    /* radial bars around the avatar: radiate outward from just outside
       the photo circle (radius 78 on a 220px canvas) */
    var cx=W/2, cy=H/2, base=78, maxLen=28, bars=48;
    for(var i=0;i<bars;i++){
      var v=freqData[Math.floor(i*freqData.length/bars)]/255;
      var a=(i/bars)*Math.PI*2 - Math.PI/2;
      var len=4+v*maxLen;
      ctx.strokeStyle="rgba(0,200,255,"+(0.35+0.65*v)+")";
      ctx.lineWidth=3;
      ctx.lineCap="round";
      ctx.beginPath();
      ctx.moveTo(cx+Math.cos(a)*base, cy+Math.sin(a)*base);
      ctx.lineTo(cx+Math.cos(a)*(base+len), cy+Math.sin(a)*(base+len));
      ctx.stroke();
    }
  }
  function spectrumLoop(){
    if(!analyser||!audio||audio.paused||audio.muted||reducedMotion)return;
    drawSpectrum();
    rafId=requestAnimationFrame(spectrumLoop);
  }
  function showSpectrum(show){
    if(!canvas)return;
    if(show&&!reducedMotion){canvas.hidden=false; if(rafId)cancelAnimationFrame(rafId); spectrumLoop();}
    else{canvas.hidden=true; if(rafId){cancelAnimationFrame(rafId);rafId=null;}}
  }
  function syncMusicUI(){
    if(!fab||!audio)return;
    var playing=!audio.paused&&!audio.muted;
    fab.setAttribute("aria-pressed",playing?"true":"false");
    fab.setAttribute("aria-label",playing?"Mute background music":(audio.paused?"Play background music":"Unmute background music"));
    var iconOn=fab.querySelector(".icon-on"), iconOff=fab.querySelector(".icon-off");
    if(iconOn)iconOn.style.display=playing?"":"none";
    if(iconOff)iconOff.style.display=playing?"none":"";
    if(menu){menu.querySelectorAll("[data-music-action]").forEach(function(b){if(b.getAttribute("data-music-action")===musicState){b.setAttribute("aria-current","true");}else{b.removeAttribute("aria-current");}});}
    /* circling animation: the spectrum ring spins only while music plays */
    var wrap=document.querySelector(".avatar-wrap");
    if(wrap){wrap.classList.toggle("playing",playing);}
    showSpectrum(playing);
  }
  function showHint(){
    if(!hint)return;
    hint.classList.add("show");
    if(hintTimer)clearTimeout(hintTimer);
    hintTimer=setTimeout(function(){hint.classList.remove("show");},6000);
  }
  function startMusic(){
    if(!audio)return;
    ensureAudioGraph();
    if(actx&&actx.state==="suspended"){actx.resume();}
    audio.muted=false;
    var p=audio.play();
    if(p&&p.catch){p.catch(function(){ /* autoplay blocked: visitor can tap the speaker button */ });}
    musicState="on"; saveMusic();
    syncMusicUI();
  }
  function closeMenu(){if(!menu)return; menu.hidden=true; if(menuBtn)menuBtn.setAttribute("aria-expanded","false");}
  function setMusicState(state){
    if(!audio)return;
    if(state==="on"){startMusic(); showHint();}
    else if(state==="muted"){audio.muted=true; musicState="muted"; saveMusic(); syncMusicUI(); if(hint)hint.classList.remove("show");}
    else if(state==="off"){audio.pause(); audio.muted=false; musicState="off"; saveMusic(); syncMusicUI(); if(hint)hint.classList.remove("show");}
    closeMenu();
  }
  /* dropdown menu beside the avatar speaker button (homepage only) */
  if(menuBtn&&menu){
    menuBtn.addEventListener("click",function(e){
      e.stopPropagation();
      var open=menu.hidden;
      menu.hidden=!open;
      menuBtn.setAttribute("aria-expanded",open?"true":"false");
    });
    menu.querySelectorAll("[data-music-action]").forEach(function(b){
      b.addEventListener("click",function(){setMusicState(b.getAttribute("data-music-action"));});
    });
    document.addEventListener("click",function(e){
      if(menu.hidden)return;
      if(!menu.contains(e.target)&&e.target!==menuBtn)closeMenu();
    });
    document.addEventListener("keydown",function(e){if(e.key==="Escape")closeMenu();});
  }
  if(fab&&audio){
    fab.addEventListener("click",function(){
      if(audio.paused){startMusic(); showHint();}
      else if(audio.muted){audio.muted=false; musicState="on"; saveMusic(); syncMusicUI(); showHint();}
      else{audio.muted=true; musicState="muted"; saveMusic(); syncMusicUI(); if(hint)hint.classList.remove("show");}
    });
    audio.addEventListener("play",function(){ensureAudioGraph(); if(actx&&actx.state==="suspended"){actx.resume();} syncMusicUI();});
    audio.addEventListener("pause",syncMusicUI);
    audio.addEventListener("volumechange",syncMusicUI);
    /* restore the visitor's previous choice */
    if(musicState==="on"){
      audio.muted=false;
      var pr=audio.play();
      if(pr&&pr.catch){pr.catch(function(){ /* autoplay blocked on load; tap the speaker button */ });}
    }else if(musicState==="muted"){
      audio.muted=true;
    }
    syncMusicUI();
  }
  /* first-visit prompt (homepage only — the element exists only there) */
  if(prompt){
    var asked=false; try{asked=localStorage.getItem("ben-music")!==null;}catch(e){}
    if(!asked){prompt.classList.add("show");}
    var playBtn=prompt.querySelector("[data-music-play]");
    var noBtn=prompt.querySelector("[data-music-dismiss]");
    if(playBtn)playBtn.addEventListener("click",function(){prompt.classList.remove("show"); startMusic(); showHint();});
    if(noBtn)noBtn.addEventListener("click",function(){prompt.classList.remove("show"); musicState="off"; saveMusic();});
  }
  /* year */
  document.querySelectorAll("[data-year]").forEach(function(el){el.textContent=new Date().getFullYear();});
})();
