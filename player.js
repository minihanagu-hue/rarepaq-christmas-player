"use strict";
(() => {
  const data=window.rarepaqEvent;
  const $=id=>document.getElementById(id);
  const audio=$('audio');
  const trackMap=new Map(data.tracks.map(t=>[t.id,t]));
  const stageMap=new Map(data.stages.map(s=>[s.id,s]));
  let stage=data.stages[0], cursor=0, repeat='queue', autoNext=true;
  let token=0, intended=false, fadeTimer=null, fading=false, volume=.7, loaded=false, stopped=false, loading=false;
  audio.volume=volume;
  const time=seconds=>{const s=Math.max(0,Math.round(seconds)||0);return `${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`;};
  const track=()=>trackMap.get(stage.tracks[cursor]);
  function message(text=''){ $('feedback').textContent=text;$('feedback').hidden=!text; }
  function cancelFade(){if(fadeTimer!==null)clearInterval(fadeTimer);fadeTimer=null;fading=false;audio.volume=volume;}
  function controls(){
    const pending=loaded&&loading&&intended;
    const playing=loaded&&!audio.paused&&!audio.ended&&audio.readyState>=3&&!pending;
    const active=playing||pending;
    document.querySelectorAll('[data-playback-toggle]').forEach(button=>{button.dataset.state=active?'pause':'play';button.setAttribute('aria-label',active?'暫停':'播放');button.title=active?'暫停':'播放';});
    $('play-state').textContent=fading?'淡出中':pending?'音樂載入中':playing?'播放中':stopped?'已停止':audio.ended?'本首已播完':loaded?'已暫停':'尚未播放';
    $('play-state').dataset.status=pending?'loading':playing?'playing':'idle';
    $('console').setAttribute('aria-busy',String(pending));
    $('previous').disabled=cursor===0&&repeat!=='queue';
    $('next').disabled=cursor===stage.tracks.length-1&&repeat!=='queue';
    document.querySelectorAll('.track').forEach((b,i)=>{if(i===cursor)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current');b.classList.toggle('is-playing',i===cursor&&playing);});
  }
  function options(){
    audio.loop=repeat==='track';
    document.querySelectorAll('input[name=repeat]').forEach(x=>x.checked=x.value===repeat);
    $('auto-next').checked=autoNext;
    $('queue-mode').textContent=repeat==='track'?'目前歌曲循環':repeat==='queue'?'清單循環':autoNext?'依序播放，播完清單停止':'手動選播，播完一首停止';
    $('settings-summary').textContent=repeat==='track'?'單曲循環':repeat==='queue'?'清單循環':autoNext?'依序播放':'單首停止';
    controls();
  }
  function progress(){
    const length=loaded&&Number.isFinite(audio.duration)?audio.duration:track().duration;
    $('progress').max=String(length);$('progress').value=String(loaded?audio.currentTime:0);
    $('progress').disabled=!loaded||!Number.isFinite(audio.duration);
    $('elapsed').textContent=time(loaded?audio.currentTime:0);$('duration').textContent=time(length);
    $('progress').setAttribute('aria-valuetext',`${$('elapsed').textContent}，共 ${time(length)}`);
  }
  function renderQueue(){
    $('active-stage').textContent=stage.label;$('queue-heading').textContent=stage.label;
    $('quick-stage').textContent=stage.label;
    $('stage-tip').textContent=stage.tip;
    $('queue-summary').textContent=`${stage.tracks.length} 首・${time(stage.tracks.reduce((sum,id)=>sum+trackMap.get(id).duration,0))}`;
    $('tracks').replaceChildren();
    stage.tracks.forEach((id,index)=>{
      const t=trackMap.get(id),li=document.createElement('li'),b=document.createElement('button');
      b.type='button';b.className='track';b.setAttribute('aria-label',`播放 ${t.song} ${t.version}`);
      const n=document.createElement('span');n.className='track-index';n.textContent=String(index+1).padStart(2,'0');
      const img=document.createElement('img');img.src=t.cover;img.alt='';img.width=50;img.height=50;img.loading='lazy';img.decoding='async';
      const info=document.createElement('span');info.className='track-info';
      const title=document.createElement('span');title.className='track-name';title.textContent=t.song;
      const version=document.createElement('span');version.className='track-version';version.textContent=t.version+(t.id==='01-X'?'（企劃對應待核對）':'');
      info.append(title,version);
      const tag=document.createElement('span');tag.className='track-tag';tag.textContent=t.main?'專輯主版本':'';
      const length=document.createElement('span');length.className='track-length';length.textContent=time(t.duration);
      b.append(n,img,info,tag,length);b.addEventListener('click',()=>select(index,true));li.append(b);$('tracks').append(li);
    });
    document.querySelectorAll('.stage').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.stage===stage.id)));
  }
  async function start(){
    cancelFade();intended=true;stopped=false;loading=true;const request=++token;message();controls();
    try{await audio.play();}
    catch(e){if(request===token&&e.name!=='AbortError'){intended=false;message(location.protocol==='file:'?'無法播放這首音樂。請確認整個播放器資料夾都已保留，再按一次播放。':'暫時無法播放這首音樂，請檢查網路連線，再按一次播放。');}}
    finally{if(request===token){loading=false;controls();}else if(!intended)audio.pause();}
  }
  function select(index,play){
    if(index<0||index>=stage.tracks.length)return;
    ++token;intended=false;stopped=false;loading=false;cancelFade();audio.pause();cursor=index;loaded=true;
    const t=track();$('now-title').textContent=t.song;$('now-version').textContent=t.version;
    $('quick-title').textContent=t.song;$('quick-title').title=t.song+'｜'+t.version;
    $('now-art').src=t.cover;$('now-art').alt=t.song+'水彩封面';
    audio.src=t.audio;audio.loop=repeat==='track';message();progress();controls();
    if(play)void start();
  }
  function choose(id){
    const next=stageMap.get(id);if(!next)return;
    stage=next;cursor=0;repeat=stage.repeat;autoNext=stage.autoNext;
    renderQueue();options();select(0,true);
  }
  function stop(){++token;intended=false;stopped=true;loading=false;cancelFade();audio.pause();if(loaded)audio.currentTime=0;progress();controls();}
  function move(offset){let index=cursor+offset;if(repeat==='queue')index=(index+stage.tracks.length)%stage.tracks.length;if(index>=0&&index<stage.tracks.length)select(index,true);}
  $('start-all').addEventListener('click',()=>{if(stage.id==='all'&&loaded){repeat='queue';autoNext=true;options();if(audio.ended)audio.currentTime=0;void start();}else choose('all');});
  function toggle(){if(!loaded)select(cursor,true);else if(!audio.paused||loading&&intended){++token;intended=false;loading=false;cancelFade();audio.pause();controls();}else{if(audio.ended)audio.currentTime=0;void start();}}
  document.querySelectorAll('[data-playback-toggle]').forEach(button=>button.addEventListener('click',toggle));
  $('previous').addEventListener('click',()=>move(-1));$('next').addEventListener('click',()=>move(1));$('stop').addEventListener('click',stop);
  function fade(){
    if(!loaded||audio.paused){stop();return;}
    cancelFade();fading=true;const initial=audio.volume,began=performance.now();controls();
    fadeTimer=setInterval(()=>{const fraction=Math.min(1,(performance.now()-began)/3000);audio.volume=initial*(1-fraction);if(fraction>=1)stop();},40);
  }
  $('fade').addEventListener('click',fade);$('quick-fade').addEventListener('click',fade);$('quick-stop').addEventListener('click',stop);
  document.querySelectorAll('input[name=repeat]').forEach(x=>x.addEventListener('change',()=>{repeat=x.value;if(repeat==='queue')autoNext=true;options();}));
  $('auto-next').addEventListener('change',()=>{autoNext=$('auto-next').checked;if(!autoNext&&repeat==='queue')repeat='off';options();});
  $('volume').addEventListener('input',()=>{volume=Number($('volume').value);cancelFade();audio.volume=volume;$('volume-value').textContent=Math.round(volume*100)+'%';controls();});
  $('progress').addEventListener('input',()=>{if(loaded&&Number.isFinite(audio.duration)){audio.currentTime=Math.min(Number($('progress').value),audio.duration);progress();}});
  audio.addEventListener('timeupdate',progress);audio.addEventListener('loadedmetadata',progress);
  audio.addEventListener('play',controls);
  audio.addEventListener('pause',()=>{if(!intended)loading=false;controls();});
  audio.addEventListener('playing',()=>{loading=false;controls();});
  audio.addEventListener('waiting',()=>{if(intended&&!audio.paused){loading=true;controls();}});
  audio.addEventListener('ended',()=>{
    if(fading){stop();return;}
    if(repeat==='track'){audio.currentTime=0;void start();}
    else if(autoNext&&(cursor+1<stage.tracks.length||repeat==='queue'))move(1);
    else{intended=false;loading=false;controls();$('play-state').textContent=autoNext?'清單已播完':'本首已播完，等待選曲';}
  });
  audio.addEventListener('error',()=>{intended=false;loading=false;cancelFade();audio.pause();message(location.protocol==='file:'?`「${track().song}」無法載入。請保留 media 資料夾及所有音檔，或選擇其他曲目。`:`「${track().song}」暫時無法載入，請檢查網路連線，或稍後重新播放。`);controls();});
  for(const s of data.stages.slice(1)){
    const b=document.createElement('button');b.type='button';b.className='stage';b.dataset.stage=s.id;b.setAttribute('aria-pressed','false');b.setAttribute('aria-label','播放'+s.label);
    for(const [tag,cls,text] of [['span','stage-time',s.time],['strong','',s.label],['small','',s.description],['span','stage-mode',s.autoNext?(s.repeat==='queue'?'循環接播':'依序播完停止'):'播完一首停止']]){
      const el=document.createElement(tag);el.className=cls;
      if(cls==='stage-time'&&text.includes('（暫定）')){
        const window=document.createElement('span');window.className='time-window';window.textContent=text.replace('（暫定）','');
        const tentative=document.createElement('span');tentative.className='tentative';tentative.textContent='暫定';el.append(window,tentative);
      }else el.textContent=text;
      b.append(el);
    }
    const selected=document.createElement('span');selected.className='stage-selected';selected.setAttribute('aria-hidden','true');selected.textContent='使用中';b.append(selected);
    b.addEventListener('click',()=>choose(s.id));$('stages').append(b);
  }
  function syncTheme(){const dark=document.documentElement.dataset.theme==='dark';$('theme-toggle').setAttribute('aria-pressed',String(dark));$('theme-toggle').setAttribute('aria-label',dark?'切換日間模式':'切換夜間模式');$('theme-toggle').title=dark?'切換日間模式':'切換夜間模式';$('theme-toggle').querySelector('span').textContent=dark?'日間模式':'夜間模式';}
  $('theme-toggle').addEventListener('click',()=>{const dark=document.documentElement.dataset.theme!=='dark';if(dark)document.documentElement.dataset.theme='dark';else delete document.documentElement.dataset.theme;try{localStorage.setItem('rarepaq-theme',dark?'dark':'light');}catch{}syncTheme();});
  document.addEventListener('focusin',event=>{const dock=document.querySelector('.quickbar');if(getComputedStyle(dock).display==='none'||dock.contains(event.target))return;const boundary=dock.getBoundingClientRect().top;if(event.target.getBoundingClientRect().bottom>boundary-8)event.target.scrollIntoView({block:'center',behavior:'instant'});});
  renderQueue();options();progress();syncTheme();
})();
