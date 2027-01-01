/* Tap-to-play videos on plain pages (/parents and /our-story). Nothing of the video loads before the first tap.
   <div class="pv" data-src="/api/video/x.mp4?v=1" data-vtt="/video/x.vtt"><button type="button"><img ...></button></div>
   <button data-at="48.9"> anywhere on the page jumps to that second. Captions are already in the picture, so the
   extra caption track is offered in the player's menu but starts switched off. */
(function(){
  var box=document.querySelector(".pv");if(!box)return;var b=box.querySelector("button"),v=null,tries=0,want=0;
  function make(at){
    v=document.createElement("video");v.controls=true;v.playsInline=true;v.setAttribute("playsinline","");v.width=720;v.height=1280;
    v.poster=b.querySelector("img").getAttribute("src");v.setAttribute("aria-label",box.getAttribute("data-name"));
    var t=document.createElement("track");t.kind="captions";t.srclang="en";t.label="English";t.src=box.getAttribute("data-vtt");v.appendChild(t);
    v.src=box.getAttribute("data-src")+(at?"#t="+at:"");
    v.onloadedmetadata=function(){if(want&&Math.abs(v.currentTime-want)>1)v.currentTime=want;want=0};
    /* The connection dropped or a new version of the site went live: ask once more from the same place. */
    v.onerror=function(){if(tries++)return;want=v.currentTime||want;v.src=box.getAttribute("data-src")+"&r="+Date.now();go()};
    v.ontimeupdate=mark;b.replaceWith(v);v.focus({preventScroll:true});
  }
  function go(){var p=v.play();if(p&&p.catch)p.catch(function(){})}
  var ch=[].slice.call(document.querySelectorAll("button[data-at]"));
  function mark(){var n=-1;ch.forEach(function(c){var a=+c.getAttribute("data-at");if(a<=v.currentTime+.05&&a>n)n=a});
    ch.forEach(function(c){if(+c.getAttribute("data-at")===n)c.setAttribute("aria-current","true");else c.removeAttribute("aria-current")})}
  b.onclick=function(){make(0);go()};
  ch.forEach(function(c){c.onclick=function(){var at=+c.getAttribute("data-at");
    if(!v){want=at;make(at)}else if(v.readyState>0)v.currentTime=at;else want=at;go();
    var r=box.getBoundingClientRect();if(r.top<0||r.bottom>innerHeight)box.scrollIntoView({block:"start",behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth"})}});
})();
