document.querySelectorAll('.case-carousel').forEach(group=>{
 const track=group.querySelector('.case-group-grid');
 const step=()=>track.querySelector('.catalog-card').getBoundingClientRect().width+24;
 group.querySelector('[data-case-prev]').onclick=()=>track.scrollBy({left:-step(),behavior:'smooth'});
 group.querySelector('[data-case-next]').onclick=()=>track.scrollBy({left:step(),behavior:'smooth'});
 let start=0,origin=0,down=false,moved=false;
 track.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button!==0)return;down=true;moved=false;start=e.clientX;origin=track.scrollLeft;});
 window.addEventListener('pointermove',e=>{if(!down)return;if(Math.abs(e.clientX-start)>6){moved=true;track.classList.add('is-dragging');track.scrollLeft=origin+start-e.clientX;}});
 window.addEventListener('pointerup',()=>{down=false;track.classList.remove('is-dragging');});
 track.addEventListener('dragstart',e=>e.preventDefault());
 track.addEventListener('click',e=>{if(moved){e.preventDefault();e.stopPropagation();moved=false;}},true);
 track.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();track.scrollBy({left:step()*(e.key==='ArrowRight'?1:-1),behavior:'smooth'});}});
});
document.querySelectorAll('#lyubo-press .carousel-track').forEach(track=>{
 let down=false,start=0,origin=0;
 track.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button!==0)return;down=true;start=e.clientX;origin=track.scrollLeft;track.setPointerCapture(e.pointerId);});
 track.addEventListener('pointermove',e=>{if(down)track.scrollLeft=origin+start-e.clientX;});
 track.addEventListener('pointerup',()=>down=false);
 track.addEventListener('pointercancel',()=>down=false);
 track.addEventListener('dragstart',e=>e.preventDefault());
});

const viewSwitch=document.querySelector('.portfolio-view-switch');if(viewSwitch){const setView=view=>{document.body.dataset.portfolioView=view;viewSwitch.querySelectorAll('button').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.view===view)));};viewSwitch.addEventListener('click',event=>{const button=event.target.closest('button[data-view]');if(button)setView(button.dataset.view);});setView('projects');}
