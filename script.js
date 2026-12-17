const toggle=document.getElementById('menuToggle');
const nav=document.getElementById('mainNav');
toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Close navigation':'Open navigation');});
nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');}));
document.getElementById('year').textContent=new Date().getFullYear();


// Grade 12 topic library filters and topic detail view
const termTabs=[...document.querySelectorAll('.term-tab')];
const topicCards=[...document.querySelectorAll('.topic-card')];
termTabs.forEach(tab=>tab.addEventListener('click',()=>{
  termTabs.forEach(item=>item.classList.toggle('active',item===tab));
  const term=tab.dataset.term;
  topicCards.forEach(card=>{card.hidden=term!=='all'&&card.dataset.term!==term;});
}));
const topicLibrary=document.getElementById('topicLibrary');
const topicDetail=document.getElementById('topicDetail');
const selectedTopic=document.getElementById('selectedTopic');
document.querySelectorAll('.topic-open').forEach(button=>button.addEventListener('click',()=>{
  selectedTopic.textContent=button.dataset.topic;
  topicLibrary.hidden=true;
  document.querySelector('.term-tabs').hidden=true;
  topicDetail.hidden=false;
  topicDetail.scrollIntoView({behavior:'smooth',block:'start'});
}));
document.getElementById('closeTopic').addEventListener('click',()=>{
  topicDetail.hidden=true;topicLibrary.hidden=false;document.querySelector('.term-tabs').hidden=false;
  document.getElementById('topics').scrollIntoView({behavior:'smooth',block:'start'});
});
