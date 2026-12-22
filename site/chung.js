// Dùng chung cho trang chính, trang đặt lịch và trang tích điểm. Mỗi trang gọi batDau() sau khi dựng xong phần của mình.
const $=id=>document.getElementById(id), calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const eur=n=>n.toLocaleString('de-DE',{minimumFractionDigits:n%1?2:0,maximumFractionDigits:2})+'\u00a0€';
const fill=r=>r.style.setProperty('--p',(r.value-r.min)/(r.max-r.min)*100+'%');

function batDau(){
/* Kéo tới đâu chữ sáng tới đó */
if(!calm&&'IntersectionObserver' in window){document.documentElement.classList.add('js');const io=new IntersectionObserver(l=>l.forEach(e=>{if(e.isIntersecting){e.target.classList.add('seen');io.unobserve(e.target)}}),{rootMargin:'0px 0px -18% 0px'});document.querySelectorAll('.say,.chat>div').forEach(e=>io.observe(e))}

/* Nút dưới đáy điện thoại chỉ hiện khi không thấy nút nào khác */
let tick=0;const mark=()=>{tick=0;document.body.classList.toggle('run',scrollY>8);$('dock').classList.toggle('up',$('cta').getBoundingClientRect().bottom<0&&$('thu').getBoundingClientRect().top>innerHeight*.6)};
addEventListener('scroll',()=>{tick=tick||requestAnimationFrame(mark)},{passive:true});mark();

/* Gửi số cho Timmo: cùng địa chỉ trang này, máy chủ lưu lại (worker.mjs) */
$('ask').onsubmit=async e=>{
  e.preventDefault();const f=e.currentTarget,b=f.querySelector('button'),say=t=>$('asked').textContent=t;if(b.disabled)return;
  b.disabled=true;say('Đang gửi…');
  try{
    const r=await fetch('/',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...Object.fromEntries(new FormData(f)),product:f.dataset.product||'Thử 1 tháng'}),signal:AbortSignal.timeout(12000)}), d=await r.json().catch(()=>({}));
    if(r.ok&&d.saved){f.reset();say('Timmo nhận được số rồi, sẽ gọi lại cho bạn.')}
    else say(r.status===400?'Số điện thoại chưa đúng, bạn xem lại giúp.':r.status===429?'Bạn gửi hơi nhiều lần. Đợi một phút rồi gửi lại nhé.':'Chưa gửi được. Bạn gọi giúp +84 387 803 007 nhé.');
  }catch{say('Chưa gửi được. Bạn gọi giúp +84 387 803 007 nhé.')}
  b.disabled=false;
};
}
