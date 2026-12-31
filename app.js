(() => {
  const year=document.querySelector('[data-year]');
  if(year) year.textContent=String(new Date().getFullYear());
  document.querySelectorAll('.menu').forEach(button=>button.addEventListener('click',()=>{
    button.closest('header')?.querySelector('nav')?.classList.toggle('open');
  }));
  const shopForm=document.querySelector('.market-search');
  if(shopForm){
    const field=shopForm.querySelector('input');
    const cards=[...document.querySelectorAll('.market-product')];
    let status=document.querySelector('[data-shop-status]');
    if(!status){status=document.createElement('p');status.dataset.shopStatus='';status.className='sub';status.setAttribute('aria-live','polite');document.querySelector('.market-deals')?.prepend(status);}
    const filter=()=>{const term=field.value.trim().toLocaleLowerCase('fa');let shown=0;cards.forEach(card=>{const match=!term||card.textContent.toLocaleLowerCase('fa').includes(term);card.hidden=!match;if(match)shown++;});status.textContent=term?(shown?shown+' محصول نمایشی پیدا شد.':'محصولی با این عبارت در فهرست فعلی پیدا نشد.'):'';};
    shopForm.addEventListener('submit',event=>{event.preventDefault();filter();});
    field.addEventListener('input',filter);
  }
  document.querySelectorAll('.course-grid .item button').forEach(button=>button.addEventListener('click',()=>{
    const card=button.closest('.item');let outline=card.querySelector('[data-course-outline]');
    if(outline){outline.remove();button.textContent='سرفصل‌ها';button.setAttribute('aria-expanded','false');return;}
    outline=document.createElement('div');outline.dataset.courseOutline='';outline.className='notice';
    const heading=document.createElement('strong');heading.textContent='سرفصل‌های پیشنهادی';
    const list=document.createElement('ul');const title=card.querySelector('h3')?.textContent||'';
    const topics=title.includes('انگلیسی')?['آشنایی و عبارت‌های پایه','واژگان روزمره','ساخت جمله و مکالمه']:title.includes('کره‌ای')?['الفبای هانگول','خواندن و تلفظ','عبارت‌های روزمره']:['آشنایی با رایانه','مدیریت فایل‌ها','ابزارهای کاربردی'];
    topics.forEach(topic=>{const li=document.createElement('li');li.textContent=topic;list.append(li);});
    const note=document.createElement('small');note.textContent='این سرفصل‌ها طرح اولیه‌اند؛ درس و ویدئوی آموزشی هنوز منتشر نشده است.';
    outline.append(heading,list,note);card.append(outline);button.textContent='بستن سرفصل‌ها';button.setAttribute('aria-expanded','true');
  }));
  const form=document.querySelector('[data-music-search]');if(!form)return;
  const input=form.querySelector('input'),results=document.querySelector('[data-music-results]'),player=document.querySelector('[data-music-player]'),status=document.querySelector('[data-music-status]'),now=document.querySelector('[data-now-playing]');
  form.addEventListener('submit',async event=>{
    event.preventDefault();const term=input.value.trim();if(!term)return;results.replaceChildren();status.textContent='در حال جست‌وجو…';
    try{
      const response=await fetch('https://itunes.apple.com/search?media=music&entity=song&limit=18&term='+encodeURIComponent(term));
      if(!response.ok)throw new Error('search');const data=await response.json();const songs=(data.results||[]).filter(song=>song.previewUrl);
      status.textContent=songs.length?songs.length+' پیش‌نمایش پیدا شد.':'نتیجه‌ای با پیش‌نمایش در دسترس پیدا نشد.';
      songs.forEach(song=>{
        const card=document.createElement('article');card.className='track-result';const img=document.createElement('img');img.src=song.artworkUrl100||'';img.alt='';img.loading='lazy';
        const info=document.createElement('div');info.className='track-info';const title=document.createElement('strong');title.textContent=song.trackName||'بدون عنوان';const artist=document.createElement('span');artist.textContent=song.artistName||'هنرمند نامشخص';const album=document.createElement('small');album.textContent=song.collectionName||'';info.append(title,artist,album);
        const play=document.createElement('button');play.type='button';play.className='action-btn';play.textContent='پخش پیش‌نمایش';
        play.addEventListener('click',async()=>{player.src=song.previewUrl;try{await player.play();now.textContent=title.textContent+' — '+artist.textContent;}catch{status.textContent='پخش خودکار انجام نشد؛ دکمه پخش‌کننده را لمس کنید.';}});
        card.append(img,info,play);results.append(card);
      });
    }catch{status.textContent='جست‌وجو فعلاً در دسترس نیست؛ اتصال اینترنت را بررسی کنید.';}
  });
})();