(function(){
"use strict";
function $(id){return document.getElementById(id)}
function copyText(text,el){
  function done(){if(el){var o=el.textContent;el.textContent='Copied ✓';setTimeout(function(){el.textContent=o},1600)}}
  if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(text).then(done,function(){fallback()})}
  else fallback();
  function fallback(){var t=document.createElement('textarea');t.value=text;document.body.appendChild(t);t.select();try{document.execCommand('copy')}catch(e){}t.remove();done()}
}
function pick(a){return a[Math.floor(Math.random()*a.length)]}

/* ---------- Bio Generator ---------- */
var bioBtn=$('bioGenerate');
if(bioBtn){
  var T={
    professional:["{k} | Building, learning, delivering.","{k}. Focused on quality work and honest results.","{k} — let's connect and grow together.","{k} | Open to new opportunities and collaborations."],
    friendly:["Hey, I'm into {k} ☕ Say hello!","{k} and probably smiling about it 😊","Life's better with {k} and good people.","{k} | Here for friends, family and good vibes."],
    creative:["✨ {k} — turning ideas into something real.","{k}. Dreamer by night, doer by day.","Creating, exploring, becoming. {k}.","{k} | Colour outside the lines."],
    minimal:["{k}.","{k} — less, but better.","{k} | Simple life, clear goals."],
    business:["{k} | Helping brands grow online. DM for work.","{k}. Your growth partner — message me to start.","{k} | Services, support and results. Let's talk."]
  };
  function generate(){
    var style=$('bioStyle').value;
    var kw=$('bioKeywords').value.trim()||pick(["Passionate about life","Coffee first","Always learning","Making every day count"]);
    var pool=T[style].slice(),out=[];
    while(pool.length&&out.length<4){
      var i=Math.floor(Math.random()*pool.length);
      out.push(pool.splice(i,1)[0].replace('{k}',kw));
    }
    var box=$('bioResults');box.innerHTML='';
    out.forEach(function(bio){
      var d=document.createElement('div');d.className='result-item';
      var p=document.createElement('p');p.textContent=bio;
      var b=document.createElement('button');b.className='btn';b.textContent='Copy';
      b.addEventListener('click',function(){copyText(bio,b)});
      d.appendChild(p);d.appendChild(b);box.appendChild(d);
    });
  }
  bioBtn.addEventListener('click',generate);
  $('bioRegen').addEventListener('click',generate);
  generate();
}

/* ---------- Post Formatter (Unicode) ---------- */
var fmtIn=$('fmtInput');
if(fmtIn){
  var MAPS={
    bold:[0x1D400,0x1D41A,0x1D7CE],italic:[0x1D434,0x1D44E,null],
    boldItalic:[0x1D468,0x1D482,null],script:[0x1D49C,0x1D4B6,null],
    fraktur:[0x1D504,0x1D51E,null],monospace:[0x1D670,0x1D68A,0x1D7F6],
    double:[0x1D538,0x1D552,0x1D7D8],sansBold:[0x1D5D4,0x1D5EE,0x1D7EC]
  };
  var EXC={
    fraktur:{0x43:0x212D,0x48:0x210C,0x49:0x2111,0x52:0x211C,0x5A:0x2128},
    script:{0x65:0x212F,0x67:0x210A,0x6F:0x2134,0x42:0x212C,0x45:0x2130,0x46:0x2131,0x4C:0x2112,0x4D:0x2133},
    double:{0x50:0x2119,0x51:0x211A,0x4E:0x2115,0x52:0x211D,0x5A:0x2124,0x43:0x2102,0x48:0x210D}
  };
  function convert(text,style){
    var m=MAPS[style],out='';
    for(var ch of text){
      var c=ch.codePointAt(0);
      if(c>=65&&c<=90)out+=String.fromCodePoint(EXC[style]&&EXC[style][c]?EXC[style][c]:m[0]+c-65);
      else if(c>=97&&c<=122)out+=String.fromCodePoint(c===0x68&&style==='italic'?0x210E:(EXC[style]&&EXC[style][c]?EXC[style][c]:m[1]+c-97));
      else if(c>=48&&c<=57&&m[2])out+=String.fromCodePoint(m[2]+c-48);
      else out+=ch;
    }
    return out;
  }
  function update(){
    $('fmtOutput').value=convert(fmtIn.value,$('fmtStyle').value);
    $('fmtCount').textContent=[...fmtIn.value].length;
  }
  fmtIn.addEventListener('input',update);
  $('fmtStyle').addEventListener('change',update);
  $('fmtCopy').addEventListener('click',function(){
    copyText($('fmtOutput').value,this);
    $('fmtStatus').textContent='Formatted text copied — paste it into your Facebook post.';
  });
  update();
}

/* ---------- Hashtag Generator ---------- */
var tagBtn=$('tagGenerate');
if(tagBtn){
  var CATS={
    general:["trending","viral","explore","follow","like","share","community","daily","instagood","photooftheday"],
    business:["smallbusiness","entrepreneur","marketing","branding","businesstips","startup","digitalmarketing","success","growth","networking"],
    travel:["travel","wanderlust","travelgram","adventure","explore","vacation","travelphotography","nature","roadtrip","holiday"],
    food:["foodie","foodlover","instafood","yummy","delicious","homemade","foodphotography","cooking","recipe","tasty"],
    fitness:["fitness","gym","workout","health","fitlife","training","motivation","healthy","exercise","strong"],
    fashion:["fashion","style","ootd","beauty","fashionista","trendy","outfit","makeup","glam","lookbook"],
    photography:["photography","photooftheday","photographer","naturephotography","portrait","landscape","camera","shots","visuals","capture"],
    motivation:["motivation","inspiration","mindset","success","goals","positivevibes","nevergiveup","believe","dreambig","grind"]
  };
  var current=[];
  function slug(s){return s.toLowerCase().replace(/[^a-z0-9\s]/g,'').trim().split(/\s+/).filter(Boolean).join('')}
  function generate(){
    var kw=slug($('tagKeyword').value);
    var tags=[];
    if(kw){tags.push(kw);tags.push(kw+'life');tags.push(kw+'community')}
    CATS[$('tagCategory').value].forEach(function(t){tags.push(t)});
    var seen={},uniq=[];
    tags.forEach(function(t){if(t&&!seen[t]){seen[t]=1;uniq.push('#'+t)}});
    current=uniq.slice(0,15);
    var box=$('tagResults');box.innerHTML='';
    var cloud=document.createElement('div');cloud.className='tag-cloud';
    current.forEach(function(t){
      var b=document.createElement('button');b.className='tag';b.textContent=t;b.title='Copy '+t;
      b.addEventListener('click',function(){copyText(t,null);$('tagStatus').textContent=t+' copied.'});
      cloud.appendChild(b);
    });
    box.appendChild(cloud);
    $('tagStatus').textContent=current.length+' hashtags generated. Click any tag to copy it, or copy all.';
  }
  tagBtn.addEventListener('click',generate);
  $('tagCopyAll').addEventListener('click',function(){
    if(!current.length)generate();
    copyText(current.join(' '),this);
    $('tagStatus').textContent='All hashtags copied.';
  });
  generate();
}

/* ---------- Image resizers (canvas) ---------- */
function makeResizer(cfg){
  var file=$(cfg.file),canvas=$(cfg.canvas),zoom=$(cfg.zoom),dl=$(cfg.download),
      status=$(cfg.status),drop=$(cfg.drop);
  if(!file||!canvas)return;
  var ctx=canvas.getContext('2d'),img=null,scale=1,ox=0,oy=0,drag=null;
  function baseScale(){return Math.max(canvas.width/img.width,canvas.height/img.height)}
  function draw(){
    ctx.fillStyle=cfg.bg?$(cfg.bg).value:'#ffffff';
    ctx.fillRect(0,0,canvas.width,canvas.height);
    if(!img){
      ctx.fillStyle='#8aa0b5';ctx.font='600 '+(canvas.width/22)+'px sans-serif';
      ctx.textAlign='center';ctx.fillText('Upload an image to preview',canvas.width/2,canvas.height/2);
      return;
    }
    var s=baseScale()*scale,w=img.width*s,h=img.height*s;
    ox=Math.min(0,Math.max(canvas.width-w,ox));
    oy=Math.min(0,Math.max(canvas.height-h,oy));
    ctx.drawImage(img,ox,oy,w,h);
  }
  function load(f){
    if(!f)return;
    if(!/^image\//.test(f.type)){status.textContent='Please choose an image file (JPG or PNG).';return}
    var url=URL.createObjectURL(f),im=new Image();
    im.onload=function(){
      img=im;scale=1;zoom.value=1;
      var s=baseScale();ox=(canvas.width-img.width*s)/2;oy=(canvas.height-img.height*s)/2;
      dl.disabled=false;draw();
      status.textContent='Image loaded ('+im.width+'×'+im.height+'). Drag to position, then download.';
      URL.revokeObjectURL(url);
    };
    im.onerror=function(){status.textContent='That image could not be read. Try a JPG or PNG.'};
    im.src=url;
  }
  file.addEventListener('change',function(){load(file.files[0])});
  ['dragover','dragleave','drop'].forEach(function(ev){
    drop.addEventListener(ev,function(e){
      e.preventDefault();
      drop.classList.toggle('over',ev==='dragover');
      if(ev==='drop')load(e.dataTransfer.files[0]);
    });
  });
  zoom.addEventListener('input',function(){
    if(!img)return;
    var old=baseScale()*scale;scale=parseFloat(zoom.value);
    var s=baseScale()*scale,cx=canvas.width/2,cy=canvas.height/2;
    ox=cx-(cx-ox)*(s/old);oy=cy-(cy-oy)*(s/old);draw();
  });
  if(cfg.bg)$(cfg.bg).addEventListener('change',draw);
  function pos(e){
    var r=canvas.getBoundingClientRect(),p=e.touches?e.touches[0]:e;
    return{x:(p.clientX-r.left)*canvas.width/r.width,y:(p.clientY-r.top)*canvas.height/r.height};
  }
  canvas.addEventListener('pointerdown',function(e){if(img){drag=pos(e);canvas.setPointerCapture(e.pointerId)}});
  canvas.addEventListener('pointermove',function(e){
    if(!drag)return;var p=pos(e);ox+=p.x-drag.x;oy+=p.y-drag.y;drag=p;draw();
  });
  canvas.addEventListener('pointerup',function(){drag=null});
  dl.addEventListener('click',function(){
    if(!img)return;
    var a=document.createElement('a');
    a.download=cfg.filename;a.href=canvas.toDataURL('image/png');a.click();
    status.textContent='Downloaded '+cfg.filename+' ('+canvas.width+'×'+canvas.height+').';
  });
  draw();
}
makeResizer({file:'coverFile',canvas:'coverCanvas',zoom:'coverZoom',download:'coverDownload',
  status:'coverStatus',drop:'coverDrop',filename:'facebook-cover-1640x924.png'});
makeResizer({file:'dpFile',canvas:'dpCanvas',zoom:'dpZoom',download:'dpDownload',
  status:'dpStatus',drop:'dpDrop',bg:'dpBg',filename:'facebook-profile-1080x1080.png'});
})();
