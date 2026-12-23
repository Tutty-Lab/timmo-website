// Dùng chung cho trang chính, trang đặt lịch và trang tích điểm. Mỗi trang gọi batDau() sau khi dựng xong phần của mình.
const $=id=>document.getElementById(id), calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const dong=n=>{n=Math.round(n*100)/100;return n.toLocaleString('de-DE',{minimumFractionDigits:n%1?2:0})+'đ'};
const fill=r=>r.style.setProperty('--p',(r.value-r.min)/(r.max-r.min)*100+'%');

/* Video mở ngay trên trang: nút có data-phim="mã" */
function moPhim(ma,ten){
  let d=$('phimto');
  if(!d){d=document.createElement('dialog');d.id='phimto';d.innerHTML='<div class="dh"><b></b><button type="button">Đóng</button></div><video controls playsinline preload="metadata"></video><div class="df"><a href="#thu">Thử 1 tháng miễn phí</a></div>';document.body.append(d);
    d.querySelector('button').onclick=()=>d.close();d.onclick=e=>{if(e.target===d||e.target.closest('a[href="#thu"]'))d.close()};d.onclose=()=>{const v=d.querySelector('video');v.pause();v.removeAttribute('src');v.load()}}
  document.querySelectorAll('video').forEach(v=>v.pause());const v=d.querySelector('video');d.querySelector('b').textContent=ten;v.poster=`bia/${ma}.webp`;v.src=`video/${ma}.mp4`;d.showModal();v.play().catch(()=>{});
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-phim]');if(b)moPhim(b.dataset.phim,b.querySelector('span').textContent)});

function batDau(){
/* Kéo tới đâu chữ sáng tới đó */
if(!calm&&'IntersectionObserver' in window){document.documentElement.classList.add('js');const io=new IntersectionObserver(l=>l.forEach(e=>{if(e.isIntersecting){e.target.classList.add('seen');io.unobserve(e.target)}}),{rootMargin:'0px 0px -18% 0px'});document.querySelectorAll('.say,.chat>div').forEach(e=>io.observe(e))}

/* Nút dưới đáy điện thoại chỉ hiện khi không thấy nút nào khác */
let tick=0;const mark=()=>{tick=0;document.body.classList.toggle('run',scrollY>8);$('dock').classList.toggle('up',$('cta').getBoundingClientRect().bottom<0&&$('thu').getBoundingClientRect().top>innerHeight*.6)};
addEventListener('scroll',()=>{tick=tick||requestAnimationFrame(mark)},{passive:true});mark();

/* Gửi số cho Timmo: cùng địa chỉ trang này, máy chủ lưu lại (worker.mjs) */
document.querySelectorAll('form.ask').forEach(f=>f.onsubmit=async e=>{
  e.preventDefault();const b=f.querySelector('button'),say=t=>f.nextElementSibling.textContent=t;if(b.disabled)return;
  b.disabled=true;say('Đang gửi…');
  try{
    const r=await fetch('/',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...Object.fromEntries(new FormData(f)),product:f.dataset.product||'Thử 1 tháng'}),signal:AbortSignal.timeout(12000)}), d=await r.json().catch(()=>({}));
    if(r.ok&&d.saved){f.reset();say('Timmo nhận được số rồi, sẽ gọi lại cho bạn.')}
    else say(r.status===400?'Số điện thoại chưa đúng, bạn xem lại giúp.':r.status===429?'Bạn gửi hơi nhiều lần. Đợi một phút rồi gửi lại nhé.':'Chưa gửi được. Bạn gọi giúp +84 387 803 007 nhé.');
  }catch{say('Chưa gửi được. Bạn gọi giúp +84 387 803 007 nhé.')}
  b.disabled=false;
});
}
