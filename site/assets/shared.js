(() => {
  'use strict';
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const all = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];
  const root = document.documentElement;
  root.classList.add('js');
  const menu = $('.menu'), nav = $('#nav');
  menu.hidden = false;
  function openMenu(open) {
    menu.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('open', open);
    if (open) $('a',nav).focus();
  }
  menu.onclick = () => openMenu(!nav.classList.contains('open'));
  document.addEventListener('click', e => {if (!menu.contains(e.target)) openMenu(false)});
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && nav.classList.contains('open')) {openMenu(false);menu.focus()}
  });
  // Respect system motion preferences even when traversing file-based pages.
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const pause = $('.pause');
  const images = all('picture img');
  images.forEach(i => i.dataset.original = i.getAttribute('src'));
  function motion(paused) {
    root.classList.toggle('paused', paused);
    pause.hidden = reduced.matches || !images.length;
    pause.title = paused ? 'Play animations' : 'Pause animations';
    pause.setAttribute('aria-label',pause.title);
    images.forEach(i => {
      const url = paused ? $('source', i.parentElement).getAttribute('srcset') : i.dataset.original;
      if (i.getAttribute('src') !== url) i.src = url;
    });
    document.dispatchEvent(new Event('motionchange'));
  }
  motion(reduced.matches);
  reduced.addEventListener('change', () => motion(reduced.matches));
  pause.onclick = () => motion(!root.classList.contains('paused'));

  const cards=all('.pet-card');
  if (!cards.length) return;
  const search = $('.search input'), filters = all('[data-filter]');
  let filter = '';
  const norm = x => x.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
  function refresh() {
    const q=norm(search.value);
    let n=0;
    for (const item of cards) {
      const bio = $('.bio',item);
      const installer = $('.button-install',item).getAttribute('aria-label');
      item.hidden = Boolean((filter && bio.dataset.role !== filter) ||
        !norm(item.textContent + ' ' + installer).includes(q));
      if(!item.hidden) n++;
    }
    for (const b of filters) b.setAttribute('aria-pressed',String(filter===b.dataset.filter));
    $('.count').textContent = n;
    $('#results').textContent = n+' '+(n===1?'pet':'pets')+' found';
    $('#empty').hidden = !!n;
  }
  $('.filters').hidden = $('.search').hidden = false;
  for (const b of filters) b.onclick=()=>{filter=b.dataset.filter;refresh()};
  search.addEventListener('input',refresh);
  $('#empty button').onclick=()=>{filter=search.value='';refresh();search.focus()};
  const dialog=$('.portrait');
  let opener;
  function show(card,trigger) {
    const bio=$('.bio',card);
    if (!dialog.showModal) {bio.open=true;card.scrollIntoView();return}
    opener=trigger;
    const head=$('.pet-visual',card).cloneNode(true), copy=$('.pet-content',card).cloneNode(true);
    $('h2',copy).id='profile-name';
    $('.detail').replaceChildren(head,copy);
    dialog.dataset.petId=card.dataset.petId;
    dialog.showModal();
    dialog.scrollTop=0;
  }
  cards.forEach(card=>{
    const summary=$('summary',card);

    if(dialog.showModal) {
      summary.setAttribute('aria-haspopup','dialog');
      summary.onclick=e=>{e.preventDefault();show(card,summary)};
    }
  });
  for(const a of all('.friend')) {
    a.onclick=e=>{e.preventDefault();show($(a.hash),a)};
  }
  $('.close',dialog).onclick=()=>dialog.close();
  dialog.addEventListener('click',e=>{
    if(e.target!==dialog)return;
    const r=dialog.getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();
  });
  dialog.onclose=()=>{
    // A queued close event can arrive after another pet has opened.
    if (dialog.open) return;
    $('.detail').replaceChildren();
    opener?.focus({preventScroll:true});
  };
  window.addEventListener('pageshow',event=>{
    refresh();
    if(event.persisted && dialog.open)dialog.close();
  });
})();
