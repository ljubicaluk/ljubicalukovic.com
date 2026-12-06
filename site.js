(function(){
var d=document.documentElement,b=document.getElementById('lang');
function set(l){d.lang=l;if(b)b.textContent=l==='sr'?'EN':'SR';try{localStorage.setItem('lang',l)}catch(e){}}
var s='en';try{s=localStorage.getItem('lang')||'en'}catch(e){}
set(s==='sr'?'sr':'en');
if(b)b.addEventListener('click',function(){set(d.lang==='sr'?'en':'sr')});
var f=document.getElementById('form');
if(f)f.addEventListener('submit',function(e){
e.preventDefault();
var m=document.getElementById('msg'),sr=d.lang==='sr';
m.textContent=sr?'Šaljem…':'Sending…';
fetch('https://api.web3forms.com/submit',{method:'POST',body:new FormData(f)})
.then(function(r){return r.json()})
.then(function(j){if(!j.success)throw 0;f.reset();m.textContent=sr?'Hvala, poruka je poslata.':'Thank you, your message has been sent.'})
.catch(function(){m.textContent=sr?'Slanje nije uspelo. Pokušajte ponovo kasnije.':'Sending failed. Please try again later.'});
});
})();
