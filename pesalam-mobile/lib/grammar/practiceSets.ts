/**
 * Practice for every grammar lesson. The kinds of exercise follow the ones Tamil Nadu school textbooks use for grammar:
 * sort into a table, find the odd one out, fill the gap, correct the mistake, and say it aloud. The words and sentences are our own.
 *
 * say   Tamil | English | picture
 * sort  Tamil name · English name = word ; word        (one line for each bucket)
 * odd   three that belong ; and the one that does not | why
 * fill  sentence with ___ | answer | wrong ; wrong | English | why
 * fix   sentence with [the wrong word] | right word | wrong ; wrong | English | why
 */
export const SETS: Record<string, string> = {
  mod_1_letters: `
say மரம் | tree | 🌳
say பழம் | fruit | 🥭
say மீன் | fish | 🐟
say நாய் | dog | 🐕
say பூனை | cat | 🐈
say வீடு | house | 🏠
sort வல்லினம் · Hard = க் ; ச் ; ட் ; ப்
sort மெல்லினம் · Soft = ங் ; ண் ; ம் ; ன்
sort இடையினம் · Medial = ய் ; ல் ; வ் ; ழ்
odd க் ; ச் ; ட் ; ம் | ம் is soft. The others are hard.
odd ங் ; ஞ் ; ந் ; ர் | ர் is medial. The others are soft.
odd ய் ; வ் ; ள் ; ப் | ப் is hard. The others are medial.
fill ப___ம் | ழ | க ; ம | fruit | Curl your tongue back for ழ, but touch nothing.
fill மீ___ | ன் | ப் ; ட் | fish | ன் is soft. Hard letters never end a Tamil word.
fill நா___ | ய் | க் ; ட் | dog | ய் is medial. Hard letters never end a Tamil word.
fill ம___ம் | ர | க ; ட | tree | மரம்: ர is a medial letter.
fix [பளம்] | பழம் | பலம் ; பணம் | fruit | பழம் has ழ. பலம் is strength, and பணம் is money.
fix [வீது] | வீடு | வீசு ; வீரு | house | வீடு has ட, with the tongue curled back.
fix [பூணை] | பூனை | பூசை ; பூளை | cat | பூனை is written with ன.`,

  mod_2_demonstratives: `
say அவன் என் நண்பன் | He is my friend | 👬
say இது என் வீடு | This is my house | 🏠
say அது பெரிய மரம் | That is a big tree | 🌳
say இவள் என் தங்கை | This is my younger sister | 👧
say அந்தப் பூ அழகு | That flower is beautiful | 🌺
say இங்கே வா | Come here | 👋
sort அ · Far = அவன் ; அது ; அங்கே ; அவை
sort இ · Near = இவன் ; இது ; இங்கே ; இவை
odd அவன் ; அவள் ; அது ; இவர் | இவர் points near. The others point far.
odd இது ; இவை ; இங்கே ; அங்கே | அங்கே points far. The others point near.
odd அங்கே ; இங்கே ; எங்கே ; நாளை | நாளை is a time. The others are places.
fill ___ என் வீடு | இது | அது ; அவன் | This is my house | இ is near: இது means this.
fill ___ மரம் பெரியது | அந்த | இந்த ; அவன் | That tree is big | அ is far: அந்த means that.
fill ___ வா | இங்கே | அங்கே ; அவை | Come here | இங்கே means here.
fill ___ புத்தகம் என்னுடையது | இந்தப் | அந்தப் ; அவன் | This book is mine | இ is near: இந்த means this.
fix [அவன்] என் அக்கா | அவள் | அது ; அவை | She is my older sister | அவள் is for a girl or a woman.
fix [இந்த] வீடு தூரத்தில் இருக்கிறது | அந்த | அவன் ; இங்கே | That house is far away | Far away needs அ: அந்த.
fix [அங்கே] வா | இங்கே | இவை ; இந்த | Come here | Here is near: இங்கே.`,

  mod_3_class_gender_number: `
say சிறுவன் ஓடினான் | The boy ran | 👦
say சிறுமி பாடினாள் | The girl sang | 👧
say பறவை பறந்தது | The bird flew | 🐦
say குதிரைகள் ஓடின | The horses ran | 🐎
say மக்கள் வந்தார்கள் | The people came | 👥
say மரம் விழுந்தது | The tree fell | 🌳
sort உயர்திணை · People = சிறுவன் ; ஆசிரியர் ; அம்மா ; மகள்
sort அஃறிணை · Animals and things = பூனை ; கல் ; மரம் ; பறவை
odd சிறுவன் ; தோழன் ; வீரன் ; அரசி | அரசி is a woman. The others are men or boys.
odd சிறுமி ; தோழி ; அரசி ; தோழன் | தோழன் is a boy. The others are women or girls.
odd குதிரைகள் ; மரங்கள் ; பறவைகள் ; சிறுவர்கள் | சிறுவர்கள் are people. The others are not.
fill சிறுமி ___ | பாடினாள் | பாடினான் ; பாடியது | The girl sang | A girl takes -ஆள்.
fill பறவை ___ | பறந்தது | பறந்தாள் ; பறந்தார்கள் | The bird flew | One animal takes -அது.
fill ஆசிரியர்கள் ___ | வந்தார்கள் | வந்தது ; வந்தாள் | The teachers came | Many people take -ஆர்கள்.
fill குதிரைகள் ___ | ஓடின | ஓடினான் ; ஓடினார்கள் | The horses ran | Many animals take -அன or -இன.
fix அரசி [வந்தான்] | வந்தாள் | வந்தது ; வந்தன | The queen came | A woman takes -ஆள்.
fix மரம் [விழுந்தான்] | விழுந்தது | விழுந்தாள் ; விழுந்தார்கள் | The tree fell | One thing takes -அது.
fix சிறுவர்கள் [ஓடின] | ஓடினார்கள் | ஓடினாள் ; ஓடியது | The children ran | Many people take -ஆர்கள்.`,

  mod_4_persons: `
say நான் வந்தேன் | I came | 🙋
say நாங்கள் வந்தோம் | We came | 👨‍👩‍👧
say நீ வந்தாய் | You came | 👉
say அவர்கள் போனார்கள் | They went | 👥
say அவள் சிரித்தாள் | She laughed | 😄
say நீங்கள் யார்? | Who are you? | ❓
sort தன்மை · The speaker = நான் ; நாம் ; நாங்கள்
sort முன்னிலை · The listener = நீ ; நீங்கள்
sort படர்க்கை · Everyone else = அவன் ; அவள் ; அது ; அவர்கள்
odd நான் ; நாம் ; நாங்கள் ; நீ | நீ is the listener. The others are the speaker.
odd அவன் ; அவள் ; அது ; நீங்கள் | நீங்கள் is the listener. The others are spoken about.
odd நாங்கள் ; நீங்கள் ; அவர்கள் ; அவன் | அவன் is one person. The others are many.
fill ___ வந்தேன் | நான் | நீ ; அவள் | I came | -ஏன் belongs to நான்.
fill ___ வந்தாய் | நீ | நான் ; அவர்கள் | You came | -ஆய் belongs to நீ.
fill ___ போனார்கள் | அவர்கள் | அவள் ; நாங்கள் | They went | -ஆர்கள் belongs to அவர்கள்.
fill நாம் ___ | எல்லோரும் | எல்லாம் ; யார் | all of us | எல்லோரும் is for people.
fix [நான்] வந்தாள் | அவள் | நீ ; நாங்கள் | She came | -ஆள் belongs to அவள்.
fix [அவன்] வந்தோம் | நாங்கள் | நீங்கள் ; அவர்கள் | We came | -ஓம் belongs to நாம் or நாங்கள்.
fix அவை [எல்லோரும்] | எல்லாம் | யார் ; நாங்கள் | all of those things | எல்லாம் is for things.`,

  mod_5_tenses: `
say நேற்று படித்தேன் | I studied yesterday | 📖
say இன்று படிக்கிறேன் | I am studying today | 📚
say நாளை படிப்பேன் | I will study tomorrow | 📅
say அவள் பாடுகிறாள் | She is singing | 🎤
say மழை பெய்தது | It rained | 🌧️
say அப்பா வருவார் | Dad will come | 👨
sort இறந்தகாலம் · Past = வந்தேன் ; படித்தாள் ; ஓடினான்
sort நிகழ்காலம் · Present = வருகிறேன் ; படிக்கிறாள் ; ஓடுகிறான்
sort எதிர்காலம் · Future = வருவேன் ; படிப்பாள் ; ஓடுவான்
odd வந்தான் ; சென்றான் ; பாடினான் ; வருவான் | வருவான் is the future. The others are the past.
odd படிக்கிறேன் ; பாடுகிறேன் ; ஓடுகிறேன் ; படித்தேன் | படித்தேன் is the past. The others are the present.
odd வருவேன் ; போவேன் ; பாடுவேன் ; போகிறேன் | போகிறேன் is the present. The others are the future.
fill நேற்று மழை ___ | பெய்தது | பெய்யும் ; பெய்கிறது | It rained yesterday | நேற்று (yesterday) needs the past.
fill நாளை நான் ___ | வருவேன் | வந்தேன் ; வந்தோம் | I will come tomorrow | வ் marks the future: வருவேன்.
fill இப்போது அவள் ___ | பாடுகிறாள் | பாடினாள் ; பாடுவாள் | She is singing now | கிறு marks the present.
fill நேற்று அவன் ___ | ஓடினான் | ஓடுவான் ; ஓடுகிறான் | He ran yesterday | நேற்று (yesterday) needs the past.
fix நேற்று நான் [வருவேன்] | வந்தேன் | வருகிறேன் ; வருவோம் | I came yesterday | Yesterday is past: வந்தேன்.
fix நாளை அவள் [பாடினாள்] | பாடுவாள் | பாடியது ; பாடினார் | She will sing tomorrow | Tomorrow is future: பாடுவாள்.
fix இப்போது அவன் [ஓடினான்] | ஓடுகிறான் | ஓடினார் ; ஓடினேன் | He is running now | Now is present: ஓடுகிறான்.`,

  mod_6_agreement: `
say நான் சாப்பிட்டேன் | I ate | 🙋
say நீ சாப்பிட்டாய் | You ate | 👉
say அவன் சாப்பிட்டான் | He ate | 👦
say அவள் சாப்பிட்டாள் | She ate | 👧
say பூனை சாப்பிட்டது | The cat ate | 🐈
say அவர்கள் சாப்பிட்டார்கள் | They ate | 👥
sort அவன் · He = வந்தான் ; பாடினான் ; சென்றான்
sort அவள் · She = வந்தாள் ; பாடினாள் ; சென்றாள்
sort அது · It = வந்தது ; பாடியது ; சென்றது
odd வந்தேன் ; பாடினேன் ; சென்றேன் ; வந்தோம் | வந்தோம் goes with “we”. The others go with “I”.
odd வந்தாள் ; பாடினாள் ; ஓடினாள் ; ஓடினான் | ஓடினான் goes with “he”. The others go with “she”.
odd வந்தார்கள் ; பாடினார்கள் ; ஓடினார்கள் ; ஓடியது | ஓடியது goes with “it”. The others go with “they”.
fill அம்மா ___ | வந்தார் | வந்தான் ; வந்தேன் | Mom came | -ஆர் shows respect.
fill நாங்கள் ___ | பாடினோம் | பாடினேன் ; பாடினார்கள் | We sang | “We” takes -ஓம்.
fill நாய் ___ | ஓடியது | ஓடினான் ; ஓடினேன் | The dog ran | One animal takes -அது.
fill நீங்கள் ___ | வந்தீர்கள் | வந்தாய் ; வந்தோம் | You all came | நீங்கள் takes -ஈர்கள்.
fix நான் [வந்தான்] | வந்தேன் | வந்தாள் ; வந்தாய் | I came | நான் takes -ஏன்.
fix அவர்கள் [பாடினாள்] | பாடினார்கள் | பாடினேன் ; பாடியது | They sang | அவர்கள் takes -ஆர்கள்.
fix பூனை [ஓடினாள்] | ஓடியது | ஓடினோம் ; ஓடினாய் | The cat ran | One animal takes -அது.`,

  mod_7_sentence_structure: `
say அம்மா சோறு சமைத்தார் | Mom cooked rice | 🍚
say நான் பால் குடித்தேன் | I drank milk | 🥛
say இவர் என் ஆசிரியர் | This is my teacher | 🧑‍🏫
say அவர் யார்? | Who is that? | ❓
say நல்ல பையன் | good boy | 👦
say தம்பி பந்து வாங்கினான் | Younger brother bought a ball | ⚽
sort எழுவாய் · Who = அம்மா ; நான் ; வேலன்
sort செயப்படுபொருள் · What = மரத்தை ; பாலை ; பந்தை
sort பயனிலை · Does = குடித்தேன் ; வெட்டினான் ; சமைத்தார்
odd குடித்தேன் ; வந்தான் ; ஓடினாள் ; மரத்தை | மரத்தை is an object. The others are verbs.
odd நல்ல ; பெரிய ; சிறிய ; போ | போ is a command. The others describe.
odd போ ; வா ; நட ; பெண் | பெண் is a noun. The others are commands.
fill நான் ___ குடித்தேன் | பால் | நல்ல ; வந்தான் | I drank milk | The object goes in the middle.
fill அவர் ___? | யார் | போ ; நல்ல | Who is that? | A question word can end the sentence.
fill ___ பெண் | நல்ல | போ ; யார் | good girl | The describing word comes before the noun.
fill வேலன் மரத்தை ___ | வெட்டினான் | நல்ல ; பால் | Velan cut the tree | The verb comes last.
fix வேலன் மரத்தை [நல்ல] | வெட்டினான் | யார் ; மரம் | Velan cut the tree | The sentence needs a verb at the end.
fix நான் பால் [குடித்தான்] | குடித்தேன் | குடித்தாள் ; குடித்தது | I drank milk | நான் takes -ஏன்.
fix அவர் [எங்கே]? | யார் | எப்போது ; போ | Who is that? | யார் means who. எங்கே means where.`,

  mod_8_word_joining: `
say கடையில் பழம் இருக்கிறது | There is fruit in the shop | 🏪
say மலையில் மழை | Rain on the mountain | ⛰️
say தெருவில் நாய் | A dog in the street | 🐕
say அம்மாவை அழை | Call Mother | 👩
say பூவில் தேன் | Honey in the flower | 🌺
say தீயில் கை வைக்காதே | Don’t put your hand in the fire | 🔥
sort ய் · After இ, ஈ, ஐ = மணி ; கடை ; மலை ; தீ
sort வ் · After other vowels = அம்மா ; பூ ; தெரு ; பலா
odd கடையில் ; மலையில் ; தீயில் ; பூவில் | பூவில் joins with வ். The others join with ய்.
odd அம்மாவை ; பூவை ; தெருவை ; மலையை | மலையை joins with ய். The others join with வ்.
odd மணி ; கிளி ; புலி ; பூ | பூ ends in ஊ. The others end in இ.
fill கடை + இல் = ___ | கடையில் | கடைவில் ; கடைஇல் | in the shop | கடை ends in ஐ, so add ய்.
fill பூ + இல் = ___ | பூவில் | பூயில் ; பூஇல் | in the flower | பூ ends in ஊ, so add வ்.
fill மலை + ஐ = ___ | மலையை | மலைவை ; மலைஐ | the mountain (object) | மலை ends in ஐ, so add ய்.
fill அப்பா + ஐ = ___ | அப்பாவை | அப்பாயை ; அப்பாஐ | Dad (object) | அப்பா ends in ஆ, so add வ்.
fix [கடைவில்] பழம் வாங்கினேன் | கடையில் | கடைஇல் ; கடைமில் | I bought fruit in the shop | After ஐ, add ய்.
fix [தெருயில்] நாய் ஓடியது | தெருவில் | தெருஇல் ; தெருமில் | The dog ran in the street | தெரு takes வ்.
fix [அம்மாயை] அழைத்தேன் | அம்மாவை | அம்மாஐ ; அம்மானை | I called Mother | After ஆ, add வ்.`,

  l2_mod_1_sentence_types: `
say நீ வந்தாயா? | Did you come? | ❓
say உள்ளே வா | Come in | 🚪
say இன்று மழை பெய்தது | It rained today | 🌧️
say ஆகா! என்ன அழகு! | Wow! How beautiful! | 🤩
say நான் வரவில்லை | I did not come | 🙅
say அவன் ஆசிரியரா? | Is he a teacher? | 🧑‍🏫
sort செய்தி · Statement = மழை பெய்தது ; நான் படித்தேன்
sort கட்டளை · Command = உள்ளே வா ; பாடம் படி
sort வினா · Question = நீ வந்தாயா? ; அவர் யார்?
sort உணர்ச்சி · Feeling = ஆகா! என்ன அழகு! ; ஐயோ! வலிக்கிறது!
odd நீ வந்தாயா? ; அவர் யார்? ; இது என்ன? ; உள்ளே வா | உள்ளே வா is a command. The others are questions.
odd வரவில்லை ; படிக்கவில்லை ; போகவில்லை ; வந்தேன் | வந்தேன் says it happened. The others say it did not.
odd போ ; வா ; படி ; யார்? | யார்? is a question. The others are commands.
fill நீ ___? | வந்தாயா | வந்தாய் ; வா | Did you come? | -ஆ at the end asks.
fill முருகன் பாடம் ___ | படிக்கவில்லை | படித்தான் ; படித்தானா | Murugan did not study the lesson | -வில்லை says it did not happen.
fill ___ மாடு? | எந்த | அந்த ; நல்ல | Which cow? | எந்த before a noun asks “which?”
fill ஆகா! என்ன ___! | அழகு | வா ; யார் | Wow! How beautiful! | என்ன அழகு! shows a strong feeling.
fix அவன் [வந்தான்]? | வந்தானா | வா ; வந்தது | Did he come? | Add -ஆ to ask.
fix நான் [படித்தேன்] | படிக்கவில்லை | படித்தானா ; படி | I did not study | -வில்லை says it did not happen.
fix [இந்த] மாடு? | எந்த | ஆகா ; இது | Which cow? | எந்த asks “which?”`,

  l2_mod_2_commands_wishes: `
say இங்கே வாருங்கள் | Please come here | 🙏
say உட்காருங்கள் | Please sit | 🪑
say ஓடாதே | Don’t run | 🚫
say தண்ணீர் குடி | Drink water | 💧
say பாடம் படி | Study the lesson | 📖
say நீங்கள் சாப்பிடுங்கள் | Please eat | 🍽️
sort நண்பரிடம் · To a friend = வா ; உட்கார் ; சாப்பிடு ; படி
sort பெரியவரிடம் · To an elder = வாருங்கள் ; உட்காருங்கள் ; சாப்பிடுங்கள் ; படியுங்கள்
odd ஓடாதே ; பேசாதே ; போகாதே ; ஓடு | ஓடு says “run”. The others say “don’t”.
odd வாருங்கள் ; நடங்கள் ; உட்காருங்கள் ; வா | வா is for a friend. The others show respect.
odd வாழ்க ; வருக ; வாழிய ; போகாதே | போகாதே says “don’t”. The others are wishes.
fill தாத்தா, இங்கே ___ | வாருங்கள் | வா ; வராதே | Grandpa, please come here | Elders get -உங்கள்.
fill தம்பி, ___ | ஓடாதே | ஓடுங்கள் ; ஓடு | Little brother, don’t run | -ஆதே says “don’t”.
fill பாட்டி, ___ | உட்காருங்கள் | உட்கார் ; உட்காராதே | Grandma, please sit | Elders get -உங்கள்.
fill தமிழ் ___! | வாழ்க | போ ; உட்கார் | Long live Tamil! | -க makes a wish.
fix ஐயா, உள்ளே [வா] | வாருங்கள் | வராதே ; வந்தான் | Sir, please come in | Show respect with -உங்கள்.
fix தம்பி, மழையில் [விளையாடு] | விளையாடாதே | விளையாடுங்கள் ; விளையாடினான் | Little brother, don’t play in the rain | -ஆதே says “don’t”.
fix பாட்டி, [சாப்பிடு] | சாப்பிடுங்கள் | சாப்பிடாதே ; சாப்பிட்டான் | Grandma, please eat | Elders get -உங்கள்.`,

  l2_mod_3_vocative: `
say அண்ணா, இங்கே வா | Older brother, come here | 👦
say அம்மா, பசிக்கிறது | Mom, I’m hungry | 👩
say முருகா, எங்கே போகிறாய்? | Murugan, where are you going? | ❓
say மகளே, வா | Daughter, come | 👧
say தம்பி, ஓடாதே | Little brother, don’t run | 🚫
say அரசே, வணக்கம் | Greetings, O King | 👑
sort பெயர் · Talking about them = முருகன் ; அண்ணன் ; அரசன் ; மகன்
sort விளி · Calling them = முருகா ; அண்ணா ; அரசே ; மகனே
odd முருகா ; அண்ணா ; கண்ணா ; முருகன் | முருகன் is the name. The others call someone.
odd அம்மா ; அப்பா ; தம்பி ; அண்ணன் | அண்ணன் changes to அண்ணா when you call. The others stay the same.
odd மகனே ; மகளே ; அரசே ; மகள் | மகள் is the name word. The others call someone.
fill ___, இங்கே வா | அண்ணா | அண்ணன் ; அண்ணனை | Older brother, come here | அண்ணன் → அண்ணா
fill ___, வணக்கம் | அரசே | அரசன் ; அரசனை | Greetings, O King | அரசன் → அரசே
fill ___, எங்கே போகிறாய்? | முருகா | முருகன் ; முருகனை | Murugan, where are you going? | முருகன் → முருகா
fill ___, வா | மகளே | மகள் ; மகளை | Daughter, come | மகள் → மகளே
fix [கண்ணன்], இங்கே வா | கண்ணா | கண்ணனை ; கண்ணனால் | Kannan, come here | கண்ணன் → கண்ணா
fix [மகன்], படி | மகனே | மகனை ; மகனுக்கு | Son, study | மகன் → மகனே
fix [அண்ணன்], உட்கார் | அண்ணா | அண்ணனை ; அண்ணனிடம் | Older brother, sit | அண்ணன் → அண்ணா`,

  l2_mod_4_case_endings: `
say நான் வீட்டில் இருக்கிறேன் | I am at home | 🏠
say அம்மாவுக்குப் பூ கொடுத்தேன் | I gave Mom a flower | 🌺
say நான் பேருந்தில் வந்தேன் | I came by bus | 🚌
say இது என்னுடைய பை | This is my bag | 👜
say அவன் ஊரிலிருந்து வந்தான் | He came from the town | 🏘️
say நான் பாலைக் குடித்தேன் | I drank the milk | 🥛
sort -ஐ · The object = மரத்தை ; பாலை
sort -கு · To or for = அம்மாவுக்கு ; ஊருக்கு
sort -இல் · In or on = வீட்டில் ; மரத்தில்
sort -இலிருந்து · From = ஊரிலிருந்து ; வண்டியிலிருந்து
odd வீட்டில் ; மரத்தில் ; ஆற்றில் ; வீட்டை | வீட்டை is the object. The others say where.
odd எனக்கு ; அவனுக்கு ; அம்மாவுக்கு ; அவனை | அவனை is the object. The others mean “to” or “for”.
odd அவனுடைய ; அம்மாவுடைய ; என்னுடைய ; அவனிடம் | அவனிடம் means “to him”. The others say whose.
fill பறவை ___ இருக்கிறது | மரத்தில் | மரத்தை ; மரத்துக்கு | The bird is in the tree | -இல் says where.
fill நான் ___ போகிறேன் | ஊருக்குப் | ஊரை ; ஊரில் | I am going to town | -கு says “to”.
fill இது ___ புத்தகம் | அவனுடைய | அவனை ; அவனுக்கு | This is his book | -உடைய says whose.
fill அவன் ___ இறங்கினான் | வண்டியிலிருந்து | வண்டியை ; வண்டிக்கு | He got down from the cart | -இலிருந்து says “from”.
fix நான் [அம்மாவை] பூ கொடுத்தேன் | அம்மாவுக்குப் | அம்மாவில் ; அம்மாவிலிருந்து | I gave Mom a flower | Giving goes “to” someone: -கு.
fix மீன் [ஆற்றை] நீந்தியது | ஆற்றில் | ஆற்றுக்கு ; ஆற்றுடைய | The fish swam in the river | -இல் says where.
fix அவன் [மரத்தில்] வெட்டினான் | மரத்தை | மரத்துக்கு ; மரத்திலிருந்து | He cut the tree | The tree is the object: -ஐ.`,

  l2_mod_5_modifiers_participles: `
say செந்தாமரை மலர்ந்தது | The red lotus bloomed | 🪷
say பாடிய பெண் வந்தாள் | The woman who sang came | 🎤
say படித்த பையன் வென்றான் | The boy who studied won | 🏆
say அவன் சாப்பிட்டுப் போனான் | He ate and went | 🍽️
say அழகான வீடு | beautiful house | 🏡
say அவள் ஓடி வந்தாள் | She came running | 🏃
sort பெயரெச்சம் · Before a noun = வந்த ; படித்த ; பாடிய ; ஓடிய
sort வினையெச்சம் · Before a verb = வந்து ; படித்து ; பாடி ; ஓடி
odd வந்து ; படித்து ; சாப்பிட்டு ; வந்த | வந்த waits for a noun. The others wait for a verb.
odd பாடிய ; ஓடிய ; வந்த ; ஓடி | ஓடி waits for a verb. The others wait for a noun.
odd பெரிய ; சிறிய ; நல்ல ; போனான் | போனான் is a finished verb. The others describe.
fill ___ பையன் | படித்த | படித்து ; படி | the boy who studied | Before a noun: படித்த.
fill அவன் ___ போனான் | சாப்பிட்டுப் | சாப்பிட்ட ; சாப்பிடு | He ate and went | Before a verb: சாப்பிட்டு.
fill ___ பெண் | பாடிய | பாடி ; பாடினாள் | the woman who sang | Before a noun: பாடிய.
fill அவள் ___ வந்தாள் | ஓடி | ஓடிய ; ஓடினாள் | She came running | Before a verb: ஓடி.
fix [வந்து] மனிதன் யார்? | வந்த | வந்தான் ; வா | Who is the man who came? | Before a noun: வந்த.
fix அவன் பாடம் [படித்த] விளையாடினான் | படித்து | படிக்கிறான் ; படி | He studied, then played | Before a verb: படித்து.
fix [பெரியது] வீடு | பெரிய | பெரியவன் ; பெரியவர் | big house | Right before a noun: பெரிய.`,

  l2_mod_6_helpers_nouns_sounds: `
say அவன் வந்துவிட்டான் | He has arrived | 🙌
say மழை சடசடவென்று பெய்தது | The rain pattered down | 🌧️
say அவள் கலகலவென்று சிரித்தாள் | She laughed merrily | 😂
say நீந்துதல் நல்ல பயிற்சி | Swimming is good exercise | 🏊
say வேலை முடிந்துவிட்டது | The work is finished | ✅
say ஓடை சலசலவென்று ஓடியது | The stream ran babbling along | 🏞️
sort தொழிற்பெயர் · Action nouns = படித்தல் ; ஆடல் ; கல்வி ; பார்வை
sort இரட்டைக்கிளவி · Sound words = கலகல ; சடசட ; சலசல ; படபட
odd கலகல ; சலசல ; சடசட ; படித்தல் | படித்தல் is an action noun. The others are sound words.
odd ஆடல் ; பாடல் ; கல்வி ; ஆடினான் | ஆடினான் is a verb. The others are nouns.
odd வந்துவிட்டான் ; முடித்துவிட்டாள் ; போய்விட்டான் ; வருவான் | வருவான் has not happened yet. The others are completely done.
fill ஓடை ___ ஓடியது | சலசலவென்று | படித்தல் ; சிரித்து | The stream ran babbling along | சலசல is the sound of a stream.
fill அவன் வேலையை முடித்து___ | விட்டான் | தல் ; கலகல | He has finished the work | விடு says it is completely done.
fill ___ நல்லது | படித்தல் | படித்தான் ; படித்த | Reading is good | -தல் turns the action into a noun.
fill அவள் ___ சிரித்தாள் | கலகலவென்று | சடசடவென்று ; படித்தல் | She laughed merrily | கலகல is the sound of happy laughter.
fix மழை [கலகலவென்று] பெய்தது | சடசடவென்று | படித்தல் ; சிரித்து | The rain pattered down | சடசட is the sound of rain.
fix [நீந்தினான்] நல்ல பயிற்சி | நீந்துதல் | நீந்திய ; நீந்து | Swimming is good exercise | -தல் makes the action a noun.
fix பேருந்து [வந்துவிட்டான்] | வந்துவிட்டது | வந்துவிட்டாள் ; வந்துவிட்டேன் | The bus has arrived | A bus is a thing: -அது.`,

  l2_mod_7_number_neutral_nouns: `
say ஒரு மாடு வந்தது | One cow came | 🐄
say மாடுகள் வந்தன | The cows came | 🐄
say இரண்டு மரங்கள் உள்ளன | There are two trees | 🌳
say வீடு பெரியது | The house is big | 🏠
say பறவைகள் பறந்தன | The birds flew | 🐦
say பூ மலர்ந்தது | The flower bloomed | 🌺
sort ஒருமை · One = வந்தது ; பறந்தது ; ஓடியது ; விழுந்தது
sort பன்மை · Many = வந்தன ; பறந்தன ; ஓடின ; விழுந்தன
odd வந்தன ; ஓடின ; பறந்தன ; வந்தது | வந்தது means one. The others mean many.
odd மரங்கள் ; மாடுகள் ; வீடுகள் ; மாடு | மாடு has no -கள். The others do.
odd அது ; இது ; எது ; அவை | அவை means many. The others mean one.
fill மாடுகள் ___ | வந்தன | வந்தது ; வந்தான் | The cows came | Many things take -அன.
fill ஒரு பறவை ___ | பறந்தது | பறந்தன ; பறந்தாள் | One bird flew | One thing takes -அது.
fill இரண்டு ___ | மரங்கள் | மரத்தை ; மரத்தில் | two trees | -கள் says there are many.
fill வீடு ___ | இடிந்தன | இடிந்தது ; இடிந்தான் | The houses collapsed | The noun stays the same. -அன tells you there are many.
fix மரங்கள் [விழுந்தது] | விழுந்தன | விழுந்தான் ; விழுந்தாள் | The trees fell | Many things take -அன.
fix ஒரு மாடு [ஓடின] | ஓடியது | ஓடினார்கள் ; ஓடினான் | One cow ran | One thing takes -அது.
fix [அது] பறந்தன | அவை | அவன் ; இது | They flew (birds) | -அன needs அவை.`,

  l2_mod_8_easy_word_joining: `
say வாழைப்பழம் இனிது | Bananas are sweet | 🍌
say அந்தப் பையன் யார்? | Who is that boy? | 👦
say மண்வீடு சிறியது | The mud house is small | 🛖
say நான் அங்குச் சென்றேன் | I went there | 🚶
say நான் புளிச்சோறு சாப்பிட்டேன் | I ate tamarind rice | 🍚
say இந்தப் பூ அழகு | This flower is beautiful | 🌺
sort இயல்பு · No change = மண்வீடு ; பொன்மணி ; தமிழ்மொழி
sort மிகுதல் · The hard letter doubles = வாழைப்பழம் ; பலாக்காய் ; புளிச்சோறு
odd வாழைப்பழம் ; பலாக்காய் ; புளிச்சோறு ; மண்வீடு | மண்வீடு does not change. The others gain a letter.
odd அந்தப் பையன் ; இந்தப் பூ ; எந்தப் பக்கம் ; அந்த மரம் | ம is soft, so nothing doubles in அந்த மரம்.
odd அறிவில்லை ; கதவுடைத்தான் ; நாடாண்டான் ; பொன்மணி | பொன்மணி does not change. The others lost an உ.
fill வாழை + பழம் = ___ | வாழைப்பழம் | வாழைபழம் ; வாழைக்பழம் | banana | ப doubles: ப் + ப.
fill அந்த___ பையன் | ப் | க் ; ச் | that boy | The next word starts with ப, so add ப்.
fill பால் + இனிது = ___ | பாலினிது | பாலிஇனிது ; பால்லினிது | milk is sweet | The vowel hops onto ல்.
fill கல் + எறிந்தான் = ___ | கல்லெறிந்தான் | கலெறிந்தான் ; கல்வெறிந்தான் | he threw a stone | கல் is short, so ல் doubles first.
fix நான் [வாழைபழம்] வாங்கினேன் | வாழைப்பழம் | வாழைக்பழம் ; வாழைச்பழம் | I bought a banana | ப doubles: ப் + ப.
fix [இந்தக்] பூ அழகு | இந்தப் | இந்தச் ; இந்தத் | This flower is beautiful | The next word starts with ப, so add ப்.
fix அவன் [அங்குப்] சென்றான் | அங்குச் | அங்குக் ; அங்குத் | He went there | The next word starts with ச, so add ச்.`,

  l3_mod_1_longer_sentences: `
say அம்மாவும் அப்பாவும் வந்தார்கள் | Mom and Dad came | 👨‍👩‍👧
say காலையில் எழுந்து குளித்தேன் | I got up in the morning and bathed | 🚿
say பாலும் பழமும் வாங்கினேன் | I bought milk and fruit | 🥛
say நான் பள்ளிக்குப் போனேன் | I went to school | 🏫
say அவன் குளித்துச் சாப்பிட்டான் | He bathed and ate | 🍽️
say பாடம் படித்து விளையாடினோம் | We studied and then played | ⚽
sort நடுவில் · Middle action = எழுந்து ; குளித்து ; சாப்பிட்டு ; படித்து
sort முடிவில் · Last verb = போனான் ; குளித்தேன் ; வந்தார்கள் ; விளையாடினோம்
odd எழுந்து ; குளித்து ; படித்து ; போனான் | போனான் can end a sentence. The others cannot.
odd அம்மாவும் ; அப்பாவும் ; தம்பியும் ; வந்தார்கள் | வந்தார்கள் is the verb. The others are joined with -உம்.
odd வந்தேன் ; போனேன் ; படித்தேன் ; வந்து | வந்து is not finished. The others are complete.
fill அம்மாவும் அப்பாவும் ___ | வந்தார்கள் | வந்தான் ; வந்து | Mom and Dad came | Two people need the plural.
fill நான் காலையில் ___ குளித்தேன் | எழுந்து | எழுந்தேன் ; எழுந்தான் | I got up in the morning and bathed | A middle action ends in -து or -உ.
fill நான் பாலும் ___ வாங்கினேன் | பழமும் | பழம் ; பழத்தில் | I bought milk and fruit | Put -உம் on both words.
fill நான் ஊருக்குப் ___ | போனேன் | போனான் ; போய் | I went to town | நான் takes -ஏன்.
fix அண்ணனும் தம்பியும் [வந்தான்] | வந்தார்கள் | வந்து ; வந்தேன் | Both brothers came | Two people need the plural.
fix அவள் [குளித்தாள்] சாப்பிட்டாள் | குளித்துச் | குளித்த ; குளி | She bathed and ate | Only the last verb is complete.
fix நான் பாடம் படித்து [விளையாடி] | விளையாடினேன் | விளையாடினான் ; விளையாடு | I studied, then played | The last verb must be complete.`,

  l3_mod_2_sentence_structures: `
say மழை பெய்தால் குடை எடு | If it rains, take an umbrella | ☂️
say பசித்ததால் சாப்பிட்டேன் | I ate because I was hungry | 🍽️
say நான் வந்தபோது அவன் தூங்கினான் | When I came, he was asleep | 😴
say நான் பள்ளிக்குச் சென்றேன் | I went to school | 🏫
say அவன் ஓடினான், ஆனால் விழுந்தான் | He ran, but he fell | 🏃
say நீ படித்தால் வெற்றி பெறுவாய் | If you study, you will succeed | 🏆
sort காரணம் · Because = பெய்ததால் ; பசித்ததால் ; படித்ததால்
sort நிபந்தனை · If = பெய்தால் ; பசித்தால் ; படித்தால்
odd பெய்ததால் ; பசித்ததால் ; வந்ததால் ; வந்தால் | வந்தால் means “if”. The others mean “because”.
odd வந்தபோது ; படித்தபோது ; பெய்தபோது ; பெய்தால் | பெய்தால் means “if”. The others mean “when”.
odd ஆனால் ; அல்லது ; ஆகவே ; மழை | மழை is a noun. The others join sentences.
fill மழை ___, நான் குடை எடுத்தேன் | பெய்ததால் | பெய்தால் ; பெய்யும் | Because it rained, I took an umbrella | -ததால் gives the reason.
fill நீ ___, நான் மகிழ்வேன் | வந்தால் | வந்ததால் ; வந்தாய் | If you come, I will be happy | -தால் says “if”.
fill அவன் ஓடினான், ___ விழுந்தான் | ஆனால் | அல்லது ; போல | He ran, but he fell | ஆனால் means “but”.
fill நான் ___ அவள் பாடினாள் | வந்தபோது | வந்தால் ; வந்தேன் | When I came, she was singing | -போது says “when”.
fix மழை [பெய்தால்], நான் நேற்று வரவில்லை | பெய்ததால் | பெய்யும் ; பெய்து | Because it rained, I did not come yesterday | It already happened, so give the reason: -ததால்.
fix நீ [படித்ததால்] வெற்றி பெறுவாய் | படித்தால் | படித்தாய் ; படித்த | If you study, you will succeed | -தால் says “if”.
fix பால் [ஆனால்] மோர் குடி | அல்லது | போல ; ஆகவே | Drink milk or buttermilk | அல்லது means “or”.`,

  l3_mod_3_adjectives_adverbs: `
say வேகமாக ஓடு | Run fast | 🏃
say மெதுவாகப் பேசு | Speak slowly | 🐢
say அழகான பூ | beautiful flower | 🌺
say பெரிய யானை | big elephant | 🐘
say இனிய பாடல் | sweet song | 🎵
say அவன் சத்தமாகச் சிரித்தான் | He laughed loudly | 😂
sort பெயருக்கு முன் · Describes a thing = அழகான ; வேகமான ; இனிய ; பெரிய
sort வினைக்கு முன் · Describes an action = அழகாக ; வேகமாக ; மெதுவாக ; சத்தமாக
odd அழகாக ; வேகமாக ; மெதுவாக ; அழகான | அழகான describes a thing. The others describe an action.
odd நல்ல ; பெரிய ; புதிய ; வேகமாக | வேகமாக describes an action. The others describe a thing.
odd செய்த ; படித்த ; வந்த ; செய்யும் | செய்யும் is the future. The others are the past.
fill ___ பூ | அழகான | அழகாக ; அழகில் | beautiful flower | Before a noun: -ஆன.
fill அவன் ___ ஓடினான் | வேகமாக | வேகமான ; வேகம் | He ran fast | Before a verb: -ஆக.
fill ___ யானை | பெரிய | பெரிதாக ; பெரியவன் | big elephant | Before a noun: பெரிய.
fill அவள் ___ பாடினாள் | அழகாகப் | அழகான ; அழகை | She sang beautifully | Before a verb: -ஆக.
fix அவன் [வேகமான] ஓடினான் | வேகமாக | வேகத்தை ; வேகம் | He ran fast | Before a verb: -ஆக.
fix [அழகாக] வீடு | அழகான | அழகில் ; அழகை | beautiful house | Before a noun: -ஆன.
fix [மெதுவான] பேசு | மெதுவாகப் | பெரிய ; புதிய | Speak slowly | Before a verb: -ஆக.`,

  l3_mod_4_comparisons: `
say அவள் மயில் போல ஆடினாள் | She danced like a peacock | 🦚
say யானை குதிரையை விடப் பெரியது | An elephant is bigger than a horse | 🐘
say அவன் சிங்கம் போல வந்தான் | He came like a lion | 🦁
say தம்பி என்னை விட உயரம் | My younger brother is taller than me | 📏
say அவள் பாட்டில் சிறந்தவள் | She is the best at singing | 🎤
say தேன் போல இனிது | sweet like honey | 🍯
sort போல · Like = மயில் போல ; தேன் போல ; சிங்கம் போல
sort விட · More than = என்னை விட ; அதை விட ; குதிரையை விட
odd அவனை ; அதை ; என்னை ; மயில் | மயில் has no -ஐ. The others are ready for விட.
odd மயில் போல ; பாம்பு போல ; தேன் போல ; அதை விட | அதை விட means “more than”. The others mean “like”.
odd பெரியது ; சிறியது ; உயரமானது ; போல | போல means “like”. The others describe a thing.
fill அவள் மயில் ___ ஆடினாள் | போல | விட ; உடன் | She danced like a peacock | போல means “like”.
fill யானை குதிரையை ___ பெரியது | விடப் | போலப் ; உடன் | An elephant is bigger than a horse | -ஐ விட means “more than”.
fill அவன் ___ விட உயரம் | என்னை | நான் ; எனக்கு | He is taller than me | விட needs -ஐ: என்னை.
fill அவள் ___ சிறந்தவள் | பாட்டில் | பாட்டை ; பாட்டு | She is the best at singing | -இல் says what someone is great at.
fix யானை [குதிரை] விடப் பெரியது | குதிரையை | குதிரைக்கு ; குதிரையில் | An elephant is bigger than a horse | விட needs -ஐ.
fix தேன் [விட] இனிது | போல | உடன் ; கொண்டு | sweet like honey | போல means “like”.
fix அவன் [நான்] விட உயரம் | என்னை | எனக்கு ; என்னில் | He is taller than me | விட needs -ஐ: என்னை.`,

  l3_mod_5_causative_and_voice: `
say அம்மா குழந்தையை எழுப்பினார் | Mom woke the child | 👶
say ஆசிரியர் தமிழ் கற்பித்தார் | The teacher taught Tamil | 🧑‍🏫
say வீடு கட்டப்பட்டது | The house was built | 🏠
say அவன் என்னைச் சிரிக்க வைத்தான் | He made me laugh | 😂
say கடிதம் எழுதப்பட்டது | The letter was written | ✉️
say தம்பி கடிதம் எழுதினான் | Younger brother wrote a letter | ✍️
sort செய்வினை · Someone did it = எழுதினான் ; கட்டினான் ; அடித்தான்
sort செயப்பாட்டு வினை · It was done = எழுதப்பட்டது ; கட்டப்பட்டது ; அடிக்கப்பட்டான்
odd எழுதப்பட்டது ; கட்டப்பட்டது ; செய்யப்பட்டது ; எழுதினான் | எழுதினான் says who did it. The others say it was done.
odd செய்ய வை ; சிரிக்க வை ; நடக்க வை ; சிரி | சிரி means laugh yourself. The others make someone else do it.
odd எழுப்பு ; உருட்டு ; கற்பி ; எழு | எழு means get up yourself. The others do it to someone or something.
fill வீடு ___ | கட்டப்பட்டது | கட்டினான் ; கட்டு | The house was built | -ப்பட்டது says it was done.
fill கடிதம் ___ எழுதப்பட்டது | தம்பியால் | தம்பியை ; தம்பி | The letter was written by younger brother | -ஆல் means “by”.
fill அவன் என்னைச் சிரிக்க ___ | வைத்தான் | பட்டது ; சிரித்தான் | He made me laugh | வை makes someone do it.
fill ஆசிரியர் தமிழ் ___ | கற்பித்தார் | கற்கப்பட்டது ; கற்றேன் | The teacher taught Tamil | கற்பி means teach. கல் means learn.
fix கடிதம் [எழுதினான்] | எழுதப்பட்டது | எழுதிய ; எழுது | The letter was written | A letter cannot write. It was written: -ப்பட்டது.
fix மரம் [வேலனை] வெட்டப்பட்டது | வேலனால் | வேலனுக்கு ; வேலன் | The tree was cut by Velan | -ஆல் means “by”.
fix அம்மா குழந்தையை [எழுந்தார்] | எழுப்பினார் | எழுந்தது ; எழுந்து | Mom woke the child | எழுப்பு means wake someone up.`,

  l3_mod_6_direct_indirect_speech: `
say அவன் 'நான் வருவேன்' என்றான் | He said, “I will come” | 💬
say அவள் தனக்குப் பசிப்பதாகச் சொன்னாள் | She said that she was hungry | 🍽️
say அம்மா 'சாப்பிடு' என்றார் | Mom said, “Eat” | 👩
say ஆசிரியர் 'படி' என்றார் | The teacher said, “Study” | 🧑‍🏫
say அவர் 'நலமா?' என்று கேட்டார் | He asked, “Are you well?” | 🙂
say அப்பா நாளை வருவதாகச் சொன்னார் | Dad said that he would come tomorrow | 👨
sort நேர்க்கூற்று · Exact words = 'நான் வருவேன்' என்றான் ; 'சாப்பிடு' என்றார் ; 'நலமா?' என்று கேட்டார்
sort அயற்கூற்று · Reported = வருவதாகச் சொன்னான் ; பசிப்பதாகச் சொன்னாள் ; படித்ததாகச் சொன்னார்
odd வருவதாக ; போவதாக ; பசிப்பதாக ; வருவேன் | வருவேன் is someone’s exact word. The others report it.
odd என்றான் ; என்றாள் ; என்றார் ; வந்தான் | வந்தான் means he came. The others mean “said”.
odd சொன்னான் ; கூறினான் ; கேட்டான் ; ஓடினான் | ஓடினான் means he ran. The others are about speaking.
fill 'நான் வருவேன்' ___ கண்ணன் சொன்னான் | என்று | தான் ; போல | Kannan said, “I will come” | என்று closes the exact words.
fill கண்ணன், ___ வருவதாகச் சொன்னான் | தான் | நீ ; என்று | Kannan said that he himself would come | நான் becomes தான்.
fill கண்ணன் தான் ___ சொன்னான் | வருவதாகச் | வருவேன் ; வந்து | Kannan said that he would come | A report takes -ஆக.
fill அம்மா 'சாப்பிடு' ___ | என்றார் | சாப்பிட்டார் ; போல | Mom said, “Eat” | என்றார் means “said”, with respect.
fix கண்ணன், [நான்] வருவதாகச் சொன்னான் | தான் | நீ ; என்று | Kannan said that he himself would come | In a report, நான் becomes தான்.
fix 'நான் வருவேன்' [போல] சொன்னான் | என்று | தான் ; விட | He said, “I will come” | என்று closes the exact words.
fix அவள் தான் [வருவேன்] சொன்னாள் | வருவதாகச் | வருவாள் ; வந்தாள் | She said that she would come | A report takes -ஆக.`,

  l3_mod_7_eight_answers: `
say இது செய்வாயா? | Will you do this? | ❓
say நான் செய்வேன் | I will do it | 👍
say நான் செய்ய மாட்டேன் | I won’t do it | 🙅
say நீயே செய் | Do it yourself | 👉
say எனக்குக் கை வலிக்கிறது | My hand hurts | 🤕
say கடை அங்கே இருக்கிறது | The shop is over there | 🏪
sort சுட்டு விடை · Points = இது ; அங்கே ; இதோ
sort மறை விடை · Says no = செய்ய மாட்டேன் ; வர மாட்டேன் ; தர மாட்டேன்
sort நேர் விடை · Says yes = செய்வேன் ; வருவேன் ; தருவேன்
odd வருவேன் ; செய்வேன் ; தருவேன் ; வர மாட்டேன் | வர மாட்டேன் says no. The others say yes.
odd இது ; அது ; அங்கே ; வருவேன் | வருவேன் says yes. The others point.
odd கை வலிக்கிறது ; தலை வலிக்கிறது ; பசிக்கிறது ; நீயே செய் | நீயே செய் gives the job back. The others say how you feel.
fill வருவாயா? ___ | வருவேன் | வர மாட்டேன் ; நீ வா | Will you come? I will come | A straight yes: நேர் விடை.
fill பாடுவாயா? ___ | பாட மாட்டேன் | பாடுவேன் ; நீ பாடு | Will you sing? I won’t sing | A straight no: மறை விடை.
fill கடை எங்கே? ___ | அங்கே | வருவேன் ; மாட்டேன் | Where is the shop? Over there | A pointing answer: சுட்டு விடை.
fill எழுதுவாயா? ___ | கை வலிக்கிறது | எழுதுவேன் ; அங்கே | Will you write? My hand hurts | You say how you feel: உற்றதுரைத்தல் விடை.
fix வருவாயா? [செய்வேன்] | வருவேன் | அங்கே ; வந்தாய் | Will you come? I will come | Answer with the same verb.
fix நான் வர [மாட்டான்] | மாட்டேன் | மாட்டாள் ; மாட்டார் | I won’t come | நான் takes -ஏன்.
fix கடை எங்கே? [நாளை] | அங்கே | யார் ; வருவேன் | Where is the shop? Over there | எங்கே asks for a place.`,

  l3_mod_8_sandhi_and_word_types: `
say மாங்காய் புளிக்கும் | Raw mango is sour | 🥭
say மரவேர் பெரியது | The tree root is big | 🌳
say பற்பொடி வாங்கு | Buy tooth powder | 🦷
say கிளி பேசும் | The parrot talks | 🦜
say குதிரை ஓடியது | The horse ran | 🐎
say தம்பி சிறியவன் | Younger brother is small | 👦
sort தோன்றல் · A letter arrives = மாங்காய் ; நாய்க்கால் ; வாழைப்பழம்
sort திரிதல் · A letter changes = பற்பொடி ; பொற்குடம் ; கற்சிலை
sort கெடுதல் · A letter leaves = மரவேர் ; பழமரம் ; மரநிழல்
odd பற்பொடி ; பொற்குடம் ; கற்சிலை ; மரவேர் | மரவேர் lost a letter. In the others a letter changed.
odd மரவேர் ; பழமரம் ; மரநிழல் ; மாங்காய் | மாங்காய் gained a letter. The others lost one.
odd கிள்ளை ; தத்தை ; பரி ; கிளி | கிளி is an everyday word. The others live in books.
fill மா + காய் = ___ | மாங்காய் | மாகாய் ; மாற்காய் | unripe mango | ங் arrives in between.
fill மரம் + வேர் = ___ | மரவேர் | மரம்வேர் ; மரங்வேர் | tree root | ம் leaves.
fill பல் + பொடி = ___ | பற்பொடி | பன்பொடி ; பம்பொடி | tooth powder | ல் changes to ற்.
fill பொன் + குடம் = ___ | பொற்குடம் | பொங்குடம் ; பொல்குடம் | gold pot | ன் changes to ற்.
fix [மரம்வேர்] பெரியது | மரவேர் | மரங்வேர் ; மரற்வேர் | The tree root is big | ம் leaves.
fix [மாகாய்] புளிக்கும் | மாங்காய் | மாற்காய் ; மாந்காய் | Raw mango is sour | ங் arrives in between.
fix [கல்சிலை] அழகு | கற்சிலை | கம்சிலை ; கன்சிலை | The stone statue is beautiful | ல் changes to ற்.`,
};
