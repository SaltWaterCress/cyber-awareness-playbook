// The graphic editions use shorter copy than the email. The same text also
// supplies an accessible transcript. Each entry corresponds to one art tile.
(() => {
  'use strict';
  const issues = [
    {
      topic: 'Policy refresh', title: ['Where would', 'you report it?'],
      lead: 'A sign-in alert arrives on your way to a meeting. The only support number you can see is in the alert itself.',
      question: 'Can you find the right contact in 30 seconds?',
      answer: 'Try it now. Start at the staff portal and time how long it takes to find the reporting instructions.',
      heading: 'Find help quickly',
      steps: [
        ['Start somewhere familiar', 'Open your usual staff portal bookmark. Leave the links in the alert alone.'],
        ['Check the current policy', 'Find the reporting instructions and save a way to reach support from your phone.'],
        ['Tell the team what happened', 'Include the time and anything you opened. Keep passwords and codes private.']
      ]
    },
    {
      topic: 'Payment fraud', title: ['New bank', 'details?'],
      lead: 'A familiar supplier asks you to pay today’s invoice into a new account. Everything else looks right.',
      question: 'Is a reply in the same email thread enough?',
      answer: 'No. Someone else could be reading the supplier’s inbox. A call to a number already on file gives you an independent check.',
      heading: 'Before you pay',
      steps: [
        ['Pause the transfer', 'Hold the payment and the account change, even if the deadline is close.'],
        ['Call a known contact', 'Use the number in your supplier records. Ask them to confirm the change.'],
        ['Follow the approval process', 'If money may have gone to the wrong account, alert finance and security immediately.']
      ]
    },
    {
      topic: 'Sensitive files', title: ['Who can see', 'that file?'],
      lead: 'You’re sharing a payroll file. Two people have the same first name, and the app suggests a link anyone can open.',
      question: 'What if you sent it to the wrong person?',
      answer: 'Restrict access if you can and report the mistake right away. Describe the data involved without attaching the file again.',
      heading: 'Before you share',
      steps: [
        ['Confirm the recipient', 'Check the full address and department in the staff directory.'],
        ['Share only what they need', 'Remove unrelated rows, extra tabs and personal details from the copy you share.'],
        ['Check the permissions', 'Use an approved workspace. Limit access to named people and review the final list.']
      ]
    },
    {
      topic: 'Sign-in security', title: ['Did you start', 'that sign-in?'],
      lead: 'Your phone asks you to approve a login while you’re making coffee. You haven’t tried to sign in.',
      question: 'What if you already tapped Approve?',
      answer: 'Contact security immediately. Give the time and the account involved so the team can check for unauthorized access.',
      heading: 'Handle a surprise prompt',
      steps: [
        ['Deny the request', 'Reject any sign-in you didn’t start. Repeated prompts are a reason to report it.'],
        ['Keep codes private', 'If a caller asks for a code, hang up and call support using the staff directory.'],
        ['Review your options', 'Open account settings directly. Check which passkeys or security keys IT supports.']
      ]
    },
    {
      topic: 'Work and travel', title: ['Taking work', 'on the road?'],
      lead: 'An early train, a crowded carriage and a confidential call. What should you plan before you leave?',
      question: 'Your laptop bag is missing. Search first?',
      answer: 'Report the loss as soon as you notice it. Tell support where and when you last had the device. You can keep looking while they respond.',
      heading: 'Pack these habits',
      steps: [
        ['Prepare before departure', 'Check the travel policy, update devices and save a backup support number.'],
        ['Choose a private spot', 'Move sensitive calls away from bystanders. Check who can see your screen.'],
        ['Keep devices close', 'Lock the screen when you step away. Take your bag with you, even on short breaks.']
      ]
    },
    {
      topic: 'Midyear review', title: ['What makes a', 'useful report?'],
      lead: 'An unexpected file opens, then disappears. You’re unsure what happened. Your observations can help the team investigate.',
      question: 'Do you need proof before reporting?',
      answer: 'No. Tell the team what you saw. There’s no need to reopen a suspicious file or test a link to see what it does.',
      heading: 'Include three details',
      steps: [
        ['What you noticed', 'Describe the message, file or unusual behavior. Mention where you saw it.'],
        ['When it happened', 'Give the date and approximate time. Include your time zone if your team works across regions.'],
        ['What you did', 'Say if you clicked, replied or shared information. Leave out passwords and codes.']
      ]
    },
    {
      topic: 'AI at work', title: ['Before you', 'paste into AI'],
      lead: 'A meeting transcript needs a summary. It includes client names and a project that hasn’t been announced.',
      question: 'Can you put any file in an approved tool?',
      answer: 'No. Check the data rules too. A tool approved for public material may still be off limits for client details.',
      heading: 'Check the tool and data',
      steps: [
        ['Confirm the workspace', 'Use the approved tool and work account. Look up which data types are allowed.'],
        ['Limit what you share', 'Leave out sensitive data unless permitted. Practice with fictional examples.'],
        ['Review the result', 'Compare names, dates and decisions with the source before sharing a summary.']
      ]
    },
    {
      topic: 'Visitor access', title: ['A welcome', 'at the door'],
      lead: 'A visitor carrying boxes asks you to hold a secure door. They say a colleague is expecting them upstairs.',
      question: 'What can you say without sounding rude?',
      answer: '“Welcome! Reception can call your host and get you a visitor badge. Let me show you where to check in.”',
      heading: 'Help visitors check in',
      steps: [
        ['Use your badge for yourself', 'Keep your badge with you. Report a lost badge right away.'],
        ['Point out reception', 'Let the front desk confirm the visit and arrange the correct access.'],
        ['Put safety first', 'If someone insists on entering, step away and contact site security. Avoid confrontation.']
      ]
    },
    {
      topic: 'Security champions', title: ['Can every', 'shift report?'],
      lead: 'A new teammate works nights without a laptop. The reporting instructions assume everyone has access to a desktop.',
      question: 'Should you discuss a real incident in a team meeting?',
      answer: 'Send it directly to the response team. Use a made-up example to discuss what makes reporting difficult.',
      heading: 'Try a team walkthrough',
      steps: [
        ['Find the reporting route', 'Ask a teammate to show how they would reach security during their usual shift.'],
        ['Look for a barrier', 'Can people find the button on a phone? Is the after-hours contact easy to locate?'],
        ['Share one improvement', 'Tell your manager or security champion which step was unclear and what would help.']
      ]
    },
    {
      topic: 'Cybersecurity Awareness Month', title: ['The first', '60 seconds'],
      lead: 'An urgent message asks for a confidential file. Your next meeting starts in a minute, and the usual approval is missing.',
      question: 'How would you report it in one sentence?',
      answer: 'Try this example. “At 9 AM I received an unexpected request for payroll data in chat. I haven’t shared the file.”',
      heading: 'When a request feels off',
      steps: [
        ['Pause before replying', 'Leave the file where it is. Avoid opening links or attachments in the request.'],
        ['Verify another way', 'Call the person using the staff directory or reach them through a familiar work channel.'],
        ['Report your concern', 'Describe the request, the time and any action you took. It’s fine to be unsure.']
      ]
    },
    {
      topic: 'Delivery scams', title: ['Expecting', 'a parcel?'],
      lead: 'A text asks for a small redelivery fee. You really are waiting for a package, and the message looks convincing.',
      question: 'Does a familiar delivery logo prove it’s real?',
      answer: 'No. Anyone can copy a logo. Find the tracking number in your original order and use it on the carrier’s official site.',
      heading: 'Check the delivery',
      steps: [
        ['Leave the link alone', 'Avoid using the payment link or phone number in the unexpected message.'],
        ['Check the original order', 'Open the retailer’s app yourself. For a work parcel, ask purchasing or reception.'],
        ['Act quickly if you paid', 'Call your card issuer through a trusted number. Tell security if work details were involved.']
      ]
    },
    {
      topic: 'Holiday coverage', title: ['Before you', 'sign off'],
      lead: 'A payment needs approval while your team is away. Does everyone know who can make that decision?',
      question: 'What belongs in an automatic reply?',
      answer: 'Keep it brief. Give your return date and an approved contact for urgent requests. Leave out travel plans and internal details.',
      heading: 'Plan a safe handover',
      steps: [
        ['Agree on cover', 'Confirm who can approve urgent decisions and where colleagues can reach them.'],
        ['Delegate access properly', 'Use the official delegation process. Keep passwords and sign-in codes private.'],
        ['Check holiday support', 'Save the after-hours reporting route. Raise concerns promptly, even during the break.']
      ]
    }
  ];

  // The sprite is loaded only for previews and downloads, never on guide pages.
  const art = new Image();
  const mark = document.querySelector('.identity img');
  const source = new URL('../images/months.webp', document.currentScript.src);
  let ready;
  function assets() {
    if (!ready) {
      art.src = source.href;
      ready = Promise.all([
        art.decode(), mark.decode(),
        document.fonts.load('500 36px "DM Sans"'),
        document.fonts.load('800 96px "DM Sans"')
      ]).catch(error => {
        ready = null;
        throw error;
      });
    }
    return ready;
  }
  const colors = [
    ['#c4f578','#246248'], ['#ffd050','#915009'], ['#ffaf77','#a8400f'],
    ['#8addf9','#12627a'], ['#ffda63','#875200'], ['#9ce4c8','#11604f'],
    ['#94dcff','#005883'], ['#c4f578','#246248'], ['#ffb07d','#973b10'],
    ['#ffce40','#915009'], ['#a7e8d1','#185d48'], ['#abe4fc','#155a80']
  ];
  const ink = '#0d312a', paper = '#ffffff', text = '#243e37';
  // Use measurements from the actual font so text also fits with a system
  // fallback, custom contact strings, and translated organization names.
  function typography(ctx) {
    function font(size, weight, tracking = 0) {
      ctx.font = weight + ' ' + size + 'px "DM Sans", sans-serif';
      ctx.letterSpacing = tracking + 'px';
    }
    const width = value => ctx.measureText(value).width;
    function line(value,x,y,size,weight,color,limit,spacing = 0) {
      font(size,weight,spacing);
      ctx.fillStyle = color;
      ctx.fillText(value,x,y,limit);
    }
    function wrap(value, limit) {
      const lines = [];
      let current = '';
      for (const word of value.split(/\s+/u)) {
        const next = current ? current + ' ' + word : word;
        if (width(next) <= limit) { current = next; continue; }
        if (current) lines.push(current);
        current = '';
        for (const ch of word) {
          if (width(current + ch) > limit) {
            lines.push(current);
            current = '';
          }
          current += ch;
        }
      }
      if (current) lines.push(current);
      return lines;
    }
    function block(value,x,top,w,h,size,weight,color,leading=1.24,spacing=0) {
      let rows;
      do {
        font(size,weight,spacing);
        rows = wrap(value,w);
        if ((1+(rows.length-1)*leading)*size <= h) break;
        size--;
      } while (size > 1);
      rows.forEach((row,i) => line(row,x,top + size*(.82 + i*leading),size,weight,color,w,spacing));
      return top + size*(1+(rows.length-1)*leading);
    }
    return {line,font,width,block};
  }
  async function draw(canvas, month, name, details) {
    await assets();
    const data = issues[month], [accent,deep] = colors[month];
    const contact = details.channel || 'Use your organization’s usual security reporting channel.';
    const org = details.organization || '';
    canvas.width = 1440;
    canvas.height = 1860;
    const ctx = canvas.getContext('2d',{alpha:false});
    const {line, font, width, block} = typography(ctx);
    function rect(x,y,w,h,color) {
      ctx.fillStyle = color;
      ctx.fillRect(x,y,w,h);
    }
    function disc(x,y,r,color) {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(x,y,r,0,Math.PI*2);
      ctx.fill();
    }
    function stripes(x,y,color) {
      ctx.save();
      ctx.translate(x,y);
      ctx.transform(1,0,-.34,1,0,0);
      for (let j=0;j<3;j++) rect(j*17,0,9,27,color);
      ctx.restore();
    }
    const number = String(month + 1).padStart(2,'0');
    rect(0,0,1440,1860,paper);
    rect(0,0,1440,128,ink);
    ctx.drawImage(mark,66,29,64,70);
    line('Cyber Awareness and Training',150,80,44,740,paper,800,-1.3);
    ctx.textAlign = 'right';
    line(name.toUpperCase()+'   /   '+number,1370,76,32,740,accent,410,2.5);
    ctx.textAlign = 'left';

    // Hero and scenario. Each cell of the illustration sheet is square.
    const tile = art.naturalWidth / 3;
    const left = (month % 3)*tile, top = Math.floor(month/3)*tile;
    ctx.drawImage(art,left,top,tile,tile,865,183,530,530);
    stripes(79,205,deep);
    line(data.topic.toUpperCase(),140,230,29,800,deep,700,2.4);
    let size = 116;
    do { font(size,820,-4); size--; }
    while (Math.max(...data.title.map(width))>780 && size>55);
    size++;
    const titleY = 477;
    rect(65,titleY-20,width(data.title[1])+12,32,accent);
    data.title.forEach((str,i) => line(str,68,titleY-(1-i)*size,size,820,ink,790,-4));
    block(data.lead,70,532,760,195,39,480,text,1.27,-.34);

    // Question column and practical steps.
    rect(0,770,528,840,accent);
    rect(528,770,912,2,'#cbd9d2');
    disc(91,866,33,ink);
    ctx.textAlign = 'center';
    line('?',91,883,46,800,accent,45);
    ctx.textAlign = 'left';
    line('QUICK CHECK',146,878,30,800,ink,344,2.2);
    const end = block(data.question,60,957,414,231,49,760,ink,1.12,-1.2);
    rect(60,end+44,86,6,ink);
    block(data.answer,60,end+94,410,1548-end-94,36,520,ink,1.3,-.22);
    line(data.heading,590,881,56,790,ink,790,-1.6);
    data.steps.forEach(([heading,detail],i) => {
      const y = 930+i*222;
      if (i) rect(590,y-23,784,2,'#dce5e1');
      disc(624,y+27,33,accent);
      ctx.textAlign='center';
      line(String(i+1),624,y+40,36,810,ink,51);
      ctx.textAlign='left';
      line(heading,687,y+39,39,750,ink,687,-.85);
      block(detail,687,y+60,688,124,34,460,text,1.21,-.15);
    });

    // Keep all optional personal details inside the exported bitmap.
    rect(0,1610,1440,250,ink);
    stripes(78,1664,accent);
    line('REPORT A CONCERN',142,1689,30,800,accent,420,2.2);
    if (org) {
      ctx.textAlign='right';
      line(org,1372,1689,33,620,paper,800,-.3);
      ctx.textAlign='left';
    }
    block(contact,68,1722,1306,100,46,630,paper,1.14,-.55);
    return [
      name, data.topic, data.title.join(' '), data.lead, data.question, data.answer,
      data.heading, ...data.steps.flat(), 'Report a concern', org, contact
    ].filter(Boolean).join(' ');
  }

  function png(canvas) {
    return new Promise((resolve,reject) => canvas.toBlob(blob => {
      if (blob) resolve(blob);
      else reject(new Error('Image export failed'));
    }, 'image/png'));
  }
  function filename(month, name) {
    return String(month+1).padStart(2,'0')+'-'+name.toLowerCase()+'-newsletter.png';
  }

  // PNGs are already compressed. Use ZIP's stored method and fixed ASCII
  // filenames. Build one entry at a time so mobile devices reuse one canvas.
  const crcTable = Uint32Array.from({length:256}, (_,n) => {
    for (let bit=0;bit<8;bit++) n=(n>>>1)^((n&1) ? 0xedb88320 : 0);
    return n;
  });
  function crc32(bytes) {
    let crc=0xffffffff;
    for (const byte of bytes) crc=(crc>>>8)^crcTable[(crc^byte)&255];
    return (crc^0xffffffff)>>>0;
  }
  function header(length, signature) {
    const view=new DataView(new ArrayBuffer(length));
    view.setUint32(0,signature,true);
    return view;
  }
  async function annual(names,details,onProgress) {
    const page=document.createElement('canvas');
    const files=[],index=[];
    let offset=0, size=0;
    for (const [i,name] of names.entries()) {
      onProgress(i+1);
      await draw(page,i,name,details);
      const data=new Uint8Array(await (await png(page)).arrayBuffer());
      const title=new TextEncoder().encode(filename(i,name));
      const entry=header(30,0x04034b50);
      entry.setUint16(4,20,true);
      entry.setUint16(12,33,true); // 1980-01-01, the earliest ZIP date
      entry.setUint32(14,crc32(data),true);
      entry.setUint32(18,data.length,true);
      entry.setUint32(22,data.length,true);
      entry.setUint16(26,title.length,true);
      const central=header(46,0x02014b50);
      central.setUint16(4,20,true);
      new Uint8Array(central.buffer,6,26).set(new Uint8Array(entry.buffer,4));
      central.setUint32(42,offset,true);
      files.push(entry,title,data);
      index.push(central,title);
      offset+=entry.byteLength+title.length+data.length;
      size+=central.byteLength+title.length;
    }
    const end=header(22,0x06054b50);
    end.setUint16(8,names.length,true);
    end.setUint16(10,names.length,true);
    end.setUint32(12,size,true);
    end.setUint32(16,offset,true);
    return new Blob([...files,...index,end],{type:'application/zip'});
  }
  window.monthlyNewsletters = { draw, png, filename, annual };
})();
