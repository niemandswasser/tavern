'use strict';
(() => {
  const section=document.querySelector('#page-themes');
  const variants=[
    {name:'Ayu',id:'ayu',accent:'#e6b450',description:'Тёмная основа и золотистые акценты.'},
    {name:'Lobster',id:'lobster',accent:'#ef535b',description:'Синевато-тёмная основа и коралловые акценты.'},
    {name:'Oscurange',id:'oscurange',accent:'#e8b18b',description:'Почти чёрная основа и тёплые оранжевые акценты.'},
    {name:'Raycast',id:'raycast',accent:'#f45b5d',description:'Графитовая основа и красные акценты.'},
    {name:'Temple',id:'temple',accent:'#c9df1b',description:'Тёмно-зелёная основа и лаймовые акценты.'}
  ];
  section.querySelector('#folio-choices').innerHTML=variants.map((v,i)=>`<button class="classic" type="button" data-theme-choice="${v.id}" aria-pressed="${i===0}"><i style="background:${v.accent}" aria-hidden="true"></i>${v.name}</button>`).join('');
  const picker=document.createElement('select');picker.id='folio-mobile-choice';picker.className='folio-mobile-choice';picker.setAttribute('aria-label','Расцветка Folio');
  for(const v of variants)picker.add(new Option(`Folio ${v.name}`,v.id));section.querySelector('#folio-choices').after(picker);
  section.querySelector('#folio-cards').innerHTML=variants.map((v,i)=>{
    const json=`Folio ${v.name} - SillyTavern.json`,jpg=`${v.name}.jpg`;
    return `<article class="preset-card folio-card" data-theme-card="${v.id}" aria-labelledby="folio-${v.id}-title" ${i?'hidden':''}>
      <div class="preset-card-bar"><span>Тема для SillyTavern</span><span>FOLIO · ${v.name.toUpperCase()}</span></div>
      <div class="preset-card-body"><div class="preset-file-heading"><img src="assets/icons/paint_file-4.png" alt=""><div><span class="preset-edition">SILLYTAVERN · THEME</span><h2 id="folio-${v.id}-title">Folio ${v.name}</h2></div></div><p class="preset-description">${v.description}</p>
        <div class="preset-download-row"><a class="classic preset-download" id="folio-${v.id}-download" data-theme-file="${json}" href="assets/themes/${json}" download="${json}" aria-label="Скачать тему Folio ${v.name} (.json)"><img src="assets/icons/notepad_file-2.png" alt="">Скачать JSON</a><a class="classic preset-post" id="folio-${v.id}-image" data-theme-file="${jpg}" href="assets/themes/${jpg}" download="${jpg}" aria-label="Скачать картинку-превью Folio ${v.name} (.jpg)"><img src="assets/icons/paint_file-4.png" alt="">Скачать картинку</a></div>
        <figure class="folio-preview"><a href="assets/themes/${jpg}" target="_blank" rel="noopener noreferrer" aria-label="Открыть превью Folio ${v.name} крупнее"><img src="assets/themes/${jpg}" alt="Превью темы Folio ${v.name}: ${v.description}" width="1280" height="950" loading="lazy"></a><figcaption>Нажми на превью, чтобы открыть его крупнее.</figcaption></figure>
      </div></article>`;
  }).join('');
  function select(id){
    const selected=variants.find(v=>v.id===id);if(!selected)return;
    for(const choice of section.querySelectorAll('[data-theme-choice]'))choice.setAttribute('aria-pressed',String(choice.dataset.themeChoice===id));
    for(const card of section.querySelectorAll('[data-theme-card]'))card.hidden=card.dataset.themeCard!==selected.id;
    picker.value=id;
    section.querySelector('#folio-selection').textContent=`Выбрана Folio ${selected.name}`;
  }
  section.addEventListener('click',event=>{const button=event.target.closest('[data-theme-choice]');if(button)select(button.dataset.themeChoice);});
  picker.addEventListener('change',()=>select(picker.value));
})();
