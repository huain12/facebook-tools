(function(){
var btn=document.getElementById('themeToggle');
if(btn)btn.addEventListener('click',function(){
  var next=document.documentElement.dataset.theme==='dark'?'light':'dark';
  document.documentElement.dataset.theme=next;
  try{localStorage.setItem('fbtools-theme',next)}catch(e){}
});
var search=document.getElementById('toolSearch');
if(search){
  var cards=[].slice.call(document.querySelectorAll('.tool-card'));
  var none=document.getElementById('noResults');
  search.addEventListener('input',function(){
    var q=search.value.trim().toLowerCase(),shown=0;
    cards.forEach(function(c){
      var hit=!q||c.dataset.name.indexOf(q)>-1||c.textContent.toLowerCase().indexOf(q)>-1;
      c.style.display=hit?'':'none'; if(hit)shown++;
    });
    if(none)none.hidden=shown>0;
  });
}
})();
