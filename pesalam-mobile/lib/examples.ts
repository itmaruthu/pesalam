import type { Phrase } from "./lessons";
import { guide } from "./roman.ts";

/**
 * Ten example sentences for every lesson, in the order of the lessons in each unit.
 * Each one uses the lesson's word or sentence pattern in everyday spoken Tamil, in two to five words.
 * One line is: Tamil | Tanglish | English. Lessons are separated by an empty line.
 */
const TEXT: Record<string, string> = {
  "uyir-letters": `
அம்மா வாங்க|Amma vaanga|Mom, please come
அம்மா எங்க?|Amma enga?|Where is Mom?
இது என் அம்மா|Idhu en Amma|This is my mom
அம்மா வீட்டுல இருக்காங்க|Amma veettula irukkaanga|Mom is at home
அம்மா சமைக்கிறாங்க|Amma samaikkiraanga|Mom is cooking
அம்மா, பசிக்குது|Amma, pasikkudhu|Mom, I am hungry
அம்மா கடைக்கு போனாங்க|Amma kadaikku ponaanga|Mom went to the shop
என் அம்மா டீச்சர்|En Amma teacher|My mom is a teacher
அம்மாவ கூப்பிடு|Ammaava kooppidu|Call Mom
அம்மா பாட்டு பாடுவாங்க|Amma paattu paaduvaanga|Mom sings songs

ஆமாம், வரேன்|Aamaam, varen|Yes, I am coming
ஆமாம், வேணும்|Aamaam, venum|Yes, I want it
ஆமாம், தெரியும்|Aamaam, theriyum|Yes, I know
ஆமாம், பிடிக்கும்|Aamaam, pidikkum|Yes, I like it
ஆமாம், சாப்பிட்டேன்|Aamaam, saapitten|Yes, I have eaten
ஆமாம், இது என் வீடு|Aamaam, idhu en veedu|Yes, this is my house
ஆமாம், அவன் என் தம்பி|Aamaam, avan en thambi|Yes, he is my younger brother
ஆமாம், ரொம்ப சூடு|Aamaam, romba soodu|Yes, it is very hot
ஆமாம், நாளைக்கு லீவு|Aamaam, naalaikku leave|Yes, tomorrow is a holiday
ஆமாம், புரியுது|Aamaam, puriyudhu|Yes, I understand

இல்ல, வேண்டாம்|Illa, vendaam|No, I don’t want it
இங்க யாரும் இல்ல|Inga yaarum illa|There is no one here
காசு இல்ல|Kaasu illa|There is no money
எனக்கு பசி இல்ல|Enakku pasi illa|I am not hungry
இது என்னோடது இல்ல|Idhu ennodadhu illa|This is not mine
இன்னைக்கு ஸ்கூல் இல்ல|Innaikku school illa|There is no school today
அப்பா வீட்டுல இல்ல|Appa veettula illa|Dad is not at home
பால் இல்ல|Paal illa|There is no milk
நேரம் இல்ல|Neram illa|There is no time
இல்ல, நான் வரல|Illa, naan varala|No, I am not coming

உதவி பண்ணுங்க|Udhavi pannunga|Please help
எனக்கு உதவி வேணும்|Enakku udhavi venum|I need help
உதவி வேணுமா?|Udhavi venuma?|Do you need help?
நான் உதவி பண்றேன்|Naan udhavi panren|I will help
அம்மாவுக்கு உதவி பண்ணு|Ammaavukku udhavi pannu|Help Mom
உங்க உதவிக்கு நன்றி|Unga udhavikku nandri|Thank you for your help
ஒரு சின்ன உதவி|Oru chinna udhavi|A small favour
அவன் நிறைய உதவி பண்ணான்|Avan niraiya udhavi pannaan|He helped a lot
யாராவது உதவி பண்ணுங்க|Yaaraavadhu udhavi pannunga|Somebody please help
தாத்தாவுக்கு உதவி வேணும்|Thaathaavukku udhavi venum|Grandpa needs help

என்ன வேணும்?|Enna venum?|What do you want?
இது என்ன?|Idhu enna?|What is this?
உன் பேர் என்ன?|Un per enna?|What is your name?
என்ன பண்ற?|Enna panra?|What are you doing?
என்ன ஆச்சு?|Enna aachu?|What happened?
இன்னைக்கு என்ன சாப்பாடு?|Innaikku enna saapadu?|What is the food today?
அது என்ன சத்தம்?|Adhu enna saththam?|What is that noise?
மணி என்ன?|Mani enna?|What is the time?
என்ன சொன்ன?|Enna sonna?|What did you say?
உனக்கு என்ன பிடிக்கும்?|Unakku enna pidikkum?|What do you like?
`,
  "word-builder-letters": `
வணக்கம் சார்|Vanakkam sir|Hello, sir
வணக்கம் டீச்சர்|Vanakkam teacher|Hello, teacher
வணக்கம் மாமா|Vanakkam Maama|Hello, uncle
காலை வணக்கம்|Kaalai vanakkam|Good morning
மாலை வணக்கம்|Maalai vanakkam|Good evening
எல்லாருக்கும் வணக்கம்|Ellaarukkum vanakkam|Hello, everyone
வணக்கம், உள்ள வாங்க|Vanakkam, ulla vaanga|Hello, please come in
வணக்கம், என் பேர் மாயா|Vanakkam, en per Maya|Hello, my name is Maya
தாத்தாவுக்கு வணக்கம் சொல்லு|Thaathaavukku vanakkam sollu|Say hello to Grandpa
வணக்கம், எப்படி இருக்கீங்க?|Vanakkam, eppadi irukkeenga?|Hello, how are you?

நன்றி அப்பா|Nandri Appa|Thank you, Dad
ரொம்ப நன்றி|Romba nandri|Thank you very much
சாப்பாட்டுக்கு நன்றி|Saapaattukku nandri|Thank you for the food
நன்றி, போயிட்டு வரேன்|Nandri, poyittu varen|Thank you, goodbye for now
வந்ததுக்கு நன்றி|Vandhadhukku nandri|Thank you for coming
அக்காவுக்கு நன்றி சொல்லு|Akkaavukku nandri sollu|Say thank you to your sister
நன்றி, எனக்கு போதும்|Nandri, enakku podhum|Thank you, that is enough for me
எல்லாருக்கும் நன்றி|Ellaarukkum nandri|Thanks, everyone
நன்றி, ரொம்ப அழகா இருக்கு|Nandri, romba azhaga irukku|Thank you, it is very pretty
நன்றி டாக்டர்|Nandri doctor|Thank you, doctor

தண்ணி வேணும்|Thanni venum|I want water
தண்ணி குடி|Thanni kudi|Drink water
தண்ணி எங்க இருக்கு?|Thanni enga irukku?|Where is the water?
சுடு தண்ணி வேணும்|Sudu thanni venum|I want hot water
தண்ணி ரொம்ப ஜில்லுனு இருக்கு|Thanni romba jillunu irukku|The water is very cold
செடிக்கு தண்ணி ஊத்து|Sedikku thanni ooththu|Water the plant
ஒரு கிளாஸ் தண்ணி|Oru glass thanni|One glass of water
தண்ணிய வீணாக்காத|Thanniya veenaakkaadha|Don’t waste water
குழாயில தண்ணி வரல|Kuzhaayila thanni varala|No water is coming in the tap
பூனை தண்ணி குடிக்குது|Poonai thanni kudikkudhu|The cat is drinking water

பாட்டி எங்க?|Paatti enga?|Where is Grandma?
இது என் பாட்டி|Idhu en Paatti|This is my grandma
பாட்டி கதை சொல்லுங்க|Paatti kadhai sollunga|Grandma, tell a story
பாட்டி ஊர்ல இருக்காங்க|Paatti oorla irukkaanga|Grandma is in our home town
பாட்டி, இங்க உக்காருங்க|Paatti, inga ukkaarunga|Grandma, please sit here
பாட்டிக்கு போன் பண்ணு|Paattikku phone pannu|Phone Grandma
பாட்டி முறுக்கு செஞ்சாங்க|Paatti murukku senjaanga|Grandma made murukku
பாட்டி, தூங்குறீங்களா?|Paatti, thoongureengala?|Grandma, are you sleeping?
பாட்டி கை ரொம்ப மென்மை|Paatti kai romba menmai|Grandma’s hands are very soft
பாட்டிய பாக்க போறோம்|Paattiya paakka porom|We are going to see Grandma

எனக்கு தமிழ் பிடிக்கும்|Enakku Tamil pidikkum|I like Tamil
தமிழ் பேசு|Tamil pesu|Speak Tamil
நாங்க தமிழ் பேசுவோம்|Naanga Tamil pesuvom|We speak Tamil
தமிழ்ல சொல்லுங்க|Tamilla sollunga|Say it in Tamil
இது தமிழ் பாட்டு|Idhu Tamil paattu|This is a Tamil song
தமிழ் ரொம்ப இனிமை|Tamil romba inimai|Tamil is very sweet
நான் தமிழ் படிக்கிறேன்|Naan Tamil padikkiren|I am studying Tamil
தமிழ் கிளாஸ் எப்போ?|Tamil class eppo?|When is Tamil class?
உனக்கு தமிழ் தெரியுமா?|Unakku Tamil theriyuma?|Do you know Tamil?
தமிழ் படம் பாக்கலாம்|Tamil padam paakkalaam|Let’s watch a Tamil film
`,
  "first-combos": `
வணக்கம் அப்பா|Vanakkam Appa|Hello, Dad
வணக்கம் தாத்தா|Vanakkam Thaathaa|Hello, Grandpa
வணக்கம் அக்கா|Vanakkam Akka|Hello, older sister
வணக்கம் அண்ணா|Vanakkam Anna|Hello, older brother
வணக்கம் அத்தை|Vanakkam Athai|Hello, aunt
அம்மா, நான் வந்துட்டேன்|Amma, naan vandhutten|Mom, I am here
அம்மா, எழுந்துட்டீங்களா?|Amma, ezhundhutteengala?|Mom, are you awake?
அம்மா, இது என் நண்பன்|Amma, idhu en nanban|Mom, this is my friend
காலை வணக்கம் அம்மா|Kaalai vanakkam Amma|Good morning, Mom
அம்மா, ஸ்கூலுக்கு போறேன்|Amma, schoolukku poren|Mom, I am going to school

நன்றி தாத்தா|Nandri Thaathaa|Thank you, Grandpa
நன்றி அக்கா|Nandri Akka|Thank you, sister
நன்றி மாமா|Nandri Maama|Thank you, uncle
பரிசுக்கு நன்றி அம்மா|Parisukku nandri Amma|Thank you for the gift, Mom
காபிக்கு நன்றி அம்மா|Kaapikku nandri Amma|Thank you for the coffee, Mom
நன்றி அம்மா, சூப்பர்|Nandri Amma, super|Thank you Mom, it is super
அம்மாவுக்கு நன்றி சொன்னேன்|Ammaavukku nandri sonnen|I said thank you to Mom
நன்றி சொல்ல மறக்காத|Nandri solla marakkaadha|Don’t forget to say thank you
நன்றி அம்மா, நானே பண்றேன்|Nandri Amma, naane panren|Thank you Mom, I will do it myself
உங்க எல்லாருக்கும் நன்றி|Unga ellaarukkum nandri|Thank you to all of you

பால் குடுங்க|Paal kudunga|Please give me milk
காபி குடுங்க|Kaapi kudunga|Please give me coffee
சாவி குடுங்க|Saavi kudunga|Please give me the key
அந்த புத்தகம் குடுங்க|Andha puthagam kudunga|Please give me that book
எனக்கு ஒண்ணு குடுங்க|Enakku onnu kudunga|Please give me one
பாட்டிக்கு தண்ணி குடுங்க|Paattikku thanni kudunga|Please give Grandma water
கொஞ்சம் சோறு குடுங்க|Konjam soru kudunga|Please give me some rice
தம்பிக்கும் குடுங்க|Thambikkum kudunga|Please give some to my brother too
ஒரு பேனா குடுங்க|Oru pena kudunga|Please give me a pen
உங்க கைய குடுங்க|Unga kaiya kudunga|Please give me your hand

என்ன அம்மா?|Enna Amma?|What is it, Mom?
என்ன வேணும் பாட்டி?|Enna venum Paatti?|What do you want, Grandma?
என்ன பண்றீங்க பாட்டி?|Enna panreenga Paatti?|What are you doing, Grandma?
என்ன தேடுறீங்க?|Enna thedureenga?|What are you looking for?
என்ன சொன்னீங்க?|Enna sonneenga?|What did you say? (polite)
பாட்டி, இது என்ன?|Paatti, idhu enna?|Grandma, what is this?
என்ன சமையல் பாட்டி?|Enna samaiyal Paatti?|What are you cooking, Grandma?
என்ன ஆச்சு பாட்டி?|Enna aachu Paatti?|What happened, Grandma?
என்ன படிக்கிறீங்க?|Enna padikkireenga?|What are you reading?
என்ன பாக்குறீங்க பாட்டி?|Enna paakkureenga Paatti?|What are you watching, Grandma?

எனக்கு தெரியும்|Enakku theriyum|I know
எனக்கு தெரியாது|Enakku theriyaadhu|I don’t know
அவளுக்கு தமிழ் தெரியும்|Avalukku Tamil theriyum|She knows Tamil
எனக்கு நீச்சல் தெரியும்|Enakku neechal theriyum|I know how to swim
உனக்கு அவர தெரியுமா?|Unakku avara theriyuma?|Do you know him?
எனக்கு சமைக்க தெரியாது|Enakku samaikka theriyaadhu|I don’t know how to cook
ஆமாம், வழி தெரியும்|Aamaam, vazhi theriyum|Yes, I know the way
உனக்கு பதில் தெரியுமா?|Unakku badhil theriyuma?|Do you know the answer?
அம்மாவுக்கு எல்லாம் தெரியும்|Ammaavukku ellaam theriyum|Mom knows everything
எனக்கு ஹிந்தி தெரியாது|Enakku Hindi theriyaadhu|I don’t know Hindi
`,
  "kurinji-land": `
மலை ரொம்ப உயரம்|Malai romba uyaram|The mountain is very tall
அந்த மலைய பாரு|Andha malaiya paaru|Look at that mountain
நாங்க மலை ஏறுறோம்|Naanga malai erurom|We are climbing the mountain
மலை மேல கோவில் இருக்கு|Malai mela kovil irukku|There is a temple on the hill
மலைல மழை பெய்யுது|Malaila mazhai peiyudhu|It is raining on the mountain
மலைக்கு போலாமா?|Malaikku polaama?|Shall we go to the mountains?
எனக்கு மலை பிடிக்கும்|Enakku malai pidikkum|I like mountains
மலை பின்னாடி சூரியன்|Malai pinnaadi sooriyan|The sun is behind the mountain
இந்த மலை பேர் என்ன?|Indha malai per enna?|What is this mountain’s name?
மலைல ரொம்ப குளிர்|Malaila romba kulir|It is very cold in the mountains

தேன் இனிக்கும்|Thaen inikkum|Honey is sweet
எனக்கு தேன் வேணும்|Enakku thaen venum|I want honey
கொஞ்சம் தேன் குடுங்க|Konjam thaen kudunga|Please give me a little honey
பால்ல தேன் போடு|Paalla thaen podu|Put honey in the milk
தேனீ தேன் சேக்குது|Thaenee thaen sekkudhu|The bee is collecting honey
இது மலை தேன்|Idhu malai thaen|This is mountain honey
கரடிக்கு தேன் பிடிக்கும்|Karadikku thaen pidikkum|Bears like honey
தேன் தீந்துடுச்சு|Thaen theendhuduchu|The honey is finished
தோசைக்கு தேன் நல்லா இருக்கும்|Dosaikku thaen nalla irukkum|Honey is nice with dosai
ஒரு ஸ்பூன் தேன்|Oru spoon thaen|One spoon of honey

மயில் ஆடுது|Mayil aadudhu|The peacock is dancing
மயில் ரொம்ப அழகு|Mayil romba azhagu|The peacock is very beautiful
அங்க ஒரு மயில்|Anga oru mayil|There is a peacock over there
மயில் சத்தம் கேக்குதா?|Mayil saththam kekkudha?|Can you hear the peacock?
மயில் பறக்குமா?|Mayil parakkuma?|Can a peacock fly?
ரெண்டு மயில் பாத்தேன்|Rendu mayil paathen|I saw two peacocks
இது மயில் இறகு|Idhu mayil iragu|This is a peacock feather
மயில தொடாத|Mayila thodaadha|Don’t touch the peacock
மழை வந்தா மயில் ஆடும்|Mazhai vandhaa mayil aadum|When it rains, the peacock dances
முருகனோட வாகனம் மயில்|Muruganoda vaaganam mayil|Murugan rides a peacock

மரத்து மேல குரங்கு இருக்கு|Marathu mela kurangu irukku|There is a monkey on the tree
மேசை மேல புத்தகம் இருக்கு|Mesai mela puthagam irukku|The book is on the table
கூரை மேல காக்கா இருக்கு|Koorai mela kaakkaa irukku|There is a crow on the roof
பை உள்ள போன் இருக்கு|Pai ulla phone irukku|The phone is in the bag
கட்டில் கீழ பூனை இருக்கு|Kattil keezha poonai irukku|The cat is under the bed
வாசல்ல யாரோ இருக்காங்க|Vaasalla yaaro irukkaanga|Someone is at the door
மலை மேல வீடு இருக்கு|Malai mela veedu irukku|There is a house on the hill
செருப்பு வெளிய இருக்கு|Seruppu veliya irukku|The slippers are outside
சாவி எங்க இருக்கு?|Saavi enga irukku?|Where is the key?
கடை பக்கத்துல இருக்கு|Kadai pakkathula irukku|The shop is nearby

எனக்கு குளிருது|Enakku kuliruthu|I feel cold
உனக்கு குளிருதா?|Unakku kulirudha?|Do you feel cold?
குழந்தைக்கு குளிருது|Kuzhandhaikku kuliruthu|The baby feels cold
இன்னைக்கு ரொம்ப குளிருது|Innaikku romba kuliruthu|It is very cold today
குளிருது, போர்வை குடுங்க|Kuliruthu, porvai kudunga|I am cold, please give me a blanket
எனக்கு வலிக்குது|Enakku valikkudhu|It hurts
எனக்கு தூக்கம் வருது|Enakku thookkam varudhu|I feel sleepy
பாட்டிக்கு தாகமா இருக்கு|Paattikku dhaagamaa irukku|Grandma is thirsty
ஸ்வெட்டர் போடு, குளிருது|Sweater podu, kuliruthu|Wear a sweater, it is cold
எனக்கு குளிரல|Enakku kulirala|I don’t feel cold
`,
  "pongal": `
பிறந்தநாள் வாழ்த்துகள்|Pirandhanaal vaazhthukkal|Birthday greetings
தீபாவளி வாழ்த்துகள்|Deepaavali vaazhthukkal|Deepavali greetings
புத்தாண்டு வாழ்த்துகள்|Puththaandu vaazhthukkal|New Year greetings
கல்யாண வாழ்த்துகள்|Kalyaana vaazhthukkal|Wedding greetings
உங்களுக்கு பொங்கல் வாழ்த்துகள்|Ungalukku Pongal vaazhthukkal|Pongal greetings to you
எல்லாருக்கும் வாழ்த்துகள்|Ellaarukkum vaazhthukkal|Greetings to everyone
வாழ்த்துகள், ஜெயிச்சிட்ட|Vaazhthukkal, jeyichitta|Congratulations, you won
பாட்டிக்கு வாழ்த்து சொல்லு|Paattikku vaazhthu sollu|Give Grandma your greetings
உங்க வாழ்த்துக்கு நன்றி|Unga vaazhthukku nandri|Thank you for your greetings
நாளைக்கு பொங்கல்|Naalaikku Pongal|Tomorrow is Pongal

இனிய தீபாவளி|Iniya Deepaavali|Happy Deepavali
இனிய பிறந்தநாள்|Iniya pirandhanaal|Happy birthday
போய் தூங்கு, காலைல பாக்கலாம்|Poi thoongu, kaalaila paakkalaam|Go to sleep, see you in the morning
பொங்கல் பொங்குது|Pongal pongudhu|The pongal is boiling over
பொங்கலோ பொங்கல்!|Pongalo Pongal!|Pongal, oh Pongal! (the festival shout)
சக்கரை பொங்கல் சாப்பிடு|Sakkarai pongal saapidu|Eat some sweet pongal
கோலம் ரொம்ப அழகு|Kolam romba azhagu|The kolam is very beautiful
கரும்பு இனிக்குது|Karumbu inikkudhu|The sugar cane is sweet
புது டிரஸ் போடு|Pudhu dress podu|Wear new clothes
மாட்டுக்கு இன்னைக்கு பொங்கல்|Maattukku innaikku Pongal|Today is Pongal for the cattle

அம்மா வீட்டுக்கு வரேன்|Amma veettukku varen|I am coming to Mom’s house
நான் கடைக்கு போறேன்|Naan kadaikku poren|I am going to the shop
மாமா வீட்டுக்கு போலாம்|Maama veettukku polaam|Let’s go to uncle’s house
நாளைக்கு ஊருக்கு போறோம்|Naalaikku oorukku porom|We are going to our home town tomorrow
எப்போ வருவீங்க?|Eppo varuveenga?|When will you come?
நான் சாயங்காலம் வரேன்|Naan saayangaalam varen|I will come in the evening
அண்ணா பஸ்ல வராரு|Anna busla varaaru|Brother is coming by bus
நீங்களும் எங்க வீட்டுக்கு வாங்க|Neengalum enga veettukku vaanga|You must come to our house too
பாட்டி வீடு பெருசு|Paatti veedu perusu|Grandma’s house is big
அஞ்சு நிமிஷத்துல வரேன்|Anju nimishathula varen|I will come in five minutes

எல்லாரும் வந்துட்டாங்களா?|Ellarum vandhuttaangala?|Has everyone come?
எல்லாரும் சாப்பிட வாங்க|Ellarum saapida vaanga|Everyone, come and eat
அப்பா நல்லா இருக்காங்களா?|Appa nalla irukkaangala?|Is your dad well?
குழந்தைங்க எப்படி இருக்காங்க?|Kuzhandhainga eppadi irukkaanga?|How are the children?
எல்லாரும் தூங்குறாங்க|Ellarum thoonguraanga|Everyone is sleeping
நாங்க நல்லா இருக்கோம்|Naanga nalla irukkom|We are well
தாத்தா நல்லா இருக்காங்க|Thaathaa nalla irukkaanga|Grandpa is well
எல்லாரும் எங்க?|Ellarum enga?|Where is everyone?
வீட்டுல யார் இருக்காங்க?|Veettula yaar irukkaanga?|Who is at home?
எல்லாரும் சேர்ந்து போட்டோ எடுக்கலாம்|Ellarum serndhu photo edukkalaam|Let’s all take a photo together

நாளைக்கு பேசலாம்|Naalaikku pesalam|Let’s talk tomorrow
மறுபடியும் வாங்க|Marupadiyum vaanga|Please come again
சேர்ந்து விளையாடலாம்|Serndhu vilaiyaadalaam|Let’s play together
மறுபடியும் பாக்கலாம்|Marupadiyum paakkalaam|Let’s meet again
இப்போ சாப்பிடலாம்|Ippo saapidalaam|Let’s eat now
தமிழ்ல பேசலாம்|Tamilla pesalam|Let’s talk in Tamil
உள்ள போலாம்|Ulla polaam|Let’s go inside
மறுபடியும் ஆரம்பிக்கலாம்|Marupadiyum aarambikkalaam|Let’s start again
கொஞ்ச நேரம் பேசலாம்|Konja neram pesalam|Let’s talk for a while
ராத்திரி போன்ல பேசலாம்|Raathiri phonela pesalam|Let’s talk on the phone tonight
`,
  "mullai-land": `
காடு ரொம்ப பெருசு|Kaadu romba perusu|The forest is very big
காட்டுல யானை இருக்கு|Kaattula yaanai irukku|There are elephants in the forest
காட்டுக்கு போலாமா?|Kaattukku polaama?|Shall we go to the forest?
காடு அமைதியா இருக்கு|Kaadu amaidhiyaa irukku|The forest is quiet
இது பச்சை காடு|Idhu pachai kaadu|This is a green forest
காட்டுல தனியா போகாத|Kaattula thaniyaa pogaadha|Don’t go into the forest alone
காட்டுல நிறைய மரம்|Kaattula niraiya maram|There are many trees in the forest
புலி காட்டுல வாழும்|Puli kaattula vaazhum|Tigers live in the forest
காட்டுல பாதை இருக்கா?|Kaattula paadhai irukkaa?|Is there a path in the forest?
காட்ட காப்பாத்தணும்|Kaatta kaappaathanum|We must protect the forest

மாடு புல் சாப்பிடுது|Maadu pul saapidudhu|The cow is eating grass
இது எங்க மாடு|Idhu enga maadu|This is our cow
மாடு பால் குடுக்கும்|Maadu paal kudukkum|The cow gives milk
மாடு எங்க போச்சு?|Maadu enga pochu?|Where did the cow go?
ரோட்டுல மாடு நிக்குது|Roattula maadu nikkudhu|A cow is standing on the road
மாட்டுக்கு தண்ணி குடு|Maattukku thanni kudu|Give the cow water
வெள்ளை மாடு அழகா இருக்கு|Vellai maadu azhaga irukku|The white cow is pretty
தாத்தாகிட்ட மூணு மாடு இருக்கு|Thaathaakitta moonu maadu irukku|Grandpa has three cows
மாடு வீட்டுக்கு வருது|Maadu veettukku varudhu|The cow is coming home
மாடு கத்துது|Maadu kaththudhu|The cow is mooing

பால் சூடா இருக்கு|Paal soodaa irukku|The milk is hot
குழந்தை பால் குடிக்குது|Kuzhandhai paal kudikkudhu|The baby is drinking milk
ஒரு பாக்கெட் பால் வாங்கு|Oru packet paal vaangu|Buy one packet of milk
எனக்கு பால் பிடிக்காது|Enakku paal pidikkaadhu|I don’t like milk
பால் பொங்கிடுச்சு|Paal pongiduchu|The milk has boiled over
காபிக்கு பால் வேணும்|Kaapikku paal venum|We need milk for the coffee
பால்ல சக்கரை போடு|Paalla sakkarai podu|Put sugar in the milk
பூனைக்கு பால் குடு|Poonaikku paal kudu|Give the cat milk
பால் தீந்துடுச்சு|Paal theendhuduchu|The milk is finished
தூங்குறதுக்கு முன்னாடி பால் குடி|Thoonguradhukku munnaadi paal kudi|Drink milk before you sleep

வெளிய மழை பெய்யுது|Veliya mazhai peiyudhu|It is raining outside
மழை வருமா?|Mazhai varuma?|Will it rain?
மழை நின்னுடுச்சு|Mazhai ninnuduchu|The rain has stopped
குடை எடுத்துட்டு போ|Kudai eduthuttu po|Take an umbrella with you
மழைல நனையாத|Mazhaila nanaiyaadha|Don’t get wet in the rain
எனக்கு மழை பிடிக்கும்|Enakku mazhai pidikkum|I like the rain
காத்து வேகமா அடிக்குது|Kaathu vegamaa adikkudhu|The wind is blowing hard
நேத்து நல்ல மழை|Nethu nalla mazhai|There was good rain yesterday
மேகம் கருப்பா இருக்கு|Megam karuppaa irukku|The clouds are dark
ஊர்ல மழை பெய்யுதா?|Oorla mazhai peiyudha?|Is it raining in your town?

பூனை மரத்துல ஏறுது|Poonai marathula aerudhu|The cat is climbing the tree
முல்லை பூ வாசனையா இருக்கு|Mullai poo vaasanaiyaa irukku|The jasmine smells lovely
கொடி சுவத்துல ஏறுது|Kodi suvathula aerudhu|The vine is climbing the wall
அவன் படி ஏறுறான்|Avan padi eruraan|He is climbing the steps
தேர் மெதுவா போகுது|Thaer medhuvaa pogudhu|The chariot is moving slowly
முல்லை பூ வெள்ளையா இருக்கும்|Mullai poo vellaiyaa irukkum|Jasmine flowers are white
அம்மா பூ வெச்சிருக்காங்க|Amma poo vechirukkaanga|Mom is wearing flowers
செடி நல்லா வளருது|Sedi nalla valarudhu|The plant is growing well
தேர் திருவிழா எப்போ?|Thaer thiruvizhaa eppo?|When is the chariot festival?
பஸ்ல ஏறுங்க|Busla erunga|Please get on the bus
`,
  "call-paatti": `
ஹலோ பாட்டி, நான் பேசுறேன்|Hello Paatti, naan pesuren|Hello Grandma, it’s me speaking
பாட்டி, கேக்குதா?|Paatti, kekkudha?|Grandma, can you hear me?
பாட்டி, என்ன பண்றீங்க?|Paatti, enna panreenga?|Grandma, what are you doing?
பாட்டி, அம்மா பேசணுமாம்|Paatti, Amma pesanumaam|Grandma, Mom wants to talk
பாட்டி, வீடியோ கால் பண்ணலாமா?|Paatti, video call pannalaama?|Grandma, shall we make a video call?
தாத்தா இருக்காங்களா?|Thaathaa irukkaangala?|Is Grandpa there?
பாட்டி, உங்க குரல் கேக்கல|Paatti, unga kural kekkala|Grandma, I can’t hear your voice
நான் அப்புறம் கூப்பிடுறேன்|Naan appuram kooppiduren|I will call later
பாட்டி, ஒரு விஷயம் சொல்லணும்|Paatti, oru vishayam sollanum|Grandma, I must tell you something
நேத்து ஏன் கூப்பிடல?|Nethu aen kooppidala?|Why didn’t you call yesterday?

என்ன சாப்பிட்டீங்க?|Enna saapitteenga?|What did you eat?
நான் சாப்பிட்டேன்|Naan saapitten|I have eaten
இன்னும் சாப்பிடல|Innum saapidala|I haven’t eaten yet
மருந்து சாப்பிட்டீங்களா?|Marundhu saapitteengala?|Have you taken your medicine?
நீங்க தூங்கிட்டீங்களா?|Neenga thoongitteengala?|Were you asleep?
அப்பா சாப்பிட்டாங்களா?|Appa saapittaangala?|Has Dad eaten?
எத்தன இட்லி சாப்பிட்டீங்க?|Ethana idli saapitteenga?|How many idlis did you eat?
காபி குடிச்சீங்களா?|Kaapi kudicheengala?|Did you drink coffee?
நேரத்துக்கு சாப்பிடுங்க|Nerathukku saapidunga|Please eat on time
வாங்க, சேர்ந்து சாப்பிடலாம்|Vaanga, serndhu saapidalaam|Come, let’s eat together

நான் சந்தோஷமா இருக்கேன்|Naan sandhoshamaa irukken|I am happy
நான் வீட்டுல இருக்கேன்|Naan veettula irukken|I am at home
நான் ஸ்கூல்ல இருக்கேன்|Naan schoolla irukken|I am at school
நான் களைப்பா இருக்கேன்|Naan kalaippaa irukken|I am tired
நான் பிஸியா இருக்கேன்|Naan busyaa irukken|I am busy
நான் இங்க தான் இருக்கேன்|Naan inga dhaan irukken|I am right here
நான் கோவமா இருக்கேன்|Naan kovamaa irukken|I am angry
நான் தயாரா இருக்கேன்|Naan thayaaraa irukken|I am ready
நான் நல்லா படிக்கிறேன்|Naan nalla padikkiren|I am studying well
நான் நல்லா தூங்கினேன்|Naan nalla thoonginen|I slept well

நீங்க எங்க இருக்கீங்க?|Neenga enga irukkeenga?|Where are you?
அம்மா எப்படி இருக்காங்க?|Amma eppadi irukkaanga?|How is Mom?
உடம்பு எப்படி இருக்கு?|Udambu eppadi irukku?|How is your health?
ஊர் எப்படி இருக்கு?|Oor eppadi irukku?|How is the town?
நீ எப்படி இருக்க?|Nee eppadi irukka?|How are you? (to a friend)
நீங்க என்ன சொல்றீங்க?|Neenga enna solreenga?|What are you saying?
நீங்க நல்லா இருக்கீங்களா?|Neenga nalla irukkeengala?|Are you well?
படம் எப்படி இருந்துச்சு?|Padam eppadi irundhuchu?|How was the film?
நீங்க யாரு?|Neenga yaaru?|Who are you?
எப்படி வந்தீங்க?|Eppadi vandheenga?|How did you come?

சீக்கிரம் வாங்க|Seekiram vaanga|Come soon
சீக்கிரம் சாப்பிடு|Seekiram saapidu|Eat quickly
சீக்கிரம் தூங்கு|Seekiram thoongu|Go to sleep early
நான் சீக்கிரம் வரேன்|Naan seekiram varen|I will come soon
சீக்கிரம் போலாம், லேட் ஆச்சு|Seekiram polaam, late aachu|Let’s go quickly, it is late
உடம்பு சீக்கிரம் சரியாகும்|Udambu seekiram sariyaagum|You will get well soon
சீக்கிரம் எழுந்திரு|Seekiram ezhundhiru|Get up early
ஞாயித்துக்கிழமை பேசலாம்|Nyaayithukkizhamai pesalam|Let’s talk on Sunday
அப்புறம் பேசலாம், பை|Appuram pesalam, bye|Let’s talk later, bye
சரி, போன வைக்கிறேன்|Sari, phona vaikkiren|OK, I am hanging up
`,
  "marutham-land": `
வயல் பச்சையா இருக்கு|Vayal pachaiyaa irukku|The field is green
தாத்தா வயல்ல இருக்காங்க|Thaathaa vayalla irukkaanga|Grandpa is in the field
வயலுக்கு போலாம்|Vayalukku polaam|Let’s go to the field
வயல்ல தண்ணி நிக்குது|Vayalla thanni nikkudhu|There is water in the field
இது யாரோட வயல்?|Idhu yaaroda vayal?|Whose field is this?
வயல்ல கொக்கு நிக்குது|Vayalla kokku nikkudhu|A crane is standing in the field
மாமா வயல்ல வேலை செய்றாரு|Maama vayalla velai seiraaru|Uncle works in the field
எங்க வயல் சின்னது|Enga vayal chinnadhu|Our field is small
வயல் வழியா நடக்கலாம்|Vayal vazhiyaa nadakkalaam|Let’s walk through the field
வயல்ல பாம்பு இருக்கும்|Vayalla paambu irukkum|There may be snakes in the field

ஆறு பெருசா இருக்கு|Aaru perusaa irukku|The river is big
ஆத்துல குளிக்கலாமா?|Aathula kulikkalaama?|Shall we bathe in the river?
இந்த ஆறு பேர் வைகை|Indha aaru per Vaigai|This river’s name is Vaigai
ஆத்துல மீன் இருக்கு|Aathula meen irukku|There are fish in the river
ஆறு கடலுக்கு போகுது|Aaru kadalukku pogudhu|The river goes to the sea
ஆத்தங்கரைல உக்காரலாம்|Aathangaraila ukkaaralaam|Let’s sit on the river bank
ஆறு வறண்டு போச்சு|Aaru varandu pochu|The river has dried up
ஆத்து தண்ணி ஜில்லுனு இருக்கு|Aathu thanni jillunu irukku|The river water is cold
ஆறு எங்க இருக்கு?|Aaru enga irukku?|Where is the river?
ஆழமா இருக்கு, போகாத|Aazhamaa irukku, pogaadha|It is deep, don’t go

நெல் வளருது|Nel valarudhu|The paddy is growing
நெல்லுல இருந்து அரிசி வரும்|Nellula irundhu arisi varum|Rice comes from paddy
வயல்ல நெல் இருக்கு|Vayalla nel irukku|There is paddy in the field
நெல் நடுறாங்க|Nel naduraanga|They are planting paddy
நெல் மஞ்சளா இருக்கு|Nel manjalaa irukku|The paddy is yellow
நாளைக்கு நெல் அறுக்கணும்|Naalaikku nel arukkanum|We must harvest the paddy tomorrow
நெல் மூட்டை கனமா இருக்கு|Nel moottai ganamaa irukku|The paddy sack is heavy
குருவி நெல் சாப்பிடுது|Kuruvi nel saapidudhu|The sparrow is eating paddy
இந்த வருஷம் நல்ல நெல்|Indha varusham nalla nel|The paddy is good this year
நெல்ல வெயில்ல காய வை|Nella veyilla kaaya vai|Dry the paddy in the sun

பையன் வேகமா ஓடுறான்|Paiyan vegamaa oduraan|The boy is running fast
நாய் ஓடுது|Naai odudhu|The dog is running
ஆத்துல படகு போகுது|Aathula padagu pogudhu|A boat is going on the river
ஓடாத, மெதுவா நட|Odaadha, medhuvaa nada|Don’t run, walk slowly
ரயில் வேகமா போகுது|Rayil vegamaa pogudhu|The train is going fast
வாத்து தண்ணில நீந்துது|Vaathu thannila neendhudhu|The duck is swimming in the water
பறவை மேல பறக்குது|Paravai mela parakkudhu|The bird is flying above
மீன் குதிக்குது|Meen kudhikkudhu|The fish is jumping
தண்ணி வேகமா வருது|Thanni vegamaa varudhu|The water is coming fast
பாப்பா நடக்குது|Paappaa nadakkudhu|The baby is walking

நாம வீடு கட்டலாம்|Naama veedu kattalaam|Let’s build a house
நாம சேர்ந்து பண்ணலாம்|Naama serndhu pannalaam|Let’s do it together
நாம பாட்டு பாடலாம்|Naama paattu paadalaam|Let’s sing a song
நாம நடந்து போலாம்|Naama nadandhu polaam|Let’s go on foot
நாம செடி நடலாம்|Naama sedi nadalaam|Let’s plant a sapling
மணல்ல கோட்டை கட்டலாம்|Manalla kottai kattalaam|Let’s build a sand castle
நாம உதவி பண்ணலாம்|Naama udhavi pannalaam|Let’s help
நாம ஒரு கதை எழுதலாம்|Naama oru kadhai ezhudhalaam|Let’s write a story
நாம கொஞ்சம் ஓய்வு எடுக்கலாம்|Naama konjam oivu edukkalaam|Let’s rest a little
நாம சமைக்கலாம் வாங்க|Naama samaikkalaam vaanga|Come, let’s cook
`,
  "dining-table": `
காபி நல்லா இருக்கு|Kaapi nalla irukku|The coffee is good
சாம்பார் ரொம்ப சூடா இருக்கு|Saambaar romba soodaa irukku|The sambar is very hot
சாப்பாடு தயாரா?|Saapadu thayaaraa?|Is the food ready?
குழம்பு காரமா இருக்கு|Kuzhambu kaaramaa irukku|The curry is spicy
தோசை மொறுமொறுனு இருக்கு|Dosai morumorunu irukku|The dosai is crispy
மாம்பழம் இனிப்பா இருக்கு|Maambazham inippaa irukku|The mango is sweet
சாப்பாடு எப்படி இருக்கு?|Saapadu eppadi irukku?|How is the food?
ரசம் புளிப்பா இருக்கு|Rasam pulippaa irukku|The rasam is sour
இன்னைக்கு சாப்பாடு அருமை|Innaikku saapadu arumai|Today’s food is wonderful
வீட்டு சாப்பாடு தான் பிடிக்கும்|Veettu saapadu dhaan pidikkum|I like home food best

இன்னும் ஒரு தோசை வேணும்|Innum oru dosai venum|I want one more dosai
கொஞ்சம் சாம்பார் வேணும்|Konjam saambaar venum|I want a little sambar
எனக்கு தயிர் வேணும்|Enakku thayir venum|I want curd
இன்னும் சோறு வேணுமா?|Innum soru venuma?|Do you want more rice?
எனக்கு போதும்|Enakku podhum|That is enough for me
காரம் வேண்டாம்|Kaaram vendaam|I don’t want it spicy
கொஞ்சம் உப்பு போடுங்க|Konjam uppu podunga|Please add a little salt
எனக்கு ஊறுகாய் வேணும்|Enakku oorugaai venum|I want pickle
இன்னும் ரெண்டு இட்லி போடுங்க|Innum rendu idli podunga|Please serve two more idlis
தம்பிக்கு இனிப்பு வேணுமாம்|Thambikku inippu venumaam|My brother says he wants a sweet

ரொம்ப பசிக்குது|Romba pasikkudhu|I am very hungry
உனக்கு பசிக்குதா?|Unakku pasikkudha?|Are you hungry?
தம்பிக்கு பசிக்குது|Thambikku pasikkudhu|My little brother is hungry
எனக்கு இப்போ பசிக்கல|Enakku ippo pasikkala|I am not hungry now
எனக்கு தாகமா இருக்கு|Enakku dhaagamaa irukku|I am thirsty
பசிக்குது, சாப்பிட போலாம்|Pasikkudhu, saapida polaam|I am hungry, let’s go and eat
நாய்க்கு பசிக்குது|Naaikku pasikkudhu|The dog is hungry
வயிறு வலிக்குது|Vayiru valikkudhu|My stomach hurts
விளையாடினா பசிக்கும்|Vilaiyaadinaa pasikkum|Playing makes you hungry
பசிச்சா சொல்லு|Pasichaa sollu|Tell me if you are hungry

சோறு இன்னும் கொஞ்சம் போடுங்க|Soru innum konjam podunga|Please serve a little more rice
இன்னும் கொஞ்சம் நேரம் குடுங்க|Innum konjam neram kudunga|Please give me a little more time
தட்டு குடுங்க|Thattu kudunga|Please give me a plate
ஒரு ஸ்பூன் குடுங்க|Oru spoon kudunga|Please give me a spoon
அக்காவுக்கு மோர் குடுங்க|Akkaavukku mor kudunga|Please give my sister buttermilk
குடிக்க ஏதாவது குடுங்க|Kudikka edhaavadhu kudunga|Please give me something to drink
இன்னும் ஒரு அப்பளம் குடுங்க|Innum oru appalam kudunga|Please give me one more appalam
சுடு தண்ணி குடுங்க|Sudu thanni kudunga|Please give me hot water
இலை போடுங்க|Ilai podunga|Please lay the banana leaf
அந்த கிண்ணம் குடுங்க|Andha kinnam kudunga|Please give me that bowl

பாயசம் சூப்பர் பாட்டி|Paayasam super Paatti|The payasam is super, Grandma
அம்மா, வயிறு நிறைஞ்சிடுச்சு|Amma, vayiru niranjiduchu|Mom, I am full
அம்மா, நீங்களும் சாப்பிடுங்க|Amma, neengalum saapidunga|Mom, you eat too
இத எப்படி செஞ்சீங்க?|Idha eppadi senjeenga?|How did you make this?
உங்க சமையல் சூப்பர்|Unga samaiyal super|Your cooking is super
எனக்கு வடை ரொம்ப பிடிக்கும்|Enakku vadai romba pidikkum|I like vadai a lot
நான் பாத்திரம் கழுவுறேன்|Naan paathiram kazhuvuren|I will wash the dishes
கை கழுவிட்டு வரேன்|Kai kazhuvittu varen|I will wash my hands and come
நாளைக்கும் இதே பண்ணுங்க|Naalaikkum idhe pannunga|Make this again tomorrow
அப்பாவுக்கு கொஞ்சம் வைங்க|Appaavukku konjam vainga|Keep a little for Dad
`,
  "neythal-land": `
கடல் நீலமா இருக்கு|Kadal neelamaa irukku|The sea is blue
கடலுக்கு போலாம்|Kadalukku polaam|Let’s go to the sea
கடல் அலை பெருசு|Kadal alai perusu|The sea waves are big
எனக்கு கடல் பிடிக்கும்|Enakku kadal pidikkum|I like the sea
கடல்ல குளிக்கலாமா?|Kadalla kulikkalaama?|Shall we bathe in the sea?
கடல் சத்தம் கேக்குது|Kadal saththam kekkudhu|I can hear the sea
கடல் தண்ணி உப்பு|Kadal thanni uppu|Sea water is salty
கடல்ல நிறைய மீன் இருக்கு|Kadalla niraiya meen irukku|There are many fish in the sea
இன்னைக்கு கடல் அமைதி|Innaikku kadal amaidhi|The sea is calm today
கடல் எவ்வளவு தூரம்?|Kadal evvalavu dhooram?|How far is the sea?

மீன் நீந்துது|Meen neendhudhu|The fish is swimming
மீன் குழம்பு சாப்பிடலாம்|Meen kuzhambu saapidalaam|Let’s eat fish curry
இந்த மீன் என்ன விலை?|Indha meen enna vilai?|What is the price of this fish?
அப்பா மீன் பிடிக்கிறாரு|Appa meen pidikkiraaru|Dad is catching fish
சின்ன மீன் அழகா இருக்கு|Chinna meen azhaga irukku|The little fish is pretty
நான் மீன் சாப்பிட மாட்டேன்|Naan meen saapida maatten|I don’t eat fish
பூனைக்கு மீன் பிடிக்கும்|Poonaikku meen pidikkum|Cats like fish
தொட்டில மூணு மீன் இருக்கு|Thottila moonu meen irukku|There are three fish in the tank
மீன் வறுவல் குடுங்க|Meen varuval kudunga|Please give me fried fish
மீன் மார்க்கெட் எங்க?|Meen market enga?|Where is the fish market?

உப்பு போட்டீங்களா?|Uppu potteengala?|Did you add salt?
சாம்பார்ல உப்பு இல்ல|Saambaarla uppu illa|There is no salt in the sambar
உப்பு அதிகமா இருக்கு|Uppu adhigamaa irukku|There is too much salt
உப்பு எங்க இருக்கு?|Uppu enga irukku?|Where is the salt?
ஒரு கிலோ உப்பு வாங்கு|Oru kilo uppu vaangu|Buy one kilo of salt
உப்ப இங்க குடு|Uppa inga kudu|Pass the salt here
உப்பு வெள்ளையா இருக்கும்|Uppu vellaiyaa irukkum|Salt is white
கடல்ல இருந்து உப்பு வரும்|Kadalla irundhu uppu varum|Salt comes from the sea
மாங்காய்க்கு உப்பு போடு|Maangaaikku uppu podu|Put salt on the green mango
கொஞ்சம் உப்பு போதும்|Konjam uppu podhum|A little salt is enough

பஸ் ஸ்டாப்புக்கு வருது|Bus stopukku varudhu|The bus is coming to the stop
கப்பல் கடல்ல போகுது|Kappal kadalla pogudhu|The ship is sailing on the sea
கப்பல் எப்போ வரும்?|Kappal eppo varum?|When will the ship come?
கரைல படகு நிக்குது|Karaila padagu nikkudhu|A boat is standing on the shore
கப்பல்ல போகணும்|Kappalla poganum|I want to go by ship
அலை கரைக்கு வருது|Alai karaikku varudhu|The waves are coming to the shore
அது ரொம்ப பெரிய கப்பல்|Adhu romba periya kappal|That is a very big ship
நாங்க கரைல நடந்தோம்|Naanga karaila nadandhom|We walked on the shore
கப்பல் கிளம்பிடுச்சு|Kappal kilambiduchu|The ship has left
பேப்பர்ல கப்பல் பண்ணலாம்|Paperla kappal pannalaam|Let’s make a paper boat

எல்லாருக்கும் இடம் இருக்கு|Ellaarukkum idam irukku|There is room for everyone
எல்லாருக்கும் தமிழ் தெரியும்|Ellaarukkum Tamil theriyum|Everyone knows Tamil
எல்லாருக்கும் ஒண்ணு குடு|Ellaarukkum onnu kudu|Give everyone one
சோறு வெந்துடுச்சா?|Soru vendhuduchaa?|Is the rice cooked?
எல்லாருக்கும் பசிக்குது|Ellaarukkum pasikkudhu|Everyone is hungry
சோறு நிறைய இருக்கு|Soru niraiya irukku|There is plenty of rice
எல்லாருக்கும் சொல்லு|Ellaarukkum sollu|Tell everyone
எனக்கு தயிர் சோறு போதும்|Enakku thayir soru podhum|Curd rice is enough for me
சாப்பாடு இன்னும் இருக்கா?|Saapadu innum irukkaa?|Is there still food left?
எல்லாருக்கும் டீ போடுறேன்|Ellaarukkum tea poduren|I will make tea for everyone
`,
  "market-numbers": `
தக்காளி எவ்வளவு?|Thakkaali evvalavu?|How much are the tomatoes?
ஒரு கிலோ எவ்வளவு?|Oru kilo evvalavu?|How much is one kilo?
மொத்தம் எவ்வளவு ஆச்சு?|Moththam evvalavu aachu?|How much is it in total?
டிக்கெட் எவ்வளவு?|Ticket evvalavu?|How much is the ticket?
அந்த சட்டை எவ்வளவு?|Andha sattai evvalavu?|How much is that shirt?
இது அம்பது ரூபா|Idhu ambadhu roobaa|This is fifty rupees
விலை ரொம்ப அதிகம்|Vilai romba adhigam|The price is too high
இது மலிவா இருக்கு|Idhu malivaa irukku|This is cheap
பூ ஒரு முழம் எவ்வளவு?|Poo oru muzham evvalavu?|How much is one length of flowers?
நூறு ரூபா இருக்கு|Nooru roobaa irukku|I have a hundred rupees

விலை கம்மி பண்ணுங்க|Vilai kammi pannunga|Please lower the price
பத்து ரூபா கம்மி பண்ணுங்க|Pathu roobaa kammi pannunga|Please take off ten rupees
சத்தம் கம்மி பண்ணுங்க|Saththam kammi pannunga|Please turn the sound down
காரம் கம்மியா போடுங்க|Kaaram kammiyaa podunga|Please make it less spicy
கடைசி விலை சொல்லுங்க|Kadaisi vilai sollunga|Tell me your last price
நாப்பது ரூபாய்க்கு குடுங்க|Naappadhu roobaaikku kudunga|Please give it for forty rupees
அங்க கம்மியா இருக்கு|Anga kammiyaa irukku|It is cheaper there
ரெண்டு வாங்கினா கம்மியா?|Rendu vaanginaa kammiyaa?|Is it cheaper if I buy two?
சக்கரை கம்மியா போடுங்க|Sakkarai kammiyaa podunga|Please add less sugar
கொஞ்சம் பாத்து சொல்லுங்க|Konjam paathu sollunga|Please give me a fair price

ஒரு கிலோ வெங்காயம்|Oru kilo vengaayam|One kilo of onions
மூணு கிலோ அரிசி வேணும்|Moonu kilo arisi venum|I want three kilos of rice
அரை கிலோ போதும்|Arai kilo podhum|Half a kilo is enough
ஒண்ணு, ரெண்டு, மூணு|Onnu, rendu, moonu|One, two, three
நாலு வாழைப்பழம் குடுங்க|Naalu vaazhaippazham kudunga|Please give me four bananas
அஞ்சு முட்டை போதும்|Anju muttai podhum|Five eggs are enough
எத்தன கிலோ வேணும்?|Ethana kilo venum?|How many kilos do you want?
ரெண்டு பை வேணும்|Rendu pai venum|I need two bags
கால் கிலோ பூண்டு|Kaal kilo poondu|A quarter kilo of garlic
பத்து மாம்பழம் வாங்கினேன்|Pathu maambazham vaanginen|I bought ten mangoes

வேற ஒண்ணு காட்டுங்க|Vera onnu kaattunga|Please show me another one
பெருசு ஒண்ணு குடுங்க|Perusu onnu kudunga|Please give me a big one
இதே மாதிரி இன்னொண்ணு இருக்கா?|Idhe maadhiri innonnu irukkaa?|Do you have another like this?
இன்னொண்ணு வாங்கலாமா?|Innonnu vaangalaama?|Shall we buy one more?
இது வேண்டாம், அது குடுங்க|Idhu vendaam, adhu kudunga|Not this, give me that one
இன்னொரு கடைக்கு போலாம்|Innoru kadaikku polaam|Let’s go to another shop
சிவப்பு கலர் இருக்கா?|Sivappu colour irukkaa?|Do you have it in red?
நல்லதா பாத்து குடுங்க|Nalladhaa paathu kudunga|Please pick a good one for me
பை ஒண்ணு குடுங்க|Pai onnu kudunga|Please give me a bag
மீதி காசு குடுங்க|Meedhi kaasu kudunga|Please give me the change

ரொம்ப நன்றி அக்கா|Romba nandri Akka|Thank you very much, sister
அண்ணா, இங்க வாங்க|Anna, inga vaanga|Brother, please come here
அண்ணா, கடை திறந்திருக்கா?|Anna, kadai thirandhirukkaa?|Brother, is the shop open?
அண்ணா, கொஞ்சம் வழி விடுங்க|Anna, konjam vazhi vidunga|Brother, please let me pass
நன்றி அண்ணா, நாளைக்கு வரேன்|Nandri Anna, naalaikku varen|Thanks brother, I will come tomorrow
அண்ணா, காசு இந்தாங்க|Anna, kaasu indhaanga|Brother, here is the money
அக்கா, இது புதுசா?|Akka, idhu pudhusaa?|Sister, is this fresh?
கடை எப்போ மூடுவீங்க?|Kadai eppo mooduveenga?|When do you close the shop?
அண்ணா, பில் குடுங்க|Anna, bill kudunga|Brother, please give me the bill
அண்ணா, கார்டு வாங்குவீங்களா?|Anna, card vaanguveengala?|Brother, do you take cards?
`,
  "neythal-journey": `
நான் நாளைக்கு வரேன்|Naan naalaikku varen|I am coming tomorrow
நான் ரயில்ல வரேன்|Naan rayilla varen|I am coming by train
அப்பா வீட்டுக்கு வந்துட்டாங்க|Appa veettukku vandhuttaanga|Dad has come home
வீட்டுக்கு போலாம்|Veettukku polaam|Let’s go home
நான் இப்போ கிளம்புறேன்|Naan ippo kilamburen|I am leaving now
நீ எப்போ வீட்டுக்கு வருவ?|Nee eppo veettukku varuva?|When will you come home?
நான் வழில இருக்கேன்|Naan vazhila irukken|I am on the way
நான் தனியா வரேன்|Naan thaniyaa varen|I am coming alone
நாங்க நாலு பேர் வரோம்|Naanga naalu per varom|Four of us are coming
நேரா வீட்டுக்கு வா|Neraa veettukku vaa|Come straight home

பஸ் லேட்டா வருது|Bus late-aa varudhu|The bus is running late
ரயில் சரியான நேரத்துக்கு வருது|Rayil sariyaana nerathukku varudhu|The train is on time
ஃப்ளைட் எத்தன மணிக்கு?|Flight ethana manikku?|What time is the flight?
ஃப்ளைட் வந்துடுச்சா?|Flight vandhuduchaa?|Has the flight arrived?
நான் லேட்டா எழுந்தேன்|Naan late-aa ezhundhen|I got up late
ஒரு மணி நேரம் லேட்|Oru mani neram late|It is one hour late
ஏர்போர்ட் ரொம்ப தூரம்|Airport romba dhooram|The airport is very far
என் பெட்டி வரல|En petti varala|My suitcase hasn’t come
பாஸ்போர்ட் எடுத்துட்டியா?|Passport eduthuttiyaa?|Did you take the passport?
லேட் ஆகும், காத்திருங்க|Late aagum, kaathirunga|It will be late, please wait

அப்பா கூப்பிட வருவாங்க|Appa kooppida varuvaanga|Dad will come to pick you up
என்னை ஸ்கூல்ல விடுங்க|Ennai schoolla vidunga|Please drop me at school
நான் வெளிய நிக்கிறேன்|Naan veliya nikkiren|I am standing outside
கேட் பக்கத்துல இருக்கேன்|Gate pakkathula irukken|I am near the gate
கார் எங்க நிக்குது?|Car enga nikkudhu?|Where is the car parked?
என்னை கூப்பிட்டீங்களா?|Ennai kooppitteengala?|Did you call me?
அஞ்சு மணிக்கு வாங்க|Anju manikku vaanga|Please come at five o’clock
வந்ததும் போன் பண்ணுங்க|Vandhadhum phone pannunga|Phone me when you arrive
என் கூட வாங்க|En kooda vaanga|Please come with me
இந்த பைய பிடிங்க|Indha paiya pidinga|Please hold this bag

நான் உன்ன மிஸ் பண்ணேன்|Naan unna miss pannen|I missed you
பாட்டிய மிஸ் பண்றேன்|Paattiya miss panren|I miss Grandma
உங்கள பாத்து ரொம்ப நாளாச்சு|Ungala paathu romba naalaachu|It has been so long since I saw you
நம்ம ஊர மிஸ் பண்றேன்|Namma oora miss panren|I miss our town
நீங்க என்னை நினைச்சீங்களா?|Neenga ennai nenacheengala?|Did you think of me?
உங்கள பாக்கணும்|Ungala paakkanum|I want to see you
அம்மா சமையல மிஸ் பண்ணேன்|Amma samaiyala miss pannen|I missed Mom’s cooking
ஒரு முத்தம் குடுங்க|Oru muththam kudunga|Give me a kiss
நீ ரொம்ப வளந்துட்ட|Nee romba valandhutta|You have grown so much
அழாத, நான் வந்துட்டேன்|Azhaadha, naan vandhutten|Don’t cry, I am here now

தோட்டம் அழகா இருக்கு|Thottam azhaga irukku|The garden is beautiful
உங்க வீடு பெருசா இருக்கு|Unga veedu perusaa irukku|Your house is big
இந்த புடவை அழகா இருக்கு|Indha pudavai azhaga irukku|This sari is beautiful
வீடு சுத்தமா இருக்கு|Veedu suththamaa irukku|The house is clean
என் ரூம் எங்க?|En room enga?|Where is my room?
இது புது வீடு|Idhu pudhu veedu|This is a new house
நிலா அழகா இருக்கு|Nilaa azhaga irukku|The moon is beautiful
வாசல்ல கோலம் இருக்கு|Vaasalla kolam irukku|There is a kolam at the doorstep
வீட்டுல எல்லாரும் இருக்காங்க|Veettula ellarum irukkaanga|Everyone is at home
நம்ம வீடு போல வருமா?|Namma veedu pola varuma?|Is any place like our own home?
`,
  "paalai-land": `
வெயில் அதிகமா இருக்கு|Veyil adhigamaa irukku|The sun is very strong
வெயில்ல போகாத|Veyilla pogaadha|Don’t go out in the sun
இன்னைக்கு வெயில் இல்ல|Innaikku veyil illa|There is no sun today
வெயில்ல தலை வலிக்குது|Veyilla thalai valikkudhu|My head hurts from the sun
தொப்பி போடு, வெயில்|Thoppi podu, veyil|Wear a hat, it is sunny
துணிய வெயில்ல காய வை|Thuniya veyilla kaaya vai|Dry the clothes in the sun
காலை வெயில் நல்லது|Kaalai veyil nalladhu|Morning sun is good for you
வெயில் கம்மி ஆகட்டும்|Veyil kammi aagattum|Let the sun cool down
வெயில்ல தாகம் எடுக்கும்|Veyilla dhaagam edukkum|The sun makes you thirsty
மே மாசம் வெயில் ஜாஸ்தி|May maasam veyil jaasthi|May is very hot

மணல் சூடா இருக்கு|Manal soodaa irukku|The sand is hot
மணல்ல விளையாடலாம்|Manalla vilaiyaadalaam|Let’s play in the sand
கால்ல மணல் ஒட்டிடுச்சு|Kaalla manal ottiduchu|Sand is stuck to my feet
மணல்ல பேர் எழுது|Manalla per ezhudhu|Write your name in the sand
ஒட்டகம் மணல்ல நடக்குது|Ottagam manalla nadakkudhu|The camel is walking on the sand
இங்க எல்லாம் மணல்|Inga ellaam manal|It is all sand here
கண்ணுல மணல் விழுந்துடுச்சு|Kannula manal vizhundhuduchu|Sand got in my eye
மணல் தங்கம் மாதிரி இருக்கு|Manal thangam maadhiri irukku|The sand looks like gold
கடற்கரை மணல் வெள்ளை|Kadarkarai manal vellai|The beach sand is white
மணல்ல நண்டு ஓடுது|Manalla nandu odudhu|A crab is running on the sand

வழி சொல்லுங்க|Vazhi sollunga|Please tell me the way
இது சரியான வழியா?|Idhu sariyaana vazhiyaa?|Is this the right way?
வழி தெரியல|Vazhi theriyala|I don’t know the way
எந்த வழில போகணும்?|Endha vazhila poganum?|Which way should I go?
நேரா போங்க|Neraa ponga|Go straight
இடது பக்கம் திரும்புங்க|Idadhu pakkam thirumbunga|Turn left
வலது பக்கம் கடை இருக்கு|Valadhu pakkam kadai irukku|The shop is on the right
கோவிலுக்கு வழி எது?|Kovilukku vazhi edhu?|Which is the way to the temple?
இது குறுக்கு வழி|Idhu kurukku vazhi|This is a short cut
வழில ஒரு பாலம் வரும்|Vazhila oru paalam varum|There will be a bridge on the way

ஸ்கூல் எவ்வளவு தூரம்?|School evvalavu dhooram?|How far is the school?
கடை பக்கம் தான்|Kadai pakkam dhaan|The shop is close by
இன்னும் எவ்வளவு நேரம்?|Innum evvalavu neram?|How much longer?
இன்னும் கொஞ்ச தூரம் தான்|Innum konja dhooram dhaan|Only a little further
மதுரை ரொம்ப தூரம்|Madurai romba dhooram|Madurai is very far
வந்து சேர்ந்துட்டோம்|Vandhu serndhuttom|We have arrived
கால் வலிக்குது, உக்காரலாம்|Kaal valikkudhu, ukkaaralaam|My legs hurt, let’s sit
இன்னும் வேலை இருக்கு|Innum velai irukku|There is still work to do
நடந்து போக முடியாது|Nadandhu poga mudiyaadhu|We cannot go on foot
ரெண்டு கிலோமீட்டர் இருக்கு|Rendu kilometre irukku|It is two kilometres

பயப்படாத, ஒண்ணும் ஆகாது|Bayappadaadha, onnum aagaadhu|Don’t be afraid, nothing will happen
நான் உன் கூட இருக்கேன்|Naan un kooda irukken|I am with you
நீங்க கவலைப்படாதீங்க|Neenga kavalaippadaadheenga|Please don’t worry
எனக்கு பயமா இருக்கு|Enakku bayamaa irukku|I am scared
எனக்கு பயம் இல்ல|Enakku bayam illa|I am not scared
நீயும் கூட வா|Neeyum kooda vaa|You come along too
என் கைய பிடி|En kaiya pidi|Hold my hand
நாய்க்கு பயப்படாத|Naaikku bayappadaadha|Don’t be afraid of the dog
தைரியமா இரு|Dhairiyamaa iru|Be brave
உன்னால முடியும்|Unnaala mudiyum|You can do it
`,
  "palai-confidence": `
எனக்கு கொஞ்சம் புரியுது|Enakku konjam puriyudhu|I understand a little
எனக்கு இங்கிலீஷ் தெரியும்|Enakku English theriyum|I know English
எனக்கு தமிழ் படிக்க தெரியும்|Enakku Tamil padikka theriyum|I can read Tamil
எனக்கு எழுத தெரியாது|Enakku ezhudha theriyaadhu|I don’t know how to write
அவருக்கு தமிழ் நல்லா தெரியும்|Avarukku Tamil nalla theriyum|He knows Tamil well
இந்த வார்த்தை தெரியுமா?|Indha vaarthai theriyuma?|Do you know this word?
வீட்டுல தமிழ் பேசுவோம்|Veettula Tamil pesuvom|We speak Tamil at home
என் தமிழ் எப்படி இருக்கு?|En Tamil eppadi irukku?|How is my Tamil?
எனக்கு தமிழ் பேச ஆசை|Enakku Tamil pesa aasai|I would love to speak Tamil
நான் தினமும் தமிழ் பேசுறேன்|Naan dhinamum Tamil pesuren|I speak Tamil every day

மெதுவா போங்க|Medhuva ponga|Please go slowly
மெதுவா சாப்பிடு|Medhuva saapidu|Eat slowly
சத்தமா பேசுங்க|Saththamaa pesunga|Please speak loudly
மெதுவா படிங்க|Medhuva padinga|Please read slowly
தமிழ்ல பேசுங்க|Tamilla pesunga|Please speak in Tamil
கொஞ்சம் மெதுவா சொல்லுங்க|Konjam medhuva sollunga|Please say it a little slowly
நீங்க வேகமா பேசுறீங்க|Neenga vegamaa pesureenga|You speak fast
கதவ மெதுவா மூடு|Kadhava medhuva moodu|Close the door gently
அமைதியா இருங்க|Amaidhiyaa irunga|Please be quiet
மெதுவா பேசினா புரியும்|Medhuva pesinaa puriyum|I understand if you speak slowly

உங்க பேர் சொல்லுங்க|Unga per sollunga|Please tell me your name
எனக்கு புரியல, சொல்லுங்க|Enakku puriyala, sollunga|I don’t understand, please tell me
இன்னொரு தடவ சொல்லுங்க|Innoru thadava sollunga|Please say it one more time
மறுபடியும் பண்ணுங்க|Marupadiyum pannunga|Please do it again
உண்மைய சொல்லு|Unmaiya sollu|Tell the truth
இதுக்கு அர்த்தம் சொல்லுங்க|Idhukku artham sollunga|Please tell me what this means
மறுபடியும் கேளுங்க|Marupadiyum kelunga|Please listen again
யார் சொன்னாங்க?|Yaar sonnaanga?|Who said so?
அம்மாகிட்ட சொல்லாத|Ammaakitta sollaadha|Don’t tell Mom
மறுபடியும் முயற்சி பண்ணு|Marupadiyum muyarchi pannu|Try again

நான் படிச்சிட்டு இருக்கேன்|Naan padichittu irukken|I am reading
நான் சாப்பிட்டுட்டு இருக்கேன்|Naan saapittuttu irukken|I am eating
அம்மா பேசிட்டு இருக்காங்க|Amma pesittu irukkaanga|Mom is talking
நான் டான்ஸ் கத்துக்கிறேன்|Naan dance kathukkiren|I am learning to dance
தினமும் புதுசா கத்துக்கணும்|Dhinamum pudhusaa kathukkanum|We should learn something new every day
நீ என்ன பண்ணிட்டு இருக்க?|Nee enna pannittu irukka?|What are you doing right now?
நான் நீச்சல் கத்துக்கிட்டேன்|Naan neechal kathukkitten|I have learned to swim
பாட்டிகிட்ட சமையல் கத்துக்கிட்டேன்|Paattikitta samaiyal kathukkitten|I learned cooking from Grandma
நான் வேலை பாத்துட்டு இருக்கேன்|Naan velai paathuttu irukken|I am working
தமிழ் கத்துக்க ஆசையா இருக்கு|Tamil kathukka aasaiyaa irukku|I am keen to learn Tamil

பரவால்ல, விடுங்க|Paravaalla, vidunga|It is okay, let it go
தப்பு என்னோடது, மன்னிச்சிடுங்க|Thappu ennodadhu, mannichidunga|It was my mistake, please forgive me
இது தப்பா?|Idhu thappaa?|Is this wrong?
லேட் ஆனாலும் பரவால்ல|Late aanaalum paravaalla|It is okay even if it is late
தப்பு பண்ணாதான் கத்துக்க முடியும்|Thappu pannaadhaan kathukka mudiyum|You learn only by making mistakes
வெக்கப்படாம பேசு|Vekkappadaama pesu|Speak without feeling shy
தோத்தாலும் பரவால்ல|Thoththaalum paravaalla|It is okay even if we lose
சரியா சொன்ன|Sariyaa sonna|You said it right
சின்ன தப்பு தான்|Chinna thappu dhaan|It is only a small mistake
முயற்சி பண்ணது பெருசு|Muyarchi pannadhu perusu|Trying is a big thing
`,
  "thirukkural-wisdom": `
அன்பா பேசுங்க|Anbaa pesunga|Speak with love
நல்ல வார்த்தை சொல்லு|Nalla vaarthai sollu|Say good words
கோவமா பேசாத|Kovamaa pesaadha|Don’t speak in anger
உன் பேச்சு இனிமையா இருக்கு|Un pechu inimaiyaa irukku|Your words are sweet
பெரியவங்ககிட்ட மரியாதையா பேசு|Periyavangakitta mariyaadhaiyaa pesu|Speak respectfully to elders
பொய் சொல்லாத|Poi sollaadha|Don’t tell lies
ஒரு இனிய சொல் போதும்|Oru iniya sol podhum|One kind word is enough
யாரையும் திட்டாத|Yaaraiyum thittaadha|Don’t scold anyone
சிரிச்சு பேசுங்க|Sirichu pesunga|Speak with a smile
யோசிச்சு பேசு|Yosichu pesu|Think before you speak

நல்லா படி|Nalla padi|Study well
தினமும் படிக்கணும்|Dhinamum padikkanum|You should study every day
இந்த புத்தகத்த படிங்க|Indha puthagatha padinga|Please read this book
படிச்சத மறக்காத|Padichadha marakkaadha|Don’t forget what you learned
நான் திருக்குறள் படிச்சேன்|Naan Thirukkural padichen|I read the Thirukkural
ஒரு குறள் சொல்லு|Oru kural sollu|Recite one Kural
சொன்னபடி செய்|Sonnapadi sei|Do as you said
படிப்பு ரொம்ப முக்கியம்|Padippu romba mukkiyam|Education is very important
கேள்வி கேளுங்க|Kelvi kelunga|Ask questions
புரிஞ்சு படிக்கணும்|Purinju padikkanum|Study with understanding

எல்லார்கிட்டயும் அன்பா இரு|Ellaarkittayum anbaa iru|Be loving to everyone
அன்பு தான் பெருசு|Anbu dhaan perusu|Love is what matters most
நண்பர்களுக்கு உதவி பண்ணு|Nanbargalukku udhavi pannu|Help your friends
பாட்டி ரொம்ப அன்பானவங்க|Paatti romba anbaanavanga|Grandma is very loving
விலங்குகள்கிட்ட அன்பா இரு|Vilangugalkitta anbaa iru|Be kind to animals
அவங்க நல்லா பழகுவாங்க|Avanga nalla pazhaguvaanga|They are friendly people
நாம நண்பர்கள்|Naama nanbargal|We are friends
சண்டை போடாதீங்க|Sandai podaadheenga|Please don’t fight
அன்போட குடுத்தாங்க|Anboda kuduthaanga|They gave it with love
உன்ன எனக்கு ரொம்ப பிடிக்கும்|Unna enakku romba pidikkum|I like you very much

நல்லா உழைக்கணும்|Nalla uzhaikkanum|We must work hard
அப்பா ரொம்ப உழைக்கிறாரு|Appa romba uzhaikkiraaru|Dad works very hard
முயற்சி பண்ணா முடியும்|Muyarchi pannaa mudiyum|If you try, you can
படிச்சா ஜெயிக்கலாம்|Padichaa jeyikkalaam|If you study, you can win
உழைப்புக்கு பலன் உண்டு|Uzhaippukku palan undu|Hard work has its reward
மழை வந்தா நல்லது|Mazhai vandhaa nalladhu|It is good if it rains
நேரத்த வீணாக்காத|Neratha veenaakkaadha|Don’t waste time
சோம்பேறியா இருக்காத|Sombaeriyaa irukkaadha|Don’t be lazy
நீ வந்தா சந்தோஷம்|Nee vandhaa sandhosham|I will be happy if you come
கஷ்டப்பட்டா பலன் கிடைக்கும்|Kashtappattaa palan kidaikkum|If you work for it, you will be rewarded

தமிழ் என் தாய்மொழி|Tamil en thaaimozhi|Tamil is my mother tongue
இது என் ஊர்|Idhu en oor|This is my town
நான் தமிழ் பொண்ணு|Naan Tamil ponnu|I am a Tamil girl
நான் தமிழ் பையன்|Naan Tamil paiyan|I am a Tamil boy
தமிழ் ரொம்ப பழைய மொழி|Tamil romba pazhaiya mozhi|Tamil is a very old language
தமிழ் எங்க பெருமை|Tamil enga perumai|Tamil is our pride
என் குடும்பம் பெருசு|En kudumbam perusu|My family is big
என் பேர் தமிழ் பேர்|En per Tamil per|My name is a Tamil name
தமிழ மறக்க மாட்டேன்|Tamila marakka maatten|I will not forget Tamil
என் பசங்களும் தமிழ் பேசுவாங்க|En pasangalum Tamil pesuvaanga|My children will speak Tamil too
`,
};

/** Examples by unit id, then by lesson number. */
export const EXAMPLES: Record<string, Phrase[][]> = Object.fromEntries(
  Object.entries(TEXT).map(([unit, text]) => [
    unit,
    text.trim().split(/\n\s*\n/).map((lesson) => lesson.split("\n").map((row) => {
      const [ta, roman, en] = row.split("|");
      return { ta, roman: guide(ta, roman), en };
    })),
  ]),
);
export const EXAMPLE_LIST: Phrase[] = Object.values(EXAMPLES).flat(2);
