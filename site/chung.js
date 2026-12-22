// Dùng chung cho trang chính, trang đặt lịch và trang tích điểm. Mỗi trang gọi batDau() sau khi dựng xong phần của mình.
const $=id=>document.getElementById(id), calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const eur=n=>n.toLocaleString('de-DE',{minimumFractionDigits:n%1?2:0,maximumFractionDigits:2})+'\u00a0€';
const fill=r=>r.style.setProperty('--p',(r.value-r.min)/(r.max-r.min)*100+'%');

/* Biểu đồ 12 cột cộng dồn từ tháng 1 tới tháng 12. Rê, chạm hoặc bấm mũi tên để đọc từng tháng.
   max là mức cao nhất thanh kéo cho phép: trục nhảy theo 1/4, 1/2, trọn mức đó nên kéo là thấy cột cao lên. */
function cot(id,max,chu){
  const box=$(id);let v=[],k=11;
  box.innerHTML='<p class="doc"><b></b><span></span></p><div class="luoi" tabindex="0" role="img"><span></span><span></span><div class="hang">'+'<i></i>'.repeat(12)+'</div></div><p class="thang"><span>Tháng 1</span><span>Tháng 6</span><span>Tháng 12</span></p>';
  const [b,s]=box.querySelector('.doc').children,l=box.querySelector('.luoi'),h=[...box.querySelectorAll('i')];
  const doc=i=>{k=Math.min(11,Math.max(0,i));b.textContent=chu(v[k]);s.textContent=`cộng dồn sau ${k+1} tháng`;h.forEach((x,j)=>x.classList.toggle('on',j===k))};
  const o=e=>{const r=box.querySelector('.hang').getBoundingClientRect();doc(Math.floor((e.clientX-r.left)/r.width*12))};
  l.onpointermove=l.onpointerdown=o;l.onpointerleave=()=>doc(11);
  l.onkeydown=e=>{const d={ArrowLeft:-1,ArrowRight:1}[e.key];if(d){e.preventDefault();doc(k+d)}};
  return mot=>{v=h.map((_,i)=>Math.round(mot*(i+1)));const top=[max/4,max/2,max].find(x=>x>=v[11])||max;h.forEach((x,i)=>x.style.height=v[i]/top*100+'%');
    [...l.children].slice(0,2).forEach((x,i)=>x.textContent=chu(Math.round(i?top/2:top)));l.setAttribute('aria-label','Cộng dồn từng tháng: '+v.map((n,i)=>`tháng ${i+1} ${chu(n)}`).join(', '));doc(11)};
}

/* Video chạy ngay trên trang: mọi đường dẫn tới huong-dan.html#mã mở tại chỗ. Bấm giữ hay mở thẻ mới vẫn sang trang Hướng dẫn. */
function moPhim(ma,ten){
  let d=$('phimto');
  if(!d){d=document.createElement('dialog');d.id='phimto';d.innerHTML='<div class="dh"><b></b><button type="button">Đóng</button></div><video controls playsinline preload="metadata"></video><div class="df"><a href="huong-dan.html">Xem cả 67 video</a><a href="#thu">Thử 1 tháng miễn phí</a></div>';document.body.append(d);
    d.querySelector('button').onclick=()=>d.close();d.onclick=e=>{if(e.target===d||e.target.closest('a[href="#thu"]'))d.close()};d.onclose=()=>{const v=d.querySelector('video');v.pause();v.removeAttribute('src');v.load()}}
  document.querySelectorAll('video').forEach(v=>v.pause());const v=d.querySelector('video');d.querySelector('b').textContent=ten;v.poster=`bia/${ma}.webp`;v.src=`video/${ma}.mp4`;d.showModal();v.play().catch(()=>{});
}
document.addEventListener('click',e=>{const a=e.target.closest('a[href*="huong-dan.html#"]');if(!a||e.button||e.metaKey||e.ctrlKey||e.shiftKey||!window.HTMLDialogElement)return;
  e.preventDefault();moPhim(a.hash.slice(1),(a.querySelector('b,span:not(.im)')||a).textContent)});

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
