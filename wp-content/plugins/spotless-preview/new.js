const bold=false;

const $=s=>document.querySelector(s)
const services=[['Residential','Weekly, biweekly or monthly cleaning for your home.',2,28],['Commercial','Cleaning for offices, businesses and shared spaces.',4,3],['Property care','Pre-season cleanups, seasonal openings and closings, and property management.',27,15]]
const extras=[
 ['Home cleaning options','Ask about carpet and upholstery care, window washing, blind cleaning and hard floor care when planning your visits.'],
 ['Business cleaning options','Discuss restroom sanitation, computer rooms, shared spaces and hard floors. We also offer light industrial and special event cleaning.'],
 ['Seasonal services','Planning your return? Ask about pre-season cleaning and opening your property. We also handle general maintenance and closing up at the end of the season.']
]
$('.grid').innerHTML=services.map(([name,desc,a,b],i)=>`<article><a href="#contact" data-i="${i+1}"><img alt="" src="wp-content/plugins/spotless-preview/photos/${bold?b:a}.jpg"><div><h3>${name} <b>↗</b></h3><p>${desc}</p></div></a><details><summary>${extras[i][0]}</summary><p>${extras[i][1]}</p><a href="#contact" data-i="${i+1}">Request an estimate →</a></details></article>`).join('')
const quote=document.querySelector('#contact form.fusion-form-322')
if(quote){
  quote.autocomplete='off'
  quote.insertAdjacentHTML('afterbegin','<strong>Preview only · Nothing is sent or saved.</strong>')
  const subject=quote.querySelector('[name=subject]')
  if(subject){
    const group=subject.closest('.fusion-form-field')||subject.parentElement
    group.hidden=true
    group.insertAdjacentHTML('beforebegin','<label>Property town (optional)<input id="town"></label><label>Service<select id="service"><option>General inquiry</option><option>Residential</option><option>Commercial</option><option>Property care</option></select></label>')
    const service=quote.querySelector('#service'),town=quote.querySelector('#town')
    const sync=()=>subject.value=[service.value,town.value.trim()].filter(Boolean).join(' — ')
    service.onchange=town.oninput=sync
    sync()
    document.querySelectorAll('a[href="#contact"]').forEach(a=>a.onclick=()=>{service.selectedIndex=+(a.dataset.i||0);sync();quote.querySelector('[role=status]').textContent=''})
  }
  const send=quote.querySelector('button[type=submit]')
  if(send){send.classList.add('cta');send.textContent='Preview request →'}
  quote.insertAdjacentHTML('beforeend','<div role="status"></div>')
  quote.onsubmit=e=>{e.preventDefault();quote.querySelector('[role=status]').textContent='Preview complete. Nothing was sent or saved.'}
}
function carousel(selector,items,render){
let i=0,box=$(selector+' .controls')
function change(d){i=(i+d+items.length)%items.length;render(...items[i]);box.querySelector('span').textContent='0'+(i+1)+' / 0'+items.length}
box.firstElementChild.onclick=()=>change(-1);box.lastElementChild.onclick=()=>change(1);change(0)}
carousel('#reviews',[['People comment on how clean the house is after they leave, which is a great compliment.','John S'],['Thank you for taking such good care of us!','Wes Anderson'],['Not only are you the best cleaners, but also want to thank you for your warmth and kindness.','Joanne']],(quote,name)=>$('blockquote').innerHTML='“'+quote+'”<cite>'+name+'</cite>')
const viewer=$('dialog'), pictures=[...document.querySelectorAll('.collection img')]
let current=0
function displayPhoto(n){
 current=(n+pictures.length)%pictures.length
 $('dialog img').src=pictures[current].src
 $('dialog img').alt=pictures[current].alt
 $('#photo-number').textContent=(current+1)+' / '+pictures.length
}
pictures.forEach((img,i)=>img.parentNode.onclick=()=>{displayPhoto(i);viewer.showModal()})
$('#close').onclick=()=>viewer.close()
$('dialog button:first-child').onclick=()=>displayPhoto(current-1)
$('dialog button:last-child').onclick=()=>displayPhoto(current+1)
viewer.onkeydown=e=>{if(e.key==='ArrowLeft')displayPhoto(current-1);if(e.key==='ArrowRight')displayPhoto(current+1)}
const broom=document.querySelector('.grid img[src$="/2.jpg"]')
if(broom){const frame=document.createElement('span');frame.className='broom-frame';broom.replaceWith(frame);frame.append(broom)}
