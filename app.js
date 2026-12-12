'use strict';
const guides={
setup:[
 {
  "tab": "첫 화면",
  "title": "우리 반 설정부터 시작해요.",
  "text": "새로 사용한다면 ‘내 반 바로 설정하기’를 눌러 주세요. 먼저 둘러보고 싶다면 ‘샘플 반으로 먼저 써보기’로 가상 학생과 연습할 수 있어요.",
  "note": "샘플 기록은 실제 우리 반에 저장되지 않아요. 화면 위 ‘내 반 설정하러 가기’를 누르면 학년도 선택부터 시작합니다.",
  "images": [
   [
    "setup-welcome-104.png",
    "새 첫 화면 · 내 반 설정, 샘플 체험, 백업 복원 선택",
    "phone"
   ]
  ]
 },
 {
  "tab": "학년도",
  "title": "어느 학년도 기록을 시작할까요?",
  "text": "기록할 학년도를 선택하고 ‘다음’을 눌러 주세요. 학년도별로 명단과 출결 기록을 나누어 관리할 수 있어요.",
  "images": [
   [
    "setup-year-104.png",
    "학년도 선택 · 새 초기 설정 화면",
    "phone"
   ]
  ]
 },
 {
  "tab": "우리반 명단",
  "title": "이름은 한 줄에 한 명씩.",
  "text": "우리 반 학생 이름을 입력해 주세요. ‘가나다순’은 이름순으로, ‘입력순’은 입력한 순서대로 출석번호를 붙입니다.",
  "note": "최대 60명까지 입력할 수 있어요. 명단은 나중에도 ‘설정’에서 수정할 수 있습니다.",
  "images": [
   [
    "setup-roster-104.png",
    "학생 이름 입력과 출석번호 순서 선택",
    "phone"
   ]
  ]
 },
 {
  "tab": "청소 지각",
  "title": "조회에 늦으면 청소를 하나요?",
  "text": "우리 반에서 조회 지각자 청소를 운영한다면 ‘조회 지각 시 청소’를 체크해 주세요. 청소 지각 학생을 기록하고 달력 아래 오늘 청소 명단을 확인할 수 있어요.",
  "images": [
   [
    "setup-cleaning-104.png",
    "조회 지각 시 청소 여부 선택 · 흰색 체크",
    "phone"
   ]
  ]
 },
 {
  "tab": "비밀번호",
  "title": "앱에서 사용할 비밀번호를 설정해요.",
  "text": "앱을 열 때 사용할 숫자 4자리를 입력하고, 비밀번호 확인에 같은 번호를 한 번 더 입력해 주세요.",
  "note": "Google 계정 비밀번호와는 달라요. 입력한 숫자는 동그라미로 가려집니다.",
  "images": [
   [
    "setup-pin-104.png",
    "숫자 4자리 비밀번호 입력과 확인",
    "phone"
   ]
  ]
 },
 {
  "tab": "Google 연결",
  "title": "내 Google 계정을 연결해요.",
  "text": "‘Google 계정 연결’을 눌러 명단과 출결 기록을 암호화해 보관할 계정을 선택해 주세요. 기존 백업이 발견되면 복원하거나 새로 시작할지 선택할 수 있어요.",
  "note": "PC를 함께 쓴다면 PC에서도 같은 Google 계정으로 로그인해 주세요.",
  "images": [
   [
    "setup-google-104.png",
    "Google 계정 연결 · 새 초기 설정 화면",
    "phone"
   ]
  ]
 },
 {
  "tab": "설정 완료",
  "title": "준비가 끝나면 달력으로.",
  "text": "‘완료’를 누르면 달력이 열립니다. 날짜를 선택해 우리 반 출결 기록을 시작해 주세요.",
  "note": "연습은 자동으로 시작되지 않아요. 필요할 때 ‘설정 → 사용 가이드 다시 보기’에서 가상 학생으로 연습할 수 있습니다.",
  "images": [
   [
    "setup-done-104.png",
    "초기 설정 완료 · 완료 버튼으로 달력 이동",
    "phone"
   ]
  ]
 }
],
record:[
{tab:'STEP 01 · 학생 선택',title:'자리에 없는 학생을 체크해요.',text:'달력에서 기록할 날짜를 터치합니다. 조회 시간에 자리에 없는 학생이나 이후 결과·조퇴 등을 기록할 학생을 선택하고 ‘다음’을 눌러 주세요.',images:[['phone-students.png','STEP 01 학생 선택','phone']]},
{tab:'STEP 02 · 사유와 시간',title:'사유와 빠진 시간을 기록해요.',text:'선택한 학생의 사유, 구분, 해당 교시와 비고를 입력합니다. 필요한 교시는 여러 개 선택할 수 있어요. 입력한 뒤 ‘다음’을 눌러 주세요.',note:'청소 지각에만 해당하는 학생은 ‘청소 지각’만 체크해도 돼요. 사유와 구분을 따로 선택하지 않아도 됩니다.',images:[['phone-details.png','STEP 02 사유·구분·교시 입력','phone']]},
{tab:'STEP 03 · 확인과 저장',title:'서류까지 확인한 뒤 저장해요.',text:'오늘의 출결 현황을 한눈에 확인하고 우측 체크박스로 서류 제출 여부를 표시해 주세요. 남은 서류가 있으면 분홍색, 모두 제출됐거나 필요한 서류가 없으면 초록색 안내가 나와요.',note:'모든 기록이 끝나면 하단 ‘저장’을 눌러야 달력에 반영됩니다.',images:[['phone-summary.png','STEP 03 일일 현황과 서류 확인','phone']]}
],
connect:[
{tab:'PC 로그인',title:'휴대폰과 같은 Google 계정으로.',text:'PC 버전을 설치해 실행하고 Google 계정으로 로그인합니다. 휴대폰 앱에서 연결한 계정과 같은 계정이어야 해요.',images:[['pc-login.png','PC 버전 첫 실행 화면','desktop']]},
{tab:'QR코드',title:'PC의 QR코드를 휴대폰으로 스캔해요.',text:'PC에서 Google 로그인을 마치면 QR코드가 나옵니다. 휴대폰에서 ‘설정 · 계정 · PC 연결’을 열고 ‘QR코드 스캔’을 선택해 PC의 QR코드를 스캔하세요.',images:[['pc-qr.png','PC에 표시되는 QR코드','desktop'],['phone-scan.png','휴대폰 PC 연결 화면','phone']]},
{tab:'번호 확인',title:'두 기기의 여섯 자리 숫자를 확인해요.',text:'QR코드를 스캔하면 휴대폰과 PC에 연결 번호가 나타납니다. 두 번호가 같으면 휴대폰에서 ‘연결 승인’을 선택해 주세요.',note:'이 페이지의 QR과 번호는 설명용 예시입니다. 실제 연결은 본인 PC에 표시되는 QR로 진행해 주세요.',images:[['pc-number.png','PC에 표시되는 확인 번호','desktop'],['phone-number.png','휴대폰에서 번호 확인 후 연결 승인','phone']]},
{tab:'동기화 완료',title:'첫 기록을 맞출 때까지 잠시 기다려요.',text:'연결을 승인하면 휴대폰과 PC 사이의 첫 동기화가 진행됩니다. 완료되면 휴대폰에서 ‘자동 동기화’를 선택하고 아래 ‘완료’를 눌러 주세요.',images:[['phone-connected.png','휴대폰 연결 완료 및 자동 동기화 선택','phone']]},
{tab:'PC 비밀번호',title:'PC에서 사용할 비밀번호를 만들어요.',text:'처음 연결하는 PC는 첫 기록 수신 후 비밀번호 설정 화면이 나옵니다. 이 PC에서 앱을 열 때 사용할 숫자 4자리 비밀번호를 설정해 주세요.',images:[['pc-pin.png','PC 앱 비밀번호 만들기','desktop']]},
{tab:'PC에서 사용',title:'이제 같은 기록을 넓은 화면에서.',text:'비밀번호 설정까지 완료하면 PC의 달력 화면으로 들어갑니다. 휴대폰에서 기록하면 조금 후 PC에 반영되고, PC에서 수정한 내용도 휴대폰에 반영돼요.',note:'PC의 자동 동기화는 첫 기록 적용을 마치면 켜집니다. 이후 직접 끄면 그 설정이 유지돼요.',images:[['pc-main.png','연동을 마친 PC 메인 화면','desktop']]}
]
};
const dialog=document.querySelector('#image-dialog');let previousFocus;
function zoomImage(src,alt){if(!src?.trim())return;previousFocus=document.activeElement;const image=dialog.querySelector('img')||document.createElement('img');image.src=src;image.alt=alt;if(!image.isConnected)dialog.insertBefore(image,dialog.querySelector('p'));dialog.querySelector('p').textContent=alt;dialog.showModal();dialog.querySelector('button').focus()}
document.addEventListener('click',e=>{const trigger=e.target.closest('[data-zoom]');if(trigger)zoomImage(trigger.dataset.zoom,trigger.querySelector('img')?.alt||trigger.textContent.trim())});
dialog.querySelector('.dialog-close').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});dialog.addEventListener('close',()=>previousFocus?.focus());
for(const root of document.querySelectorAll('[data-guide]')){
 const key=root.dataset.guide,data=guides[key],tabs=root.querySelector('.guide-tabs'),track=root.querySelector('.guide-track'),panels=[];let controller;
 data.forEach((step,i)=>{
  const tab=document.createElement('button');tab.type='button';tab.id='guide-'+key+'-'+i;tab.setAttribute('role','tab');tab.setAttribute('aria-controls','guide-panel-'+key+'-'+i);tab.textContent=step.tab;tab.addEventListener('click',()=>controller.show(i));tab.addEventListener('keydown',event=>{let next;if(event.key==='ArrowRight')next=(controller.selected+1)%data.length;else if(event.key==='ArrowLeft')next=(controller.selected-1+data.length)%data.length;else if(event.key==='Home')next=0;else if(event.key==='End')next=data.length-1;else return;event.preventDefault();controller.show(next);tabs.children[next].focus({preventScroll:true});});tabs.append(tab);
  const panel=document.createElement('div');panel.className='guide-content';panel.id='guide-panel-'+key+'-'+i;panel.setAttribute('role','tabpanel');panel.setAttribute('aria-labelledby',tab.id);
  const copy=document.createElement('div');copy.className='guide-text';const title=document.createElement('h3');title.textContent=step.title;copy.append(title);const paragraph=document.createElement('p');paragraph.textContent=step.text;copy.append(paragraph);if(step.note){const note=document.createElement('p');note.className='mini-note';note.textContent=step.note;copy.append(note);}
  const images=document.createElement('div');images.className='guide-images';step.images.forEach(([file,caption,type],imageIndex)=>{const figure=document.createElement('figure');figure.className=type;const button=document.createElement('button');button.type='button';button.className=file==='pc-login.png'?'zoom pc-login-crop':'zoom';button.dataset.zoom='assets/'+file;button.setAttribute('aria-label',caption+' 확대');const image=document.createElement('img');image.src='assets/'+file;image.alt=caption;image.loading=i===0?'eager':'lazy';image.draggable=false;button.append(image);const label=document.createElement('figcaption');label.textContent=caption;const shot=document.createElement('div');shot.className='guide-shot';shot.append(button);const arrow=(direction,text)=>{const control=document.createElement('button');control.type='button';control.className='guide-arrow '+(direction<0?'guide-arrow-prev':'guide-arrow-next');control.dataset.guideDirection=String(direction);control.setAttribute('aria-label',direction<0?'이전 단계':'다음 단계');control.textContent=text;return control;};if(imageIndex===0)shot.append(arrow(-1,'‹'));if(imageIndex===step.images.length-1)shot.append(arrow(1,'›'));figure.append(shot,label);images.append(figure);});
  panel.append(copy,images);track.append(panel);panels.push(panel);
 });
 controller=mountGuideSwipe({track,panels,tabs,status:root.querySelector('.guide-position')});
}
let toastTimer;function toast(message){const el=document.querySelector('#toast');el.textContent=message;el.classList.add('visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('visible'),3500)}
document.querySelector('#copy-link').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(location.origin+location.pathname);toast('공유 주소를 복사했어요.')}catch{const input=document.createElement('textarea');input.value=location.origin+location.pathname;input.style.position='fixed';input.style.opacity='0';document.body.append(input);input.select();let copied=false;try{copied=document.execCommand('copy')}catch{}input.remove();toast(copied?'공유 주소를 복사했어요.':'주소창의 주소를 복사해 주세요.')}});

// Follow the current page section without changing anchor navigation or scroll position.
(() => {
  const header = document.querySelector('.header');
  if (!header) return;
  const entries = [...header.querySelectorAll('a[href^="#"]')]
    .map(link => ({ link, section: document.getElementById(link.hash.slice(1)) }))
    .filter(entry => entry.section);
  if (!entries.length) return;
  let selected = null;
  let frame = null;
  function update() {
    frame = null;
    const marker = header.getBoundingClientRect().bottom + 24;
    const ordered = entries.map(entry => ({ ...entry, rect: entry.section.getBoundingClientRect() }))
      .sort((a, b) => a.rect.top - b.rect.top);
    let current = null;
    for (const entry of ordered) {
      if (entry.rect.top > marker) break;
      current = entry;
    }
    if (current === ordered.at(-1) && current.rect.bottom <= marker) current = null;
    const next = current?.link || null;
    if (next === selected) return;
    selected = next;
    for (const { link } of entries) {
      if (link === selected) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  }
  function schedule() {
    if (frame === null) frame = requestAnimationFrame(update);
  }
  addEventListener('scroll', schedule, { passive: true });
  addEventListener('resize', schedule);
  addEventListener('hashchange', schedule);
  if (typeof ResizeObserver !== 'undefined') {
    const observer = new ResizeObserver(schedule);
    observer.observe(header);
    entries.forEach(({ section }) => observer.observe(section));
  }
  update();
})();
