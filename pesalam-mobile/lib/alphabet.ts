import { romanise } from "./roman.ts";

export type Example = [picture:string, tamil:string, roman:string, meaning:string];
type Stop = [letter:string, sound:string, tip:string, ...examples:Example[]];
const route:Stop[]=[
 ["அ","a","A short open a. Keep it brief.",["🐿️","அணில்","aṇil","Squirrel"],["👩","அம்மா","ammā","Mom"],["🍚","அரிசி","arisi","Rice"]],
 ["ஆ","ā","Hold the open a for two beats.",["🐐","ஆடு","āḍu","Goat"],["🐢","ஆமை","āmai","Turtle"],["🦉","ஆந்தை","āndhai","Owl"]],
 ["இ","i","Smile a little for a short i.",["🍃","இலை","ilai","Leaf"],["🍽️","இட்லி","iḍli","Idli"],["❤️","இதயம்","idayam","Heart"]],
 ["ஈ","ī","Stretch the sound in இ like ee.",["🪰","ஈ","ī","Fly"],["💦","ஈரம்","īram","Wetness"],["🔱","ஈட்டி","īṭṭi","Spear"]],
 ["உ","u","Round your lips. Keep it short.",["🧂","உப்பு","uppu","Salt"],["👕","உடை","uḍai","Clothing"],["🌍","உலகம்","ulagam","World"]],
 ["ஊ","ū","Keep lips rounded for two beats.",["🪡","ஊசி","ūsi","Needle"],["🏘️","ஊர்","ūr","Town"],["🛝","ஊஞ்சல்","ūñjal","Swing"]],
 ["எ","e","A quick e as in bed.",["🐭","எலி","eli","Mouse"],["🐜","எறும்பு","eṟumbu","Ant"],["🍋","எலுமிச்சை","elumiccai","Lemon"]],
 ["ஏ","ē","Hold the e without sliding into y.",["🪜","ஏணி","ēṇi","Ladder"],["🏞️","ஏரி","ēri","Lake"],["7️⃣","ஏழு","ēḻu","Seven"]],
 ["ஐ","ai","Glide from a to i over two beats.",["5️⃣","ஐந்து","aindu","Five"],["👨","ஐயா","aiyā","Sir"],["5️⃣0️⃣","ஐம்பது","aimbadu","Fifty"]],
 ["ஒ","o","A short rounded o.",["🐪","ஒட்டகம்","oṭṭagam","Camel"],["1️⃣","ஒன்று","onṟu","One"],["💡","ஒளி","oḷi","Light"]],
 ["ஓ","ō","Hold ஒ for two beats.",["🐺","ஓநாய்","ōnāy","Wolf"],["🎨","ஓவியம்","ōviyam","Painting"],["🚣","ஓடம்","ōḍam","Boat"]],
 ["ஔ","au","Glide from a to u. These are rare or literary words.",["👵","ஔவையார்","auvaiyār","Poet Avvaiyar"],["💊","ஔடதம்","auḍadam","Medicine"],["😒","ஔவியம்","auviyam","Envy"]],
 ["க்","k","Stop air at the back of your mouth.",["👩","அக்கா","akkā","Older sister"],["📕","பக்கம்","pakkam","Page"],["👃","மூக்கு","mūkku","Nose"]],
 ["ங்","ng","Use the ng at the end of sing.",["🐚","சங்கு","saṅgu","Conch"],["🥭","மாங்காய்","māṅgāy","Raw mango"],["🦁","சிங்கம்","siṅgam","Lion"]],
 ["ச்","ch / s","Start with a short ch sound.",["🟢","பச்சை","paccai","Green"],["🏊","நீச்சல்","nīccal","Swimming"],["🐛","பூச்சி","pūcci","Insect"]],
 ["ஞ்","ny","Try the ny in canyon.",["🫚","இஞ்சி","iñji","Ginger"],["🍲","கஞ்சி","kañji","Rice porridge"],["🟡","மஞ்சள்","mañjaḷ","Yellow"]],
 ["ட்","T","Curl the tongue tip back and release.",["🪁","பட்டம்","paṭṭam","Kite"],["🍽️","தட்டு","taṭṭu","Plate"],["⭕","வட்டம்","vaṭṭam","Circle"]],
 ["ண்","N","Curl the tongue tip back for n.",["👁️","கண்","kaṇ","Eye"],["🌱","மண்","maṇ","Soil"],["💧","தண்ணீர்","taṇṇīr","Water"]],
 ["த்","th","Touch the back of the upper teeth.",["🦆","வாத்து","vāttu","Duck"],["🔪","கத்தி","katti","Knife"],["📖","புத்தகம்","puttagam","Book"]],
 ["ந்","n","Place the tongue gently against the upper teeth.",["⚽","பந்து","pandu","Ball"],["🌙","சந்திரன்","candiran","Moon"],["🦉","ஆந்தை","āndai","Owl"]],
 ["ப்","p","Close both lips for p.",["🧂","உப்பு","uppu","Salt"],["👨","அப்பா","appā","Dad"],["🚢","கப்பல்","kappal","Ship"]],
 ["ம்","m","Hum with lips together.",["🌳","மரம்","maram","Tree"],["🍎","பழம்","paḻam","Fruit"],["🦁","சிங்கம்","siṅgam","Lion"]],
 ["ய்","y","Glide gently as in yes.",["🐕","நாய்","nāy","Dog"],["👩","தாய்","tāy","Mother"],["🥥","தேங்காய்","tēṅgāy","Coconut"]],
 ["ர்","r","Tap the tongue once behind the top teeth.",["🌸","மலர்","malar","Flower"],["🚗","கார்","kār","Car"],["💧","நீர்","nīr","Water"]],
 ["ல்","l","Touch the ridge behind the teeth for l.",["🥛","பால்","pāl","Milk"],["🪨","கல்","kal","Stone"],["🦷","பல்","pal","Tooth"]],
 ["வ்","v","Bring the lower lip near the upper teeth softly.",["🌼","செவ்வந்தி","cevvandi","Chrysanthemum"],["🔴","செவ்வாய்","cevvāy","Mars"],["🦇","வவ்வால்","vavvāl","Bat"]],
 ["ழ்","zh","Curl your tongue back without touching the roof.",["📜","தமிழ்","tamiḻ","Tamil"],["🎻","யாழ்","yāḻ","Ancient harp"],["🌺","இதழ்","idaḻ","Petal"]],
 ["ள்","L","Curl the tongue back and let air pass along its sides.",["🏫","பள்ளி","paḷḷi","School"],["⚪","வெள்ளை","veḷḷai","White"],["🌵","முள்","muḷ","Thorn"]],
 ["ற்","R","Doubled ற்ற sounds close to “tr”: tap the tongue firmly on the ridge.",["💨","காற்று","kāṟṟu","Wind"],["⛲","ஊற்று","ūṟṟu","Water spring"],["🏆","வெற்றி","veṟṟi","Victory"]],
 ["ன்","n","Touch the gum ridge, a little behind the teeth. ந் is on the teeth; ன் is on the ridge.",["🐟","மீன்","mīṉ","Fish"],["🦌","மான்","māṉ","Deer"],["🍯","தேன்","tēṉ","Honey"]],
 ["ஃ","āydham","A special sign. Listen in context in these literary words.",["⚔️","எஃகு","eḵgu","Steel"],["👉","அஃது","aḵdu","That"],["👇","இஃது","iḵdu","This"]],
];
export const alphabet=route.map(([letter,sound,tip,...words])=>({letter,sound,tip,words:words.map(([picture,ta,,en]):Example=>[picture,ta,romanise(ta),en])}));
export function shuffled<T>(items:T[]) {
  const list=[...items];
  for(let i=list.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1));
    [list[i],list[j]]=[list[j],list[i]];
  }
  return list;
}

// Draw distractors from the same category so a consonant is never the only
// consonant among vowels. Word rounds reuse the three island examples.
export function listeningRound(index:number,step:number){
  const stop=alphabet[index];
  const target=step===0?stop.letter:stop.words[step-1][1];
  const pool=index<12?alphabet.slice(0,12):alphabet.slice(12);
  const choices=step===0
    ? [target,...shuffled(pool.map(a=>a.letter).filter(c=>c!==target)).slice(0,2)]
    : stop.words.map(w=>w[1]);
  return {target,choices:shuffled(choices)};
}
