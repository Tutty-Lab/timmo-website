// Dùng chung cho bốn trang. Mỗi trang gọi batDau() sau khi dựng xong phần của mình.
const $=id=>document.getElementById(id), all=(s,g=document)=>[...g.querySelectorAll(s)], calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const dong=n=>{n=Math.round(n*100)/100;return n.toLocaleString('de-DE',{minimumFractionDigits:n%1?2:0})+'đ'};
const fill=r=>r.style.setProperty('--p',(r.value-r.min)/(r.max-r.min)*100+'%');

/* Hình vẽ nét: <i data-i="tên"> */
const I={loa:'<path d="M3.500 9.500v5H7l5 4V5.500l-5 4zM15.500 9.300a3.800 3.800 0 0 1 0 5.400M18 6.800a7.300 7.300 0 0 1 0 10.400"/>',im:'<path d="M3.500 9.500v5H7l5 4V5.500l-5 4zM16 9.800l4.500 4.500M20.500 9.800L16 14.300"/>',lich:'<rect x="3.500" y="5" width="17" height="15.500" rx="3"/><path d="M3.500 10h17M8 2.500V6M16 2.500V6M9 15l2 2 4-4"/>',tien:'<rect x="4" y="3" width="16" height="18" rx="3"/><path d="M8 8h8M8 12.500h1.500M14 12.500h2M8 16.500h1.500M14 16.500h2"/>',sao:'<path d="M12 3.500l2.600 5.400 5.900.8-4.300 4.100 1.100 5.900L12 16.900l-5.300 2.800 1.100-5.900L3.500 9.700l5.900-.8z"/>',v:'<path d="M5 12.500l4.500 4.500L19 7.500"/>',x:'<path d="M6.500 6.500l11 11M17.500 6.500l-11 11"/>',gop:'<path d="M12 4c5 0 8.500 3.100 8.500 7.200S17 18.400 12 18.400c-.9 0-1.800-.1-2.600-.3L5 20.500l.7-4C4.300 15.200 3.500 13.300 3.500 11.200 3.500 7.100 7 4 12 4zM8.500 11.300h7"/>',tiem:'<path d="M5 11v9h14v-9M3.500 9L5.500 4h13l2 5c0 1.500-1.200 2.500-2.800 2.500S14.900 10.500 14.900 9c0 1.500-1.300 2.500-2.900 2.500S9.100 10.500 9.100 9c0 1.500-1.200 2.500-2.800 2.500S3.500 10.500 3.500 9zM10 20v-4.500h4V20"/>',chuong:'<path d="M6 10a6 6 0 0 1 12 0c0 5 2 6.500 2 6.500H4S6 15 6 10zM10 19.500a2.200 2.200 0 0 0 4 0"/>',tim:'<path d="M12 20S4 15 4 9.500A4.300 4.300 0 0 1 12 7.200 4.300 4.300 0 0 1 20 9.500C20 15 12 20 12 20z" fill="currentColor"/>',phieu:'<path d="M3.500 8a1.500 1.500 0 0 1 1.500-1.500h14A1.500 1.500 0 0 1 20.500 8v2a2 2 0 0 0 0 4v2a1.500 1.500 0 0 1-1.500 1.500H5A1.500 1.500 0 0 1 3.500 16v-2a2 2 0 0 0 0-4zM14.500 7v10"/>',giam:'<path d="M18 6L6 18"/><circle cx="7.500" cy="7.500" r="2.500"/><circle cx="16.500" cy="16.500" r="2.500"/>',hai:'<circle cx="8.500" cy="8" r="3.500"/><path d="M2.500 19.500c.4-3.600 2.700-5.500 6-5.500s5.600 1.900 6 5.500M15.500 4.800a3.500 3.500 0 0 1 0 6.400M17.500 14.400c2.300.7 3.700 2.400 4 5.100"/>',goi:'<path d="M6.500 3.500h3l1.500 4-2 1.500a12 12 0 0 0 6 6l1.500-2 4 1.500v3a2 2 0 0 1-2.200 2A17 17 0 0 1 4.500 5.700a2 2 0 0 1 2-2.200z"/>',nguoi:'<circle cx="12" cy="8" r="4"/><path d="M4.500 20.500c.6-4 3.600-6 7.500-6s6.900 2 7.500 6"/>',khoa:'<rect x="5" y="10.500" width="14" height="10" rx="2.500"/><path d="M8 10.500V7.500a4 4 0 0 1 8 0v3"/>',son:'<path d="M10 3h4v7h-4zM8.500 10h7l1.500 3v6.500a1.500 1.500 0 0 1-1.500 1.500h-7A1.500 1.500 0 0 1 7 19.500V13z"/>',tui:'<path d="M5.500 8h13l1 12.500h-15zM9 10.500V7a3 3 0 0 1 6 0v3.500"/>',khien:'<path d="M12 3l7.500 2.500V11c0 5-3.200 8.300-7.500 10-4.300-1.700-7.500-5-7.500-10V5.500zM8.800 11.800l2.300 2.300 4.200-4.400"/>',nghi:'<rect x="3.500" y="5" width="17" height="15.500" rx="3"/><path d="M3.500 10h17M8 2.500V6M16 2.500V6M9 15h6"/>',bieu:'<path d="M4 20h16M7 16.500v-5M12 16.500V5M17 16.500V9"/>',thu:'<rect x="3" y="5.500" width="18" height="13" rx="2.500"/><path d="M4 7.500l8 6 8-6"/>',nhatky:'<path d="M9 6.500h11M9 12h11M9 17.500h11M4.500 6.500h.01M4.500 12h.01M4.500 17.500h.01"/>',thung:'<path d="M4 7h16M9.500 7V4.500h5V7M6.500 7l1 13h9l1-13M10.500 11v5M13.500 11v5"/>',gio:'<circle cx="12" cy="12" r="8.500"/><path d="M12 7.500V12l3 2"/>',qua:'<rect x="4" y="11" width="16" height="9.500" rx="1.500"/><path d="M3 7.500h18V11H3zM12 7.500v13M12 7.500C9.500 7.500 7.500 6.500 7.500 5S10.500 2.800 12 7.500c1.500-4.700 4.500-4 4.500-2.500s-2 2.500-4.500 2.500"/>',quet:'<path d="M4 8.500V5.500A1.500 1.500 0 0 1 5.500 4h3M15.500 4h3A1.500 1.500 0 0 1 20 5.500v3M20 15.500v3a1.500 1.500 0 0 1-1.500 1.500h-3M8.500 20h-3A1.500 1.500 0 0 1 4 18.500v-3M8 12h8"/>',ung:'<rect x="2.500" y="6.500" width="19" height="11" rx="2.500"/><circle cx="12" cy="12" r="2.500"/><path d="M6 12h.01M18 12h.01"/>'};
const hinh=t=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[t]}</svg>`;
/* Mặt người vẽ: <i class="mat" data-m="màu tóc + vui hoặc buon">. Khách tóc vàng, nâu; thợ tóc den, nau, do, ngan */
const toc={vang:['#efb340','<circle cx="24" cy="6" r="6.500"/><circle cx="24" cy="23" r="17"/>','<path d="M10.500 27C8 10 40 10 37.500 27 33 24.500 30 21.500 28 17.500 24 22.500 17 25.500 10.500 27z"/>'],nau:['#7b4a33','<path d="M6.500 41V23C6.500 0 41.500 0 41.500 23v18c0 4-7 4-7.500-1H14c-.5 5-7.500 5-7.500 1z"/>','<path d="M10.500 25C10 9 38 9 37.500 25 31 22.500 17 22.500 10.500 25z"/>'],den:['#2a2730','<path d="M7.500 32C5 2 43 2 40.500 32c-.5 6-6 7-7 3H14.500c-1 4-6.500 3-7-3z"/>','<path d="M10.500 27C9 9 39 9 37.500 27 34 24 32.500 21 32 18 27 22 18 24 10.500 27z"/>']};
toc.do=['#a2433a',...toc.vang.slice(1)];toc.ngan=['#33261f','<path d="M9.500 30C5 4 43 4 38.500 30z"/>','<path d="M10.300 27C8.500 9 21 7.500 27 8.500c8 .5 12.500 7 10.700 18.500-1.700-3.200-2.700-5.800-3.200-9-5.500 2.500-14 2.700-20 .5-1 3.200-2 5.500-4.200 8.500z"/>'];
const mat=m=>{const [c,vui]=[toc[m.split(' ')[0]],m.endsWith('vui')];return `<svg viewBox="-3 -5 54 54" aria-hidden="true"><g fill="${c[0]}">${c[1]}</g><ellipse cx="24" cy="28" rx="13" ry="13.500" fill="#ffdcc6"/><g fill="${c[0]}">${c[2]}</g><circle cx="18.800" cy="28.500" r="1.900" fill="#33211b"/><circle cx="29.200" cy="28.500" r="1.900" fill="#33211b"/>`+(vui?'<path d="M17.500 33h13c-.6 4-3.200 6-6.500 6s-5.900-2-6.500-6z" fill="#b8324a"/><circle cx="14.500" cy="33" r="2.200" fill="#ff9f8c" opacity=".6"/><circle cx="33.500" cy="33" r="2.200" fill="#ff9f8c" opacity=".6"/>':'<path d="M18.800 37.800c2.600-4 7.800-4 10.400 0M15.500 25.300l5-2M32.500 25.300l-5-2" fill="none" stroke="#7a3328" stroke-width="2.200" stroke-linecap="round"/>')+'</svg>'};

/* Mũi tên dọc một con đường (path p), bỏ chỗ nào ban(x,y) báo có thẻ đè lên */
const muiTen=(p,ban)=>{const L=p.getTotalLength(),n=Math.round(L/38);let s='';for(let i=0;i<n;i++){const l=(i+.5)*L/n,q=p.getPointAtLength(l),u=p.getPointAtLength(Math.min(L,l+1));if(!ban(q.x,q.y))s+=`<path class="mui" style="--i:${i}" d="M-3.500-6.500L3.500 0L-3.500 6.500" transform="translate(${q.x.toFixed(1)} ${q.y.toFixed(1)}) rotate(${(Math.atan2(u.y-q.y,u.x-q.x)*57.296).toFixed(1)})"/>`}return s};
/* Điểm trên đường gần (x,y) nhất, tính từ 0 đến 1 */
const ganNhat=(p,x,y)=>{const L=p.getTotalLength();let m=1e9,w=0;for(let i=0;i<=120;i++){const q=p.getPointAtLength(L*i/120),d=Math.hypot(q.x-x,q.y-y);if(d<m){m=d;w=i/120}}return w};
/* Chạy f(thời gian) đều đều, chỉ khi e đang nằm trên màn hình */
const chayDeu=(e,f)=>{let t=1500,truoc=0,thay=true;if('IntersectionObserver'in window)new IntersectionObserver(l=>thay=l[l.length-1].isIntersecting).observe(e);const g=now=>{if(thay){t+=Math.min(60,now-(truoc||now));f(t)}truoc=now;requestAnimationFrame(g)};requestAnimationFrame(g)};

/* Clip chạy thẳng trên trang: <figure class="chieu"><video …></video></figure>. Lướt tới là chạy, không tiếng, lướt qua thì dừng.
   Chạm vào để dừng hoặc chạy tiếp. Bật tiếng thì xem lại từ đầu, hết một lượt lại im. Máy không cho tự chạy (iPhone đang tiết kiệm pin)
   hoặc khách tắt chuyển động, tiết kiệm dữ liệu thì clip đứng ở khung đầu, bấm nút giữa mới chạy */
function chieu(e){
  const v=e.querySelector('video');if(!v)return;
  e.insertAdjacentHTML('beforeend','<button type="button" class="cham1"></button><button type="button" class="loa"></button>');
  const [nut,loa]=all('button',e);let dung=calm||!!navigator.connection?.saveData,thay=!('IntersectionObserver'in window);
  const ve=()=>{e.classList.toggle('dung',dung);nut.setAttribute('aria-label',dung?'Chạy clip':'Dừng clip');loa.innerHTML=hinh(v.muted?'im':'loa')+(v.muted?'Bật tiếng':'Tắt tiếng')},
    im=()=>{v.muted=v.loop=true},
    chay=()=>{if(dung||!thay)return v.pause();v.play().catch(x=>{if(x.name==='NotAllowedError'){dung=true;ve()}})};
  nut.onclick=()=>{dung=!dung;ve();chay()};
  loa.onclick=()=>{if(v.muted){v.muted=v.loop=dung=false;v.currentTime=0}else im();ve();chay()};
  v.onended=()=>{im();ve();chay()};
  if(!thay){
    new IntersectionObserver(l=>{const x=l[l.length-1];thay=x.isIntersecting&&(thay||x.intersectionRatio>=.29);chay()},{threshold:[0,.3]}).observe(e);
    if(!dung)new IntersectionObserver((l,o)=>{if(l.some(x=>x.isIntersecting)){o.disconnect();v.preload='auto'}},{rootMargin:'150% 0px'}).observe(e)}
  addEventListener('pageshow',x=>{if(x.persisted)chay()});im();ve();
}

/* Xoá được: tờ sổ chạy vào máy huỷ giấy. <div class="huy" data-nut="tên nút" data-xong="đã xoá gì" data-con="cái gì còn lại">.
   Bấm một lần app hỏi lại, bấm nữa là xoá, chín giây sau có tờ khác cho người sau bấm. Đổi chữ thì gọi e.lai() */
function mayHuy(e){
  e.querySelector('.khaygiay').insertAdjacentHTML('afterbegin',`<div class="sach" aria-hidden="true">${hinh('v')}<b>Sạch rồi</b><span></span></div>`);
  e.insertAdjacentHTML('beforeend','<div class="khe" aria-hidden="true"><div class="vun">'+Array.from({length:26},(_,i)=>`<i style="--n:${i*7%5};--g:${i*37%15-7}deg"></i>`).join('')+'</div></div><div class="bam"><button type="button"></button><p role="status"></p></div>');
  const b=e.querySelector('.bam button'),p=e.querySelector('.bam p'),con=e.querySelector('.sach span');let hen,buoc=0;
  const ve=k=>{clearTimeout(hen);e.classList.toggle('moi',buoc===3&&!k);buoc=k;['lan1','dang','xong'].forEach((c,i)=>e.classList.toggle(c,i+1===k));b.disabled=k===2;con.innerHTML=e.dataset.con;
    b.textContent=[e.dataset.nut,'Xoá hẳn nhé?','Đang xoá…','Xoá xong rồi'][k];p.textContent=['Bạn bấm thử xem','App hỏi lại cho chắc, bấm lần nữa là xoá','Chờ một tí…',e.dataset.xong+', không lấy lại được'][k];
    if(k)hen=setTimeout(ve,[0,8000,calm?250:1300,9000][k],k===2?3:0)};
  e.lai=()=>ve(0);b.onclick=()=>ve([1,2,2,0][buoc]);ve(0);
}

function batDau(){
all('.huy').forEach(mayHuy);all('.chieu').forEach(chieu);
all('[data-i]').forEach(e=>e.innerHTML=hinh(e.dataset.i));all('[data-m]').forEach(e=>e.innerHTML=mat(e.dataset.m));

/* Kéo tới đâu hình chạy tới đó: .hien vừa ló lên thì đổi .cho thành .chay. Chữ và số phải luôn thấy được, hiệu ứng chỉ là
   phần thêm: khách lướt nhanh, để chờ chạy xong mới hiện là khách lướt qua mất rồi */
const io='IntersectionObserver'in window;
if(calm||!io)all('.hien').forEach(e=>e.classList.add('chay'));
else{const o=new IntersectionObserver(l=>l.forEach(x=>{if(x.isIntersecting){o.unobserve(x.target);x.target.classList.replace('cho','chay')}}),{rootMargin:'0px 0px -6% 0px'});all('.hien').forEach(e=>{e.classList.add('cho');o.observe(e)});
 const n=new IntersectionObserver(l=>l.forEach(x=>x.target.classList.toggle('nghi',!x.isIntersecting)),{rootMargin:'120px 0px'});all('section').forEach(e=>n.observe(e))}
/* Đồng xu chạy hết chiều cao của khối */
if('ResizeObserver'in window)all('.don').forEach(d=>new ResizeObserver(()=>d.style.setProperty('--h',d.clientHeight-140+'px')).observe(d));
/* Trang mở xong thì tải luôn ảnh ở phía dưới, lướt tới là có sẵn */
const tainot=()=>{if(!navigator.connection?.saveData)all('img[loading=lazy]').forEach(i=>i.loading='eager')};document.readyState==='complete'?tainot():addEventListener('load',tainot);

/* Nút dưới đáy điện thoại chỉ hiện khi không thấy nút nào khác */
if(io){const thay=new Set(),o=new IntersectionObserver(l=>{l.forEach(e=>thay[e.isIntersecting?'add':'delete'](e.target));$('dock').classList.toggle('up',!thay.size)});all('.nut,#thu,footer').forEach(e=>o.observe(e))}

/* Gửi số cho Timmo: cùng địa chỉ trang này, máy chủ lưu lại (worker.mjs) */
all('form.ask').forEach(f=>f.onsubmit=async e=>{
  e.preventDefault();const b=f.querySelector('button'),say=t=>f.nextElementSibling.textContent=t,hong='Chưa gửi được. Bạn gọi giúp 01525 986 8888 nhé.';if(b.disabled)return;
  b.disabled=true;say('Đang gửi…');
  try{
    const r=await fetch('/',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...Object.fromEntries(new FormData(f)),product:f.dataset.product||'Thử 1 tháng'}),signal:AbortSignal.timeout(12000)}), d=await r.json().catch(()=>({}));
    if(r.ok&&d.saved){f.reset();say('Timmo nhận được số rồi, sẽ gọi lại cho bạn.')}
    else say(r.status===400?'Số điện thoại chưa đúng, bạn xem lại nhé.':r.status===429?'Bạn gửi hơi nhiều lần. Đợi một phút rồi gửi lại nhé.':hong);
  }catch{say(hong)}
  b.disabled=false;
});
}
