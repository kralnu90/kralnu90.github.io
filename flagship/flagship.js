/* Crystal Circuit flagship page: the piece on the track, the Fate Die, the hero spread and the picture viewer. */
(function(){
  var $=function(i){return document.getElementById(i);}, calm=matchMedia("(prefers-reduced-motion:reduce)");

  /* Your piece sits on the track, part way between the stop you've passed and the next one. */
  var track=$("track"), piece=$("piece"), tiles=[].slice.call(track.querySelectorAll("li img")), links=[].slice.call(track.querySelectorAll("a")), stops=[].slice.call(document.querySelectorAll("[data-stop]")), due=false;
  function move(){
    due=false;
    var line=innerHeight*.45, top=stops.map(function(s){return s.getBoundingClientRect().top;}), i=0;
    while(i<top.length-1&&top[i+1]<=line)i++;
    if(innerHeight+scrollY>=document.documentElement.scrollHeight-4)i=top.length-1;
    var f=i<top.length-1?Math.max(0,Math.min(1,(line-top[i])/(top[i+1]-top[i]))):0;
    if(i===0&&scrollY<4)f=0;
    var box=track.getBoundingClientRect(), a=tiles[i].getBoundingClientRect(), b=tiles[Math.min(i+1,tiles.length-1)].getBoundingClientRect();
    var x=a.left+a.width/2+(b.left-a.left)*f-box.left, y=a.top+a.height/2+(b.top-a.top)*f-box.top;
    piece.style.transform="translate("+(x-piece.offsetWidth/2).toFixed(1)+"px,"+(y-piece.offsetHeight*.72).toFixed(1)+"px)";
    links.forEach(function(l,k){if(k===i)l.setAttribute("aria-current","true");else l.removeAttribute("aria-current");});
  }
  function ask(){if(!due){due=true;requestAnimationFrame(move);}}
  addEventListener("scroll",ask,{passive:true});addEventListener("resize",ask);addEventListener("load",ask);if(!piece.complete)piece.addEventListener("load",ask);ask();

  /* The Fate Die: one in twelve each, picked before the tumble starts. */
  var wrap=$("dieWrap"), face=$("dieFace"), say=$("fate-say"), rows=[].slice.call($("fates").children), busy=false;
  var LINES=["Fate stirs: an Easy fight.","Fate smiles: a pouch of K-Buks.","Fate smiles: a card, good for one use.","Fate growls: a Normal fight.","Fate smiles: supplies for the road.","Fate smiles: a healing spring.","Fate bites: a hidden snare.","Fate snarls: a Hard fight.","Fate smiles: a merchant, out here?","Fate smiles: a flash of insight.","Fate smiles: a rare find.","Fate burns: a Deadly fight."];
  function show(k){face.style.backgroundPosition=(k%4)/3*100+"% "+Math.floor(k/4)/4*100+"%";}
  function roll(){
    if(busy)return;busy=true;
    var n=Math.floor(Math.random()*12), t=0;
    rows.forEach(function(r){r.classList.remove("hit");});wrap.dataset.g="wait";say.textContent="";
    function land(){show(n);wrap.dataset.g=rows[n].dataset.g;rows[n].classList.add("hit");say.textContent=LINES[n];wrap.classList.remove("rolling");busy=false;}
    if(calm.matches)return land();
    wrap.classList.add("rolling");
    var spin=setInterval(function(){if(++t>10){clearInterval(spin);land();}else show(12+(t*3)%8);},85);
  }
  $("die").addEventListener("click",roll);$("dieBtn").addEventListener("click",roll);

  /* Heroes: one open at a time on wide screens. On phones every card is open already. */
  var heroes=[].slice.call(document.querySelectorAll(".hero-c")), wide=matchMedia("(min-width:1000px)");
  function open(h){heroes.forEach(function(x){var on=x===h;x.classList.toggle("on",on);x.querySelector("button").setAttribute("aria-expanded",String(on||!wide.matches));});}
  heroes.forEach(function(h){h.querySelector("button").addEventListener("click",function(){open(h);});});
  wide.addEventListener("change",function(){open(document.querySelector(".hero-c.on"));});open(heroes[0]);

  /* Tap a screenshot to see all of it. Without the dialog, the link just opens the picture. */
  var big=$("big"), pic=$("bigI");
  if(big.showModal)document.querySelectorAll(".shot").forEach(function(a){a.addEventListener("click",function(e){if(e.metaKey||e.ctrlKey||e.shiftKey)return;e.preventDefault();pic.src=a.getAttribute("href");pic.alt=a.querySelector("img").alt;big.showModal();});});
  big.addEventListener("click",function(){big.close();});big.addEventListener("close",function(){pic.src="data:,";});
})();
