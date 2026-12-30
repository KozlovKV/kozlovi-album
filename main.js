const $=id=>document.getElementById(id)
for(let x=10;x<400;x+=20){
 const y=9+26*(1-((x-200)/205)**2)
 $('lights').innerHTML+='<circle cx="'+x+'" cy="'+y+'" r="2.3"/>'
}
for(let n=0;n<100;n++){
 const dot=document.createElement('i')
 dot.textContent=n%7?'·':'✦'
 dot.style.cssText='left:'+Math.random()*99+'%;top:'+Math.random()*98+'%;font-size:'+(7+Math.random()*13)+'px;animation-delay:-'+Math.random()*4+'s'
 $('sky').append(dot)
}
function show(id){
 document.querySelectorAll('section').forEach(el=>el.hidden=el.id!==id)
 scrollTo(0,0)
}
const frames=[
 [0,53,'Мам, пап, Дим…'],
 [3,54,'Помните, как мы гуляли?'],
 [5.4,52,'Сначала в рамку встали вы.'],
 [7.8,56,'Потом мы с Димой.'],
 [10.2,39,'А тут мы уже впятером.'],
 [12.6,60,'Пятый опять без куртки.'],
 [15,38,'Мы примеряли ботинки…'],
 [17.4,51,'…поднимали тяжести…'],
 [19.8,43,'…и даже двигали мебель.'],
 [22.2,37,'Кто-то готовился нырнуть.'],
 [24.6,41,'Кто-то и так хорошо отдыхал.'],
 [27.6,59,'А чтобы собраться всем вместе…'],
 [28.8,57,'А чтобы собраться всем вместе…'],
 [30,35,'…хватало нашей прихожей.'],
 [32.4,62,'Я кое-что написал каждому из вас.']
]
const music=$('song'),stage=$('stage')
let current=-1,raf,elapsed=0,base,playing=false
function prepare(){
 if(stage.children.length)return
 for(const [,id,alt] of frames){
 const img=new Image()
 img.src='p/'+id+'.webp'
 img.alt=alt
 img.className='shot'
 stage.append(img)
 }
}
function tick(){
 if(!playing)return
 elapsed=(performance.now()-base)/1000
 if(elapsed>=36)return openLetters()
 let j=0
 while(frames[j+1]?.[0]<=elapsed)j++
 if(current!==j){
 if(current>=0)stage.children[current].classList.remove('on')
 const img=stage.children[j]
 img.className='shot on'+(frames[j][1]===43?' spin':'')+(j>=11?' fast':'')
 $('caption').textContent=frames[j][2]
 current=j
 }
 $('fill').style.transform='scaleX('+elapsed/36+')'
 raf=requestAnimationFrame(tick)
}
function run(){
 base=performance.now()-elapsed*1000
 playing=true
 $('pause').textContent='Ⅱ Пауза'
 music.play().catch(()=>{if(playing)$('sound').textContent='Включить звук'})
 stage.getAnimations({subtree:true}).forEach(a=>a.play())
 tick()
}
function pause(){
 playing=false
 cancelAnimationFrame(raf)
 music.pause()
 $('pause').textContent='▶ Дальше'
 stage.getAnimations({subtree:true}).forEach(a=>a.pause())
}
function start(){
 prepare()
 elapsed=0
 music.currentTime=0
 show('film')
 run()
}
$('pause').onclick=()=>playing?pause():run()
$('sound').onclick=()=>{
 if(music.paused&&playing){music.currentTime=elapsed;music.muted=false;music.play().catch(()=>{})}
 else music.muted=!music.muted
 $('sound').textContent=music.muted?'Включить звук':'Выключить звук'
}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&playing)pause()})
const letters=[
 ['Маме','Мам,',[58,38,55,33,40,47,37,50,49],'мама Таня','Кажется, скоро в Омске мы будем встречать твоих знакомых на каждой улице. Желаю тебе в новом году побольше встреч, после которых хочется сразу взяться за дело и идти к новым вершинам в любом деле.'],
 ['Папе','Пап,',[61,44,43,51,46,42,45,50,52],'папа Слава','В Якутии у тебя собралась целая группа желающих научиться массажу. Я тобой горжусь! Здорово, что за Уралом так высоко ценят твой профессионализм. Желаю тебе и дальше делиться знаниями в самых отдалённых уголках России. А может, в новом году тебя ждут и в самых крупных её городах!'],
 ['Диме','Дим,',[36,64,48,65,34,37,56,39,67],'Дима','Ты уже в средней школе, а я как раз закончил универ. Так что если нужна помощь с домашкой, у меня теперь даже диплом есть. Правда, по русскому лучше перепроверить. Желаю тебе найти в школе любимый предмет и друзей, с которыми будет что вспомнить.'],
 ['Мурке','Мурка,',[41,66,63],'Мурка','Спасибо, что грела нам кресло. Желаю тебе, чтобы в новом году никто не занимал твоё место. А если уж занял, смело ложись сверху.']
]
let person=0,index=0
const nav=document.querySelector('nav')
letters.forEach(([label],i)=>{
 const btn=document.createElement('button')
 btn.textContent=label
 btn.onclick=()=>openLetters(i)
 nav.append(btn)
})
function change(step){
 const list=letters[person][2]
 index=(index+step+list.length)%list.length
 $('photo').src='p/'+list[index]+'.webp'
 $('photo').alt=letters[person][3]+' · '+(index+1)
 $('counter').hidden=list.length===1
 $('frame').disabled=list.length===1
 $('counter').textContent=(index+1)+' / '+list.length
}
function openLetters(i=0){
 pause()
 person=i
 index=0
 show('letters')
 Array.from(nav.children).forEach((el,k)=>el.classList.toggle('active',i===k))
 $('heading').textContent=letters[i][1]
 $('note').textContent=letters[i][4]
 $('next').textContent=(letters[i+1]?.[0]||'Всем вместе')+' →'
 change(0)
}
$('prevPhoto').onclick=()=>change(-1)
$('nextPhoto').onclick=()=>change(1)
document.addEventListener('keydown',e=>{
 if($('letters').hidden||e.altKey||e.ctrlKey||e.metaKey)return
 if(e.key==='ArrowLeft')change(-1)
 if(e.key==='ArrowRight')change(1)
})
let x
$('frame').ontouchstart=e=>x=e.touches[0].clientX
$('frame').ontouchend=e=>{
 const dx=e.changedTouches[0].clientX-x
 if(Math.abs(dx)>40){if(e.cancelable)e.preventDefault();change(dx<0?1:-1)}
}
$('frame').onclick=()=>change(1)
$('next').onclick=()=>person===3?show('end'):openLetters(person+1)
$('last').onclick=()=>show('end')
$('back').onclick=()=>openLetters(person)
$('direct').onclick=$('skip').onclick=()=>openLetters()
$('start').onclick=$('again').onclick=$('replay').onclick=start
window.addEventListener('load',prepare)
