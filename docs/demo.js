const glossary = [
  ['Ah','ах, вот','<mark>Вот</mark> чёрт, опять всё сначала.'],
  ['shit','чёрт, блин','Вот <mark>чёрт</mark>, опять всё сначала.'],
  ['here we go again','ну вот, опять','Вот чёрт, <mark>опять всё сначала</mark>.'],
  ['we','мы','Вот чёрт, <mark>мы</mark> опять за своё.'],
  ['go','начинать, приступать','Вот чёрт, опять всё <mark>начинается</mark>.'],
  ['again','снова, ещё раз','Вот чёрт, <mark>опять</mark> всё сначала.']
];
const words = document.querySelectorAll('.subtitle button');
function selectWord(button) {
  const [word,meaning,phrase] = glossary[button.dataset.i];
  words.forEach(b => b.setAttribute('aria-pressed',String(b===button)));
  document.querySelector('#phrase').innerHTML = phrase;
  document.querySelector('#word').textContent = word;
  document.querySelector('#meaning').textContent = meaning;
}
for (const button of words) {
  button.addEventListener('click',()=>selectWord(button));
  button.addEventListener('focus',()=>selectWord(button));
  button.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')selectWord(button)});
}
