// Build each month's tools from the same Markdown used by search and print.
(() => {
  const one = (selector, parent = document) => parent.querySelector(selector);
  const all = (selector, parent = document) => Array.from(parent.querySelectorAll(selector));
  const campaigns = all('.campaign');
  if (!campaigns.length) return;
  const key = 'awareness-playbook:campaigns:';
  const get = (id, fallback) => {
    try { return JSON.parse(localStorage.getItem(key + id)) ?? fallback; }
    catch { return fallback; }
  };
  function store(id, value) {
    try { localStorage.setItem(key + id, JSON.stringify(value)); }
    catch { say('Storage is unavailable. These changes apply only until you leave.'); }
  }
  let timer;
  function say(message) {
    clearTimeout(timer);
    one('.notice').textContent = message;
    timer = setTimeout(() => { one('.notice').textContent = ''; }, 3000);
  }
  const picker = one('.month-picker'), personal = one('#personal'), deck = one('#presenter');
  const buttons = all('[data-show]');
  const names = campaigns.map(c => one('h2',c).textContent.split(' · ')[0]);
  let campaign, part, month, slides, position;
  const hints = {
    plan: 'Weekly rollout',
    newsletter: 'Employee email · Check your placeholders before sending',
    webinar: '15 minutes · 5 slides with presenter notes',
    activity: 'Team exercise and chat reminder'
  };
  // Replace only text nodes, keeping names and contact details out of HTML and URLs.
  const slots = [];
  const walker = document.createTreeWalker(one('.materials'), NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const text = walker.currentNode.data;
    if (/\[Organization\]|\[reporting channel\]/.test(text)) slots.push([walker.currentNode,text]);
  }
  let details = get('details',{});
  function fill() {
    for (const [node,template] of slots) {
      node.data = template.replace(/\[Organization\]|\[reporting channel\]/g, slot =>
        (slot === '[Organization]' ? details.organization : details.channel) || slot);
    }
    if (part) { setHint(); updateEdition(); }
  }
  one('#customize').onclick = () => {
    const fields = one('form',personal).elements;
    fields.organization.value = details.organization || '';
    fields.channel.value = details.channel || '';
    personal.showModal();
  };
  one('form',personal).onsubmit = e => {
    e.preventDefault();
    const values = e.currentTarget.elements;
    details = {organization:values.organization.value.trim(),channel:values.channel.value.trim()};
    store('details',details);
    fill();
    personal.close();
  };
  one('[data-clear]',personal).onclick = () => {
    one('form',personal).reset();
    one('form',personal).requestSubmit();
  };
  all('[data-cancel]').forEach(b => b.onclick = () => b.closest('dialog').close());
  const editions = window.monthlyNewsletters;
  const tools = one('#edition-tools'), preview = one('.edition');
  const canvas = one('canvas',preview), status = one('#edition-status');
  const pngButton = one('#png'), annualButton = one('#annual');
  let format = editions ? 'graphic' : 'email';
  let revision = 0, creatingZip = false;
  const isLetter = () => part.dataset.part === 'newsletter';
  const isGraphic = () => isLetter() && format === 'graphic';

  // Draw to a detached canvas. A slow font or image load must never replace
  // a more recent selection or let someone save the previous month's issue.
  async function updateEdition() {
    const ticket = ++revision;
    tools.hidden = !isLetter() || !editions;
    preview.hidden = !isGraphic();
    one('.materials').hidden = isGraphic();
    all('[data-format]').forEach(b => b.setAttribute('aria-pressed',String(b.dataset.format === format)));
    annualButton.disabled = creatingZip;
    if (!isLetter() || !editions) return;
    pngButton.disabled = true;
    canvas.hidden = true;
    status.hidden = false;
    status.textContent = 'Preparing the newsletter…';
    try {
      const sheet = document.createElement('canvas');
      const transcript = await editions.draw(sheet,month,names[month],details);
      if (ticket !== revision) return;
      canvas.getContext('2d',{alpha:false}).drawImage(sheet,0,0);
      canvas.setAttribute('aria-label',names[month]+' employee newsletter');
      one('#edition-transcript').textContent = transcript;
      status.hidden = true;
      canvas.hidden = false;
      pngButton.disabled = false;
    } catch {
      if (ticket !== revision) return;
      status.textContent = 'The image could not load. Switch to Email text or reload to try again.';
    }
  }
  function setFormat(next) {
    format = next;
    updateEdition();
    setHint();
  }
  all('[data-format]').forEach(b => b.onclick = () => setFormat(b.dataset.format));
  function saveFile(blob,name) {
    const link = document.createElement('a');
    link.download = name;
    link.href = URL.createObjectURL(blob);
    link.click();
    setTimeout(()=>URL.revokeObjectURL(link.href),30000);
  }
  pngButton.onclick = async () => {
    const name = editions.filename(month,names[month]);
    try { saveFile(await editions.png(canvas),name); }
    catch { say('Could not save the image. Try printing the graphic instead.'); }
  };
  annualButton.onclick = async () => {
    creatingZip = annualButton.disabled = true;
    const label = one('span',annualButton);
    try {
      const zip = await editions.annual(names,details,n => {
        label.textContent = 'Saving '+n+' of '+names.length;
      });
      saveFile(zip,'cyber-awareness-newsletters.zip');
    } catch { say('Could not create the ZIP. Download each PNG separately.'); }
    finally {
      creatingZip = annualButton.disabled = false;
      label.textContent = 'All 12 (ZIP)';
    }
  };
  function setHint() {
    let text = hints[part.dataset.part];
    if (part.dataset.part === 'plan') text += ' · ' + all('.week:checked',part).length + ' of 4 weeks complete';
    if (part.dataset.part === 'newsletter' && details.organization && details.channel) text = 'Employee email · Personalized';
    if (isGraphic()) text = '1440 × 1860 PNG · ' + (details.organization || details.channel ? 'Personalized' : 'Use Personalize to add your contact details');
    one('#asset-hint').textContent = text;
  }
  campaigns.forEach((section,i) => {
    const button = document.createElement('button');
    button.textContent = names[i].slice(0,3);
    button.title = one('h2',section).textContent;
    button.setAttribute('aria-label',button.title);
    button.onclick = () => navigate(i,part.dataset.part);
    picker.append(button);
    const progressKey = 'plan:' + section.dataset.month;
    const marked = get(progressKey,[]);
    all('[data-part=plan] tbody tr',section).forEach((row,j) => {
      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.className = 'week';
      checkbox.setAttribute('aria-label','Complete ' + names[i] + ' week ' + (j+1));
      checkbox.checked = !!marked[j];
      checkbox.onchange = () => {
        store(progressKey,all('.week',section).map(box=>box.checked));
        setHint();
      };
      row.cells[0].prepend(checkbox);
    });
    all('.slide',section).forEach((slide,j) => {
      const step = document.createElement('small');
      step.className = 'slide-tag';
      step.textContent = 'Slide ' + (j+1) + ' · ' + slide.dataset.time;
      slide.prepend(step);
    });
  });
  function select(index, kind) {
    month = index;
    campaign = campaigns[month];
    part = all('.material',campaign).find(node=>node.dataset.part===kind) || one('.material',campaign);
    campaigns.forEach(c => {c.hidden = c !== campaign;});
    all('.material',campaign).forEach(node => {node.hidden = node !== part;});
    [...picker.children].forEach((b,i) => b.setAttribute('aria-pressed',String(i===month)));
    buttons.forEach(b => b.setAttribute('aria-pressed',String(b.dataset.show===part.dataset.part)));
    one('#month-label').textContent = names[month] + ' · Campaign ' + String(month+1).padStart(2,'0');
    one('#campaign-title').textContent = one('h2',campaign).textContent.split(' · ').slice(1).join(' · ');
    one('#month-meta').replaceChildren(...all(':scope > p',campaign).map(p=>p.cloneNode(true)));
    one('#following span').textContent = names[(month+1)%12];
    one('#present').hidden = part.dataset.part !== 'webinar';
    updateEdition();
    one('#copy-material span').textContent = isLetter() ? 'Copy email' : part.dataset.part === 'activity' ? 'Copy chat post' : 'Copy ' + one('h3',part).textContent.toLowerCase();
    setHint();
  }
  function navigate(i, kind) {
    const anchor = campaigns[i].dataset.month + (kind==='plan' ? '' : '-' + kind);
    if (location.hash !== '#' + anchor) history.pushState(null,'','#'+anchor);
    select(i,kind);
  }
  function route() {
    const dest = document.getElementById(location.hash.slice(1));
    const group = dest?.closest('.campaign');
    select(group ? campaigns.indexOf(group) : new Date().getMonth(), dest?.closest('.material')?.dataset.part || 'plan');
    if (dest?.tagName === 'H4') requestAnimationFrame(()=>dest.scrollIntoView({block:'center'}));
  }
  buttons.forEach(b => b.onclick = () => navigate(month,b.dataset.show));
  one('#following').onclick = () => {
    navigate((month+1)%12,part.dataset.part);
    picker.scrollIntoView({block:'start'});
  };
  addEventListener('hashchange',route);
  addEventListener('popstate',route);
  one('#print-material').onclick = () => window.print();
  function plainText(root) {
    const lines = [];
    for (const el of all('h4,p,li,tr,.slide-tag',root)) {
      if (el.matches('tr')) lines.push([...el.cells].map(cell=>cell.textContent.trim()).join(' | '));
      else if (el.matches('li')) {
        const letter=String.fromCharCode(65+[...el.parentNode.children].indexOf(el));
        lines.push((el.parentNode.matches('ol') ? letter+'. ' : '• ') + el.textContent.trim());
      } else {
        const a = one('a',el);
        lines.push(el.textContent.trim() + (a ? ' '+a.href : ''));
      }
    }
    return lines.join('\n\n');
  }
  one('#copy-material').onclick = async () => {
    const target=one('.post',part) || part;
    try {
      await navigator.clipboard.writeText(plainText(target));
      say(part.dataset.part === 'activity' ? 'Chat post copied' : one('h3',part).textContent+' copied');
    } catch {
      if (isGraphic()) setFormat('email');
      getSelection().selectAllChildren(target);
      say('Content selected. Use your device’s Copy command.');
    }
  };
  // A self-contained, printable HTML handout includes all four materials and notes.
  one('#download').onclick = async () => {
    const slug = campaign.dataset.month;
    const button = one('#download');
    button.disabled = true;
    const copy = campaign.cloneNode(true);
    all('[hidden]',copy).forEach(el=>el.hidden=false);
    all('.week',copy).forEach((box,i)=>box.replaceWith(all('.week',campaign)[i].checked?'[x] ':'[ ] '));
    const file = document.implementation.createHTMLDocument(names[month]+' awareness campaign');
    file.documentElement.lang = 'en';
    const charset = file.createElement('meta');
    charset.setAttribute('charset','utf-8');
    file.head.prepend(charset);
    const css = file.createElement('style');
    css.textContent = 'body{max-width:840px;margin:36px auto;padding:0 18px;font:17px/1.6 system-ui;color:#152922}h2{font-size:32px}h3{font-size:25px;border-bottom:3px solid #9ecf63}table{border-collapse:collapse}th,td{padding:9px;text-align:left;border:1px solid #cbd7cf;vertical-align:top}blockquote,.post,.answer{background:#f2f7ed;margin:1em 0;padding:1px 14px}ol{list-style:upper-alpha}.slide{border:1px solid #cbd7cf;padding:18px;border-radius:12px;margin:18px 0;break-inside:avoid}h4{font-size:20px;margin:.6em 0}.material+.material{break-before:page}tr{break-inside:avoid}a{color:#176544}';
    css.textContent += '.graphic{display:block;width:100%;max-width:74vh;height:auto;margin:auto;break-before:page;break-inside:avoid}.graphic+.material{break-before:page}@media screen{.graphic{max-width:100%;margin-top:36px}table{overflow-wrap:anywhere}body{overflow-wrap:anywhere}}';
    file.head.append(css);
    const meta=file.createElement('meta');
    meta.name='viewport';meta.content='width=device-width,initial-scale=1';
    file.head.append(meta);
    if (editions) {
      const sheet = document.createElement('canvas');
      try {
        const alt = await editions.draw(sheet,month,names[month],details);
        const image = file.createElement('img');
        image.alt = alt;
        image.className = 'graphic';
        image.src = sheet.toDataURL('image/png');
        one('[data-part=newsletter]',copy).before(image);
      } catch {
        say('The image was unavailable. Your pack includes the email text.');
      }
    }
    file.body.append(copy);
    const blob = new Blob(['<!doctype html>',file.documentElement.outerHTML],{type:'text/html;charset=utf-8'});
    button.disabled = false;
    saveFile(blob,'awareness-'+slug+'.html');
  };
  function showSlide(index) {
    position=index;
    const slide=slides[index].cloneNode(true);
    all('blockquote,.slide-tag',slide).forEach(node=>node.remove());
    all('[id]',slide).forEach(node=>node.removeAttribute('id'));
    const answer=one('.answer',slide);
    if (answer) {
      answer.hidden=true;
      const reveal=document.createElement('button');
      reveal.className='pb-btn';
      reveal.textContent='Reveal answer';
      reveal.onclick=()=>{
        answer.hidden=false;
        reveal.remove();
        one('#next-slide').focus({preventScroll:true});
        answer.scrollIntoView({block:'nearest'});
      };
      slide.append(reveal);
    }
    one('.deck-top span').textContent = names[month] + ' · ' + slide.dataset.time;
    one('.screen').replaceChildren(slide);
    one('.screen').scrollTop=0;
    one('.deck-progress').textContent = (index+1)+' / '+slides.length;
    one('#back-slide').disabled=index===0;
    one('#next-slide span').textContent=index+1===slides.length ? 'Finish' : 'Next';
  }
  one('#present').onclick = () => {
    slides=all('.slide',part);
    showSlide(0);
    deck.showModal();
    one('#next-slide').focus();
  };
  one('#next-slide').onclick = () => position+1===slides.length ? deck.close() : showSlide(position+1);
  one('#back-slide').onclick = () => {if(position>0) showSlide(position-1);};
  document.addEventListener('keydown',e=>{
    if (!deck.open || e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.key!=='ArrowRight' && e.key!=='ArrowLeft') return;
    e.preventDefault();
    one(e.key==='ArrowRight' ? '#next-slide' : '#back-slide').click();
  });
  fill();
  route();
  one('.program-library').classList.add('ready');
})();
