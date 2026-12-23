'use strict';
(() => {
  // Add newer entries at the top. The same text is displayed and saved as TXT.
  const history = `ИСТОРИЯ ОБНОВЛЕНИЙ

23.12.2026
Обновлён Silly Wardrobe 3.0.
- Сора добавила нормальную поддержку пропорций из тега картинки в NovelAI. Ratio можно оставить на откуп модели или зафиксировать, как раньше. Спасибо, Сора!
- Нормальная поддержка НБ 3.
- Поправлены алиасы. В ключах совпадения по умолчанию стоит имя бота или персоны. Его можно заменить, дополнить своими алиасами или удалить.
- Исправлена отправка одежды.
Пост: https://t.me/nimdatrashcan/564
Сора: https://t.me/sorathem
GitHub: https://github.com/niemandswasser/sillywardrobe3-0
Хуман, забирай с GitHub или обновляй уже установленное расширение.

21.12.2026
Ренри развесила гирлянду и включила снег на рабочем столе.
На главной тикают часики до Нового года. Всё это можно отключить в «Пуске».
В «Картинках» появилась фотка с балкона. Бенгальский огонь ещё тёплый. (¬‿¬)

20.12.2026
На сайт добавлены темы Folio: Ayu, Lobster, Oscurange, Raycast и Temple.
Можно выбрать расцветку, посмотреть превью и скачать JSON или картинку.
Пост: https://t.me/nimdatrashcan/539

25.11.2026
Обновлён Silly Wardrobe 3.0.
Картинки с нарядами теперь хранятся отдельно, а не в settings.
Чтобы перенести уже имеющиеся шмотки: Гардероб → Управление гардеробом → Чистка файлов.
Там видно, что накопилось, и можно перенести существующие файлы.
Пост: https://t.me/nimdatrashcan/544
Обновление на GitHub: https://github.com/niemandswasser/sillywardrobe3-0

20.11.2026
Добавлен русский перевод корейского расширения ST-DicePlot.
Кубики бросаются случайно, без LLM; успех действия определяет модель по контексту.
Пост: https://t.me/nimdatrashcan/536
GitHub: https://github.com/niemandswasser/ST-DicePlot

17.11.2026
Добавлен актуальный пресет GODDESS LITE v5.55 и памятка по часам и инфоблокам.

03.11.2026
В расширения добавлен LLM-переводчик Late-Translate.

23.10.2026
Добавлена Renri Survivors: автоатака, улучшения и босс.

22.10.2026
Сайт полностью обновлен.
`;
  const win=document.createElement('section');win.id='updates-window';win.className='window updates-window';win.hidden=true;win.setAttribute('aria-label','История обновлений — Блокнот');
  win.innerHTML=`<header class="titlebar" data-drag="updates-window"><img src="assets/icons/notepad_file-2.png" alt=""><strong>обновления.txt — Блокнот</strong><div class="window-controls"><button data-updates-action="minimize" aria-label="Свернуть историю обновлений">_</button><button data-updates-action="maximize" aria-label="Развернуть историю обновлений">□</button><button data-updates-action="close" aria-label="Закрыть историю обновлений">×</button></div></header><div class="updates-filebar"><span>Текстовый документ</span><a class="classic" id="updates-download" download="обновления.txt">Сохранить .txt</a></div><pre class="updates-text" id="updates-text" tabindex="0" aria-label="Текст истории обновлений"></pre><footer class="updates-status"><span>Последнее обновление: 23.12.2026</span><span>UTF-8</span></footer>`;
  const text=win.querySelector('#updates-text');let cursor=0;
  for(const match of history.matchAll(/https?:\/\/[^\s]+/g)){
    text.append(document.createTextNode(history.slice(cursor,match.index)));
    const link=document.createElement('a');link.href=match[0];link.textContent=match[0];link.target='_blank';link.rel='noopener noreferrer';text.append(link);cursor=match.index+match[0].length;
  }
  text.append(document.createTextNode(history.slice(cursor)));
  win.querySelector('#updates-download').href=URL.createObjectURL(new Blob([history],{type:'text/plain;charset=utf-8'}));
  document.querySelector('#desktop').append(win);TavernDesktop.registerWindow(win);
  const task=document.createElement('button');task.id='updates-task';task.className='task-button';task.hidden=true;task.dataset.windowTarget=win.id;task.title='История обновлений';task.setAttribute('aria-label','История обновлений');task.innerHTML='<img src="assets/icons/notepad_file-2.png" alt=""><span>обновления.txt</span>';document.querySelector('.taskbar-space').before(task);
  function open(){win.hidden=false;task.hidden=false;TavernDesktop.bringToFront(win);TavernDesktop.closeStart();win.querySelector('#updates-text').focus({preventScroll:true});}
  function hide(close=false){win.hidden=true;task.classList.remove('active');if(close)task.hidden=true;}
  document.addEventListener('click',event=>{
    if(event.target.closest('[data-updates-open]'))open();
    const button=event.target.closest('[data-updates-action]');if(!button)return;
    if(button.dataset.updatesAction==='maximize')win.classList.toggle('maximized');
    else hide(button.dataset.updatesAction==='close');
  });
  task.addEventListener('click',()=>{if(win.hidden)open();else hide();});
  win.addEventListener('keydown',event=>{if(event.key==='Escape')hide(true);if((event.ctrlKey||event.metaKey)&&event.code==='KeyS'){event.preventDefault();win.querySelector('#updates-download').click();}});
})();
