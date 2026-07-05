const t=new Date('2026-08-19T15:00:00');
const el=document.getElementById('timer');
function upd(){
 let d=t-new Date();
 if(d<0){el.textContent='Сегодня наш день!';return;}
 const days=Math.floor(d/864e5);
 const h=Math.floor(d%864e5/36e5);
 const m=Math.floor(d%36e5/6e4);
 const s=Math.floor(d%6e4/1e3);
 el.textContent=`${days} дней ${h} ч ${m} мин ${s} сек`;
}
upd();setInterval(upd,1000);
