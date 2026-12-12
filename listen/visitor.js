"use strict";
(() => {
  const $=id=>document.getElementById(id), audio=$('audio');
  const base=new URL('../',document.baseURI);
  const tracks=window.rarepaqEvent.tracks.map(t=>({...t,audio:new URL(t.audio,base).href,cover:new URL(t.cover,base).href}));
  const byId=new Map(tracks.map(t=>[t.id,t]));
  const collections={main:tracks.filter(t=>t.main),all:tracks};
  const labels={main:'專輯主版本',all:'全部編曲'};
  let view='main',queue='main',currentId=collections.main[0].id,repeat='off';
  let loaded=false,intended=false,loading=false,request=0;
  const current=()=>byId.get(currentId);
  const clock=seconds=>{const n=Math.max(0,Math.round(seconds)||0);return `${Math.floor(n/60)}:${String(n%60).padStart(2,'0')}`;};
  audio.volume=.7;
  function note(message=''){$('feedback').textContent=message;$('feedback').hidden=!message;}
  function now(){const t=current();$('now-title').textContent=t.song;$('now-version').textContent=t.version;$('queue-label').textContent='目前聆聽：'+labels[queue];$('dock-title').textContent=t.song;$('dock-version').textContent=t.version;$('dock-art').src=t.cover;$('dock-title').title=t.song+'｜'+t.version;}
  function state(){
    const pending=loaded&&loading&&intended;
    const playing=loaded&&!audio.paused&&!audio.ended&&audio.readyState>=3&&!pending;
    document.querySelectorAll('[data-listen-toggle]').forEach(b=>{b.dataset.state=playing||pending?'pause':'play';b.setAttribute('aria-label',playing||pending?'暫停':'播放');b.title=playing||pending?'暫停':'播放';});
    $('play-status').textContent=pending?'音樂載入中':playing?'播放中':audio.ended?'已播完':loaded?'已暫停':'按下播放，開始聆聽';
    $('play-status').dataset.loading=String(pending);
    const index=collections[queue].findIndex(t=>t.id===currentId);
    $('previous').disabled=index===0&&repeat!=='queue';
    $('next').disabled=$('dock-next').disabled=index===collections[queue].length-1&&repeat!=='queue';
    document.querySelectorAll('.track').forEach(b=>{const selected=b.dataset.id===currentId;if(selected)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current');b.classList.toggle('is-playing',selected&&playing);});
  }
  function progress(){
    const length=loaded&&Number.isFinite(audio.duration)?audio.duration:current().duration;
    $('progress').max=String(length);$('progress').value=String(loaded?audio.currentTime:0);$('progress').disabled=!loaded||!Number.isFinite(audio.duration);
    $('elapsed').textContent=clock(loaded?audio.currentTime:0);$('duration').textContent=clock(length);
    $('progress').setAttribute('aria-valuetext',`${$('elapsed').textContent}，共 ${clock(length)}`);
  }
  function render(){
    const items=collections[view];$('tracks').replaceChildren();
    $('collection-summary').textContent=`${items.length} 首・${clock(items.reduce((sum,t)=>sum+t.duration,0))}`;
    document.querySelectorAll('[data-collection]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.collection===view)));
    items.forEach((t,index)=>{
      const li=document.createElement('li'),b=document.createElement('button');b.type='button';b.className='track';b.dataset.id=t.id;b.setAttribute('aria-label',`播放 ${t.song} ${t.version}`);
      const n=document.createElement('span');n.className='track-index';n.textContent=String(index+1).padStart(2,'0');
      const img=document.createElement('img');img.src=t.cover;img.alt='';img.width=50;img.height=50;img.loading='lazy';img.decoding='async';
      const info=document.createElement('span');info.className='track-info';
      const title=document.createElement('span');title.className='track-name';title.textContent=t.song;
      const version=document.createElement('span');version.className='track-version';version.textContent=t.version+(t.id==='01-X'?'（依音檔名稱）':'');info.append(title,version);
      const tag=document.createElement('span');tag.className='track-tag';tag.textContent=t.main?'專輯主版本':'';
      const duration=document.createElement('span');duration.className='track-length';duration.textContent=clock(t.duration);
      b.append(n,img,info,tag,duration);b.addEventListener('click',()=>select(t.id,view,true));li.append(b);$('tracks').append(li);
    });state();
  }
  async function play(){
    intended=true;loading=true;const token=++request;note();state();
    try{await audio.play();}catch(e){if(token===request&&e.name!=='AbortError'){intended=false;note(location.protocol==='file:'?'這首歌無法載入，請確認音檔資料夾已保留。':'暫時無法播放，請檢查網路連線，再按一次播放。');}}
    finally{if(token===request){loading=false;state();}else if(!intended)audio.pause();}
  }
  function select(id,kind,autoplay){
    if(!collections[kind]?.some(t=>t.id===id))return;
    ++request;intended=false;loading=false;audio.pause();queue=kind;currentId=id;loaded=true;
    audio.src=current().audio;audio.loop=repeat==='track';now();progress();state();note();
    if(autoplay)void play();
  }
  function toggle(){
    if(!loaded)select(currentId,queue,true);
    else if(!audio.paused||loading&&intended){++request;intended=false;loading=false;audio.pause();state();}
    else{if(audio.ended)audio.currentTime=0;void play();}
  }
  function move(offset){const items=collections[queue],i=items.findIndex(t=>t.id===currentId),next=repeat==='queue'?(i+offset+items.length)%items.length:i+offset;if(items[next])select(items[next].id,queue,true);}
  document.querySelectorAll('[data-listen-toggle]').forEach(b=>b.addEventListener('click',toggle));
  $('previous').addEventListener('click',()=>move(-1));$('next').addEventListener('click',()=>move(1));$('dock-next').addEventListener('click',()=>move(1));
  $('start-album').addEventListener('click',()=>{view='main';render();if(loaded&&queue==='main'&&!audio.ended)void play();else select(collections.main[0].id,'main',true);});
  document.querySelectorAll('[data-collection]').forEach(b=>b.addEventListener('click',()=>{view=b.dataset.collection;if(!loaded){queue=view;currentId=collections[view][0].id;now();progress();}render();}));
  document.querySelectorAll('input[name=listen-repeat]').forEach(r=>r.addEventListener('change',()=>{repeat=r.value;audio.loop=repeat==='track';state();}));
  $('volume').addEventListener('input',()=>{audio.volume=Number($('volume').value);$('volume-value').textContent=Math.round(audio.volume*100)+'%';});
  $('progress').addEventListener('input',()=>{if(loaded&&Number.isFinite(audio.duration)){audio.currentTime=Math.min(Number($('progress').value),audio.duration);progress();}});
  audio.addEventListener('loadedmetadata',progress);audio.addEventListener('timeupdate',progress);audio.addEventListener('play',state);
  audio.addEventListener('playing',()=>{loading=false;state();});audio.addEventListener('pause',()=>{if(!intended)loading=false;state();});
  audio.addEventListener('waiting',()=>{if(intended&&!audio.paused){loading=true;state();}});
  audio.addEventListener('ended',()=>{const index=collections[queue].findIndex(t=>t.id===currentId);if(repeat==='track'){audio.currentTime=0;void play();}else if(index+1<collections[queue].length||repeat==='queue')move(1);else{intended=false;loading=false;state();$('play-status').textContent='清單已播完';}});
  audio.addEventListener('error',()=>{intended=false;loading=false;audio.pause();note(`「${current().song}」暫時無法載入，請稍後再試，或選擇另一首歌曲。`);state();});
  function theme(){const dark=document.documentElement.dataset.theme==='dark';const b=$('theme-toggle');b.setAttribute('aria-pressed',String(dark));b.setAttribute('aria-label',dark?'切換日間模式':'切換夜間模式');b.title=dark?'切換日間模式':'切換夜間模式';b.querySelector('span').textContent=dark?'日間模式':'夜間模式';}
  $('theme-toggle').addEventListener('click',()=>{const dark=document.documentElement.dataset.theme!=='dark';if(dark)document.documentElement.dataset.theme='dark';else delete document.documentElement.dataset.theme;try{localStorage.setItem('rarepaq-theme',dark?'dark':'light');}catch{}theme();});
  document.addEventListener('focusin',e=>{const dock=document.querySelector('.visitor-dock');if(getComputedStyle(dock).display==='none'||dock.contains(e.target))return;if(e.target.getBoundingClientRect().bottom>dock.getBoundingClientRect().top-8)e.target.scrollIntoView({block:'center',behavior:'instant'});});
  now();render();progress();theme();
})();
