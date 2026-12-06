/* BEN — theme, info toggle, nav, copy email, form, share, lightbox. No libraries. */
(function(){
  var root=document.documentElement;
  /* theme */
  var savedTheme=null; try{savedTheme=localStorage.getItem("ben-theme");}catch(e){}
  if(savedTheme==="dark"||savedTheme==="light"){root.setAttribute("data-theme",savedTheme);}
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
      var email=(window.BEN&&window.BEN.email)||"your-email@example.com";
      var done=function(msg){var el=document.querySelector("[data-copy-status]");if(el){el.textContent=msg;}};
      if(navigator.clipboard&&navigator.clipboard.writeText){
        navigator.clipboard.writeText(email).then(function(){done("Email copied: "+email+" (placeholder — replace with your real email)");},function(){done("Copy failed — email is: "+email);});
      }else{
        var ta=document.createElement("textarea");ta.value=email;document.body.appendChild(ta);ta.select();
        try{document.execCommand("copy");done("Email copied: "+email+" (placeholder)");}catch(e){done("Copy failed — email is: "+email);}
        document.body.removeChild(ta);
      }
    });
  });
  /* contact form -> mailto (no backend) */
  var form=document.querySelector("[data-contact-form]");
  if(form){
    form.addEventListener("submit",function(ev){
      ev.preventDefault();
      var name=form.querySelector("[name=name]").value.trim();
      var email=form.querySelector("[name=email]").value.trim();
      var msg=form.querySelector("[name=message]").value.trim();
      var out=document.querySelector("[data-form-msg]");
      function fail(t){if(out){out.textContent=t;out.className="form-msg error";}}
      if(!name||!email||!msg){fail("Please fill in your name, email and message.");return;}
      if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){fail("Please enter a valid email address.");return;}
      var to=(window.BEN&&window.BEN.email)||"your-email@example.com";
      var subject="Portfolio contact from "+name;
      var body="Name: "+name+"\nEmail: "+email+"\n\n"+msg;
      window.location.href="mailto:"+to+"?subject="+encodeURIComponent(subject)+"&body="+encodeURIComponent(body);
      if(out){out.textContent="Thanks — your email app should open with this message ready to send. This site has no backend, so nothing was stored here.";out.className="form-msg";}
      form.reset();
    });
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
      var url=(window.BEN&&window.BEN.siteUrl)||"https://prog-ben.github.io/portfolio/";
      if(navigator.share){navigator.share({title:"Ben — digital profile",url:url}).catch(function(){});}
      else if(navigator.clipboard){navigator.clipboard.writeText(url).then(function(){qrShare.textContent="Link copied";},function(){});}
    });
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
  /* year */
  document.querySelectorAll("[data-year]").forEach(function(el){el.textContent=new Date().getFullYear();});
})();
