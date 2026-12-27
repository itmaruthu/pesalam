# Pesalam: Tamil content audit and redesign

Date: 27 December 2026. Agent 1 finds; Agent 2 fixes.

**Status, 27 December 2026: all 92 fixes are applied in the app.** The quoted wrong texts below describe the app before the fixes. How the broad ones were done:

- **ERR-001:** grammar examples show the home form (🗣️) under the written form where the two differ. Old and bookish forms are marked 📜 Book Tamil and have no home form.
- **ERR-002, ERR-073, ERR-078:** English spellings come from one key (`lib/roman.ts`), so they are the same in grammar, letters, journey, conversations and challenges. Common English loanwords keep their English spelling.
- **ERR-080:** ன for ண and ற for ர still pass, because the recogniser itself mixes them up, but the learner is told which letter to listen for again.
- **Where the wording differs from the suggestion below:** ERR-063 and ERR-064 use one sentence (கண்ணன், தான் வருவதாகக் கூறினான்), ERR-032 calls அம்மா, and ERR-082 uses நல்ல சொற்களைப் பேசுங்கள் as the written line.
- **Also fixed, not numbered:** a Level 1 quiz question on முருகன் வந்தானா? had two right answers.

The redesigned lesson and mini-games in Output 2 are proposals and are not built. A Tamil teacher has not yet reviewed the content.

---

# OUTPUT 1 · AGENT 1: Audit report

**Overall accuracy score: 62 / 100.** This is a judgement, not a calculation. The classical grammar is mostly sound. The score is low because the Grammar tab hides that much of it is old written Tamil, and because some quizzes reward forms that are wrong or no longer used.

| | Count |
|---|---|
| Total issues | 92 |
| Critical / moderate / minor | 13 / 57 / 22 |
| In the Grammar tab / rest of the app | 70 / 22 |
| By category | example 27, grammar_rule 22, spoken_vs_written 13, pronunciation 10, sandhi 9, quiz 8, spelling 3 |

**Scope.** All 24 grammar modules and their quizzes, the alphabet, journey lessons, examples, conversations, story, speaking challenges, letter quiz, bank and speech scorer. Audio was not judged by ear. An issue repeated in several places is listed once.

**Severity.** Critical: the learner says or writes something wrong or unusable. Moderate: a gap or odd choice that will cause mistakes. Minor: polish.

| ID | Where | Category | Severity | Exact wrong text | Why it is wrong | Beginner confusion | Rule reference |
|---|---|---|---|---|---|---|---|
| **ERR-001** | All 24 modules | `spoken_vs_written` | critical | அவர்கள் வந்தார்கள் | Every grammar form is written Tamil (some of it centuries old) and nothing says so. The Journey and Talk tabs teach spoken Tamil. | Learner says வந்தார்கள் at home, hears வந்தாங்க, and thinks one is wrong. | செந்தமிழ் / பேச்சுத்தமிழ்: two registers, label both |
| **ERR-002** | All 24 modules | `pronunciation` | moderate | வேலன் மரத்தை வெட்டினான் | No grammar example has a transliteration. A beginner who cannot read yet has only the audio. | Cannot connect the sound to the letters or practise without sound. | Beginner lessons: script + sound + meaning |
| **ERR-003** | L1·M1 Letters | `grammar_rule` | moderate | Put them together and you can read everything. | 12 + 18 + 216 = 246. ஆய்த எழுத்து ஃ is left out, so the 247 never adds up. Grantha letters (ஜ ஷ ஸ ஹ), used in the app’s own ஸ்கூல் and ஜில்லுனு, are never mentioned. | Meets ஃ or ஸ் and thinks the app or the word is broken. | எழுத்து: உயிர் 12, மெய் 18, உயிர்மெய் 216, ஆய்தம் 1 = 247 |
| **ERR-004** | L1·M1 Letters | `pronunciation` | moderate | Produced by the lower lip touching the upper teeth. | Mouth tips cover only the easy lip sounds. ழ, ள, ண, ற, the hard ones, get no tip, and neither do இ, ஈ, எ, ஏ, ஐ. | Learner says பழம், பள்ளி and பல் with the same English l. | எழுத்துப் பிறப்பியல் (how letters are produced) |
| **ERR-005** | L1·M2 Pointing | `grammar_rule` | moderate | உ (in between) | உ-words (உவன், உது) survive in old texts and Jaffna Tamil only. The rule presents them as living everywhere. | Says உப்பொருள் in Chennai and is not understood. | சுட்டெழுத்து அ, இ, உ. உ is வழக்கொழிந்தது (out of use) in most of today’s Tamil |
| **ERR-006** | L1·M2 Pointing | `example` | moderate | இம்மனை | மனை is an old word for house. A beginner needs அந்த / இந்த, which the lesson never gives. | Learns a word for “this house” that nobody uses, and misses the one everybody uses. | சுட்டுத்திரிபு: அந்த, இந்த |
| **ERR-007** | L1·M2 Pointing | `sandhi` | moderate | The pointing letter attaches to the front of a noun. | அ + புத்தகம் gives அப்புத்தகம், with an extra ப். The rule never mentions the doubled letter. | Writes அபுத்தகம், இமனை. | சுட்டெழுத்தின் பின் வல்லினம் மிகும்; ம, ந, ஞ, வ also double after a pointing letter |
| **ERR-008** | L1·M3 Gender | `grammar_rule` | moderate | After that, the ending tells you the gender and the number. | Not true of many nouns. தம்பி ends in -இ but is masculine; மரம் and கல் have no such ending. Level 2 Module 7 then says the noun does not show number. | Applies “-இ = feminine” and calls தம்பி a girl. | பால் follows meaning; விகுதி is only a clue |
| **ERR-009** | L1·M3 Gender | `example` | minor | தேவிமார் | Rare word. Also, the endings -ஆன், -அள், -ஆள் and -ஆர் are listed with no example at all. | Memorises endings never seen in use. | பலர்பால் விகுதி |
| **ERR-010** | L1·M4 Pronouns | `spelling` | moderate | அவைகள் | அவை is already plural. Adding -கள் makes a double plural. | Adds -கள் to everything: இவைகள், எவைகள். | பலவின்பால்: அவை, இவை (no -கள்) |
| **ERR-011** | L1·M4 Pronouns | `spoken_vs_written` | moderate | நீவிர் | யான், யாம், நீவிர் sit in the same list as everyday pronouns. நீர் is glossed simply as “respectful”, but today it sounds old, regional or curt. | Calls an elder நீர் and sounds rude. | முன்னிலை today: நீ, நீங்கள் |
| **ERR-012** | L1·M4 Pronouns | `grammar_rule` | minor | எல்லாம் works with every class and person. | Older grammar allows it, but for people today’s usage prefers எல்லாரும் / எல்லோரும். | Says நாம் எல்லாம் where family says நாம எல்லாரும். | எல்லாம் (பொது); எல்லோரும் for உயர்திணை |
| **ERR-013** | L1·M5 Tenses | `grammar_rule` | moderate | ப் | The future of அது and அவை does not use -வான் type endings. It is -உம்: அது வரும், அவை பறக்கும். This is missing. | Builds அது வருவது for “it will come”. | செய்யும் என்னும் வாய்பாட்டு வினைமுற்று |
| **ERR-014** | L1·M5 Tenses | `spoken_vs_written` | minor | ஆநின்று | A present marker found only in old literature, listed beside கிறு as an equal. | Looks for it and never meets it. | நிகழ்கால இடைநிலை: கிறு, கின்று (today) |
| **ERR-015** | L1·M5 Tenses | `grammar_rule` | moderate | en: "Always the same" | யார் is shown under “Always the same” (every gender and person), yet the same card says it is for humans only. | Asks யார் about a cat or a chair. | யார்: உயர்திணை; எது, என்ன, எவை: அஃறிணை |
| **ERR-016** | L1·M6 Agreement | `quiz` | minor | நீங்கள் செய்வீர்கள் | The only future verb in a table of past verbs, so it stands out in every quiz as the odd one. | Picks it by its look, not by the rule. | Distractors must differ in one thing only |
| **ERR-017** | L1·M7 Sentences | `example` | moderate | கீழே விழப் பார்த்தான் | An idiom. பார்த்தான் means “saw” everywhere else; here it means “almost”. | Reads it as “he saw … fall down”. | துணைவினை |
| **ERR-018** | L1·M7 Sentences | `example` | minor | He is Murugan (Noun Predicate) | இவன் is “this one, near me”. Module 2 taught exactly that. | Thinks இவன் and அவன் are the same. | அண்மைச் சுட்டு இ |
| **ERR-019** | L1·M7 Sentences | `quiz` | minor | வெட்டினான் வேலன் மரத்தை | Marked wrong here, but Level 3 Module 2 teaches that the verb may come first for emotion. | Feels tricked in Level 3. | வழக்கமான வரிசை: எழுவாய், செயப்படுபொருள், பயனிலை |
| **ERR-020** | L1·M8 Joining | `sandhi` | critical | After அ, ஆ, உ, ஊ, ஒ, ஔ add வ். | Wrong for most everyday words ending in உ. They drop உ (வீடு + இல்லை = வீடில்லை). Level 2 Module 8 teaches the opposite of this rule. ஏ and ஓ are missing too. | Writes வீடுவில்லை, காசுவில்லை. | உடம்படுமெய்; குற்றியலுகரம் drops its உ before a vowel |
| **ERR-021** | L1·M8 Joining | `example` | moderate | பூவறுத்தான் | Whole-sentence joins such as பூவறுத்தான், தீயெரிந்தது, நிலாவிருக்கிறது are not how anyone writes today, and flowers are பறி-ed, not அறு-ed. | Glues every sentence into one word. | உடம்படுமெய் appears daily inside case endings |
| **ERR-022** | L1·Bonus cards | `example` | moderate | அழைத்தல் | The Tamil meaning shown for வா is “the act of calling”. வா means come. | Thinks வா means “call”. | ஓரெழுத்து ஒருமொழி |
| **ERR-023** | L2·M1 Sentences | `spoken_vs_written` | critical | முருகன் படித்தானிலன் | The app’s only lesson on “did not” teaches an ancient form. Nobody has said it for centuries. | Cannot say “I didn’t” in Tamil. | எதிர்மறை இறந்தகாலம்: செய்யவில்லை |
| **ERR-024** | L2·M1 Sentences | `grammar_rule` | moderate | Is it Krishnan? | -ஓ is doubt (“could it be?”). -ஏ as a question is literary; today இராமனே means “Raman himself”. All three are translated the same way. | Uses -ஏ to ask questions and is understood as stressing the name. | வினா எழுத்து ஆ, ஓ, ஏ; ஐய ஓகாரம்; தேற்ற ஏகாரம் |
| **ERR-025** | L2·M1 Sentences | `example` | moderate | எம்மாடு? | Literary. Everyday Tamil is எந்த மாடு?, and the app’s own Journey uses எந்த. | Asks a shopkeeper எப்பழம்? | எகர வினா → எந்த |
| **ERR-026** | L2·M2 Commands | `spoken_vs_written` | critical | வாரும் | Presented as polite. Today வாரும் / நடவும் sound old or bossy. Polite is -உங்கள்: வாருங்கள், spoken வாங்க. The quiz marks வாரும் as the way to address an elder. | Says வாரும் to Grandma. It lands badly. | ஏவல் பன்மை: -உங்கள் / -ங்க |
| **ERR-027** | L2·M2 Commands | `example` | moderate | please fold / bend | மடி (மடிந்தான்) also means to die, and மடியும் most easily reads as “will perish”. | Asks someone to bend and says something alarming. | மடி: intransitive “fold, perish” |
| **ERR-028** | L2·M2 Commands | `spoken_vs_written` | critical | உண்ணேல் | -ஏல் belongs to Aathichudi. Everyday “don’t” is -ஆதே, polite -ஆதீர்கள். The quiz makes உண்ணேல் the only right answer for “do not eat”. | Cannot say “don’t” in real life. | எதிர்மறை ஏவல்: -ஆதே |
| **ERR-029** | L2·M2 Commands | `example` | moderate | do not reject | விலக்கேல் comes from Aathichudi’s ஈவது விலக்கேல்: do not stop someone from giving. | Misreads a famous line. | ஆத்திசூடி |
| **ERR-030** | L2·M2 Commands | `example` | moderate | ta: "தின்", en: "eat" | Said to a person, தின்னு is rude or used only among close friends. It suits animals and snacks. No warning is given. | Tells a guest to தின். | வழக்கு: சாப்பிடு for people |
| **ERR-031** | L2·M3 Calling | `grammar_rule` | critical | அரசு | அரசு means “government” or “kingship”. Calling a king is அரசே! or அரசனே! The stated rule, dropping the last letter, would give அரச, not அரசு. The quiz marks அரசு right. | Shouts “Government!” at a king. | விளி வேற்றுமை: -ஏ |
| **ERR-032** | L2·M3 Calling | `example` | moderate | அம்மை | Today அம்மை is the word for chickenpox or smallpox. Mother is simply அம்மா. | Writes “my mother” as “my pox”. | இயற்சொல்: அம்மா |
| **ERR-033** | L2·M4 Endings | `sandhi` | moderate | பொன்னாற் | Old joining turns ல் into ற், which hides the very ending being taught (-ஆல்). It is written பொன்னால் today. | Learns -ஆற் as an ending. | லகரம் திரிதல் (old style) |
| **ERR-034** | L2·M4 Endings | `grammar_rule` | moderate | Tamil attaches little words like 'in, with, from, to' to the END of nouns. | Nouns change before the ending: மரம் → மரத்தை, வீடு → வீட்டில், ஆறு → ஆற்றில். The lesson shows மரத்தை and never explains it. | Says மரம்ஐ, வீடுஇல். | சாரியை (அத்து) and இரட்டித்தல் |
| **ERR-035** | L2·M4 Endings | `grammar_rule` | moderate | "case_number": 7 | Cases run 2, 3, 4, 5, 7. The sixth, “whose”, is skipped without a word, though “my / his / Mom’s” is needed from day one. | Cannot say “Mom’s bag”. | ஆறாம் வேற்றுமை: அது, உடைய |
| **ERR-036** | L2·M4 Endings | `spelling` | minor | சோறுபோட்டான் | Two words run together. | Cannot find சோறு in the word. | சோறு + போட்டான் |
| **ERR-037** | L2·M5 Describing | `sandhi` | moderate | புளியங்கறி | For the taste “sour”, புளி joins as புளிங்கறி or புளிக்கறி. The அம் in புளியங்- belongs to the tree (புளியங்காய், புளியம்பழம்). | Mixes the taste rule with the tree rule. | நன்னூல், சுவைப்புளி |
| **ERR-038** | L2·M5 Describing | `example` | moderate | வலியற்ற | Today வலியற்ற reads “painless”. The Journey itself teaches வலி = pain. | Reads “the painless demon”. | வலிமை = strength, வலி = pain |
| **ERR-039** | L2·M5 Describing | `example` | moderate | கரைந்து போனான் | Rule: one action, then another. Here போனான் is a helper, not “went”, and people do not melt. | Thinks he dissolved and then walked off. | வினையெச்சம் vs துணைவினை |
| **ERR-040** | L2·M5 Describing | `example` | minor | வளர்ந்த சாத்தன் | சாத்தன் is a stock name in old grammar books. துவர்க்காய், in the same module, is just as rare. | Looks for a word that is only a name. | பெயரெச்சம் |
| **ERR-041** | L2·M6 Sound words | `example` | moderate | சலசலவென்று மழை பெய்தது | சலசல is a stream or rustling leaves. Rain goes சடசட. The quiz and the tip (“Rain goes சலசல”) repeat the mistake. | Uses the wrong sound word in the one topic that is all about sound. | இரட்டைக்கிளவி is fixed by usage |
| **ERR-042** | L2·M6 Sound words | `example` | minor | கலகலவென்று பேசினான் | கலகல goes with laughter. | Slightly odd sentence. | இரட்டைக்கிளவி |
| **ERR-043** | L2·M6 Action nouns | `grammar_rule` | minor | Add -தல், -அல், -பு, -வை, -வு, -வி to turn an action into a noun. | Sounds as if any ending fits any verb. Only -தல் is widely free; the rest are fixed per word. | Invents பார்பு, படிவி. | தொழிற்பெயர் விகுதி |
| **ERR-044** | L2·M7 One or many | `spoken_vs_written` | moderate | வீடு இடிந்தன | Correct in formal grammar, but today it is usually வீடுகள் இடிந்தன, and speech drops -அன. It is unlabelled. | Thinks -கள் (taught in Level 1) is wrong. | பால்பகா அஃறிணைப் பெயர் |
| **ERR-045** | L2·M7 One or many | `example` | minor | மலை இடிந்\|தது | Mountains do not collapse like buildings (இடி); they slide (சரி). This was an added example. | Odd word choice. | Collocation |
| **ERR-046** | L2·M8 Joining | `sandhi` | moderate | The hard letter that starts the second word is doubled. | Never says when. It does not double everywhere: வந்த பையன், சின்ன கடை. | Doubles after every word. | வலி மிகும் / மிகா இடங்கள் |
| **ERR-047** | L2·M8 Joining | `example` | minor | இங்குச் சென்றான் | “Went here” clashes: சென்றான் moves away, இங்கு is near. | Mixes up go and come. | செல் / வா direction |
| **ERR-048** | L2·M8 Joining | `example` | minor | "en": "jackfruit" | பலாக்காய் is the unripe fruit, cooked as a vegetable. The ripe fruit is பலாப்பழம். | Orders the wrong thing. | காய் / பழம் |
| **ERR-049** | L3·M1 Long sentences | `example` | moderate | தந்தசுத்தி செய்து | Bookish Sanskrit for brushing teeth. பாடசாலை, உண்டு and உடுத்து are dated too, in a lesson titled “Everyday”. | Learns a morning nobody describes this way. | இயற்சொல் |
| **ERR-050** | L3·M1 Long sentences | `quiz` | moderate | others: ["எழுந்து", "வணங்கி", "உண்டு"] | உண்டு (“there is”) was taught in Level 1 as a complete word. As “having eaten” it is incomplete. So it is both right and wrong here. | A careful learner is marked wrong. | உண்டு: குறிப்பு வினைமுற்று and வினையெச்சம் |
| **ERR-051** | L3·M2 Structures | `spelling` | critical | ஒளவையார் | Typed as ஒ + ள, two letters, which reads “oLavaiyār”. The name starts with the single vowel ஔ. The rest of the app spells it correctly. | Learns the great poet’s name wrong, and the voice may say it wrong. | ஔ is one letter, the 12th vowel |
| **ERR-052** | L3·M2 Structures | `grammar_rule` | moderate | Combines a supporting action phrase (வினையெச்சம்) with a main action. | A கலவை வாக்கியம் needs a supporting clause. One subject with an எச்சம் is usually counted as தனி வாக்கியம். By this rule the morning chain in Module 1 is also “complex”. | Cannot tell simple from complex. | முதன்மை வாக்கியம் + சார்பு வாக்கியம் |
| **ERR-053** | L3·M2 Structures | `quiz` | minor | answer: "விடைபெற்றுச்" | The joining letter ச் is shown as part of the word when it stands alone. In Module 6, பாடங் and கற்பிப்பதாகக் have the same fault. | Learns விடைபெற்றுச் as the word. | The joining letter appears only before the next word |
| **ERR-054** | L3·M3 Describing | `sandhi` | critical | மெல்ல பேசினான் | After மெல்ல the ப doubles. The doubling lesson came one level earlier. | Unlearns Level 2. | அகர ஈற்று வினையெச்சத்தின் பின் வலி மிகும் |
| **ERR-055** | L3·M3 Describing | `example` | moderate | sweet/pleasant tree | இனிய மரம், மெல்லிய மரம், வலிய மரம்: right grammar, but nobody says them. One noun was reused for every adjective. | Builds phrases that make people smile. | Collocation |
| **ERR-056** | L3·M3 Describing | `grammar_rule` | moderate | Before a noun: பெரிய. Before a verb: பெரிது. | பெரிது means “is big”, as Module 4 shows (இது பெரிது). As an adverb it is archaic, and பெரிது பேசினான் is not “spoke loudly”. The living ending -ஆக is never taught. | Says பெரிது பேசு for “speak loudly”. | வினையடை: -ஆக / spoken -ஆ |
| **ERR-057** | L3·M4 Comparing | `spoken_vs_written` | critical | பாம்பின் சீறினான் | -இல் / -இன் for “like” and “than” is classical. Today பாம்பின் means “the snake’s” and அவனில் “in him”. The words people use, போல and விட, are never taught as patterns. | Finishes the comparison lesson unable to compare two mangoes. | ஒப்பு: போல · உறழ்ச்சி: -ஐ விட |
| **ERR-058** | L3·M4 Comparing | `grammar_rule` | critical | அவர் செல்வத்தில் பெரியவன் | அவர் is respectful, -அன் is not. This breaks the agreement rule taught in Level 1 Module 6. | Mixes respect levels with elders. | திணை, பால், எண், இடம் இயைபு |
| **ERR-059** | L3·M4 Comparing | `quiz` | moderate | export const MEANINGS = ["like", "better / bigger than", "because of"] | The app translates the sentence “great **in** wealth”, but “in” is not an option and “because of” is marked right. | Picks by guessing. | ஏதுப் பொருள் |
| **ERR-060** | L3·M5 Passive | `grammar_rule` | moderate | முருகன் வேலனால் அடிபட்டான் | அடிபட்டான் by itself means “got hurt”. The regular passive is verb + அ + ப் + படு: அடிக்கப்பட்டான். It appears only in a side list, with no pattern. | Glues -படு to any root: படிபட்டது. | செயப்பாட்டு வினை: செய்யப்படு |
| **ERR-061** | L3·M5 Passive | `spoken_vs_written` | minor | கட்டுண்டது | Archaic. -உண் also looks like “eat”. | Reads “it ate a knot”. | -உண் செயப்பாட்டு வினை (old) |
| **ERR-062** | L3·M5 Causative | `grammar_rule` | moderate | Add endings like -வி, -பி, -கு, -சு, -டு, -து, -பு, -று | Eight endings, no way to choose, and -கு and -சு have no example. Today’s free pattern, verb + வை, is missing. | Guesses and invents words. | பிறவினை; -அ வை |
| **ERR-063** | L3·M6 Quoting | `sandhi` | moderate | பாடங் கற்பிப்பதாகக் | Writing ம் as ங் before க is an old spelling. Today it is பாடம் கற்பிப்பதாக. | Thinks “lesson” is பாடங். | மகர ஈறு (old style) |
| **ERR-064** | L3·M6 Quoting | `example` | moderate | 'நான் வருவேன்' என்று கண்ணன் கூறினான் | This is fine alone, but the indirect example is a different sentence by a different person. The change the lesson is about is never shown. | Cannot see what turned into what. | நேர்க்கூற்று → அயற்கூற்று |
| **ERR-065** | L3·M7 Answers | `spoken_vs_written` | moderate | செய்யேன் (I won't do it) | Billed as “real Tamil conversations”, but செய்யேன், உடல் நொந்தது and செய்வேனோ? are textbook lines. | Tries them on cousins. | எண்வகை விடை (types stay, words change) |
| **ERR-066** | L3·M7 Answers | `example` | moderate | உடல் நொந்தது (My body aches) | The type is “what **happened**” and the verb is past, but the English is present. The neighbour type (will ache) is then hard to tell apart. | Mixes types 6 and 7. | உற்றது (past) / உறுவது (future) |
| **ERR-067** | L3·M7 Answers | `quiz` | minor | // For a question that is asked only once, the other choices answer a different question. | “Which is the way to Chennai?” offers “I won’t do it” as an answer. | Solved without knowing any Tamil. | Plausible distractors |
| **ERR-068** | L3·M8 Joining | `sandhi` | moderate | தாய் தலை | தாய் is a பொதுப்பெயர், not an உயர்திணைப் பெயர், and in daily words it does double: தாய்ப்பால், தாய்ப்பாசம். | Rule fails on the first common word. | பொதுப்பெயர், உயர்திணைப் பெயர் முன் இயல்பு (with exceptions) |
| **ERR-069** | L3·M8 Joining | `example` | moderate | கன்மலை | கன்மலை and பொற்றகடு are rare even in books. Beginners cannot test them by ear. | Memorises fossils. | திரிதல் விகாரம் |
| **ERR-070** | L3·M8 Joining | `quiz` | minor | அவள்க் குறியள் | A made-up option with ள்க், which looks impossible in Tamil. குறியள் is archaic too. | Solved by looks alone. | Plausible distractors |
| **ERR-071** | Letter islands | `grammar_rule` | moderate | Glide from a to i in one beat. | ஐ is a long vowel, two beats, as Grammar Module 1 says. (It shortens inside some words.) | Two parts of the app disagree. | நெடில் = 2 மாத்திரை |
| **ERR-072** | Letter islands | `pronunciation` | moderate | Rest the tongue just behind the upper teeth. | This tip for ன் is almost the same as the tip for ந் (against the upper teeth). They are different places. | ந and ன stay one sound. | ந: tongue on teeth. ன: tongue on the ridge |
| **ERR-073** | Letter islands | `pronunciation` | moderate | cuṟṟu | ச is written s in saṅgu and siṅgam but c in cuṟṟu and candiran. ற்ற is written ṟṟ with no hint that it sounds like “tr”. | Says “kurru” for சுற்று. | ச word-initially ≈ s; ற்ற ≈ tr |
| **ERR-074** | Letter islands | `spoken_vs_written` | minor | ஆனை | A spoken or old form. Written Tamil, and the rest of the app, use யானை. | Two spellings for one elephant. | யானை |
| **ERR-075** | Journey · Step 1 | `grammar_rule` | critical | Uyir · Vowel 4 | உ is the 5th vowel: அ, ஆ, இ, ஈ, உ. எ is correctly numbered 7. | Counts the alphabet wrong from the first lesson. | உயிர் வரிசை |
| **ERR-076** | Journey · Step 2 | `pronunciation` | moderate | tha (soft th, as in bath) | English th in bath is a hissing sound. த is a clean stop with the tongue on the teeth. | Says “thhanni”. | த: பல் ஒலி (dental stop) |
| **ERR-077** | Journey · Step 2 | `pronunciation` | minor | va (as in water/v) | water has a w: rounded lips. வ is lip on teeth, softly. | Says “wanakkam”. | வ: இதழ்ப்பல் ஒலி |
| **ERR-078** | Journey · whole | `pronunciation` | moderate | Pongal vaazhthukkal | Roman spelling flattens Tamil: ல/ள both l, ண/ன/ந all n, ர/ற both r. It is also inconsistent (pesalam / pesalaam, Thaen / Meen / poren). Here kk is written for a single க (வாழ்த்துகள்). | Reads வெள்ளை and மலை with one l; says vaazhthu-kkal. | One symbol for one sound |
| **ERR-079** | Journey · Mullai, Paalai | `pronunciation` | moderate | variants: ["vazhi", "vali"] | The note says வலி means pain, yet a transcript “vali” scores 100 for வழி. In the same way “pal” (tooth) scores 100 for பால். | Is praised for the exact mistake the note warns about. | ழ/ல and குறில்/நெடில் change meaning |
| **ERR-080** | Speech scoring | `pronunciation` | moderate | // ண/ன and ர/ற share a sound | மறம் (valour) scores 100 for மரம் (tree), மனம் 100 for மணம். Forgiving the recogniser is fair; “Spot on!” is not. | Believes ண and ற are mastered. | ண/ன, ர/ற are different letters |
| **ERR-081** | Journey · formal lines | `sandhi` | moderate | எனக்கு பசிக்கிறது | Shown as written Tamil, where ப must double after -கு. The app does it right elsewhere (மயிலுக்குக் குளிர்கிறது). Same fault: எனக்கு தமிழ் சிறிது தெரியும். | Learns the wrong spelling as the formal one. | நான்காம் வேற்றுமைக்குப் பின் வலி மிகும் |
| **ERR-082** | Journey · Sangam | `spoken_vs_written` | moderate | இனிய உளவாக இன்னாத கூறல் (குறள் 100) | Offered as the written form of இனிய சொல் பேசுங்க. It is half a verse and by itself says “to speak harshly when sweet words exist”. | Memorises the opposite of the lesson. | Register pairs must mean the same |
| **ERR-083** | Journey · Sangam | `grammar_rule` | minor | Short -ஆ (-aa) | ஆ is a long vowel. | Doubts short and long. | ஆ: நெடில் |
| **ERR-084** | Examples · Coming home | `spoken_vs_written` | moderate | நீங்க என்ன நினைச்சீங்களா? | Meant as “did you think of **me**?”, but என்ன is the word for “what”, taught in Step 1. | Reads “What did you think?”. | என்னை (me) / என்ன (what) |
| **ERR-085** | Letter quiz | `pronunciation` | moderate | பலம் (strength) uses dental ல | ல is made on the gum ridge, not the teeth. The letter lesson says so. | Two answers for one letter. | ல: ridge (நுனி அண்ணம்) |
| **ERR-086** | Letter quiz | `quiz` | moderate | Which word means “water” (thanneer) vs “that day”? | None of the options means “that day”, so the question makes no sense. | Looks for a second meaning that is not there. | One question, one test |
| **ERR-087** | Story · Kurinji | `grammar_rule` | critical | பேகன் யாரைப் பார்த்தார்? | யாரை is for people. The answer is a peacock, அஃறிணை. The grammar section teaches exactly this rule. | Asks யார் about animals. | யார்: உயர்திணை · எது: அஃறிணை |
| **ERR-088** | Letter adventure | `grammar_rule` | critical | யார் வழி தவறியது? | யார் with the non-human verb தவறியது. The answer is a deer. | Same யார் / எது mix-up, spoken aloud. | திணை இயைபு |
| **ERR-089** | Story scrolls | `grammar_rule` | moderate | ஒரு அணை | The scrolls are written Tamil, where ஒரு becomes ஓர் before a vowel. Seven places: அணை, ஆறு, ஊர், அரிய, அதிசய … | Loses marks in school for it. | உயிரெழுத்துக்கு முன் ஓர் |
| **ERR-090** | Sangam Bank | `example` | moderate | விளக்கெண்ணெய் | This means castor oil, and is slang for a slow-witted person. It is labelled “Lamp oil”. | Buys an insult. | Usage |
| **ERR-091** | Conversations | `example` | minor | title: "Meeting people", ta: "பழக்கம்" | பழக்கம் is mostly “habit”. | Wrong word for introductions. | Usage |
| **ERR-092** | Examples · Pongal | `example` | minor | இனிய இரவு\|Iniya iravu\|Good night | A word-for-word copy of English; families rarely say it. | Sounds like a greeting card. | Usage |

**Please have a Tamil teacher confirm** these, where usage differs by region or school: ERR-005 (உ-words), ERR-026 and ERR-031 (command and calling forms still heard in some districts), ERR-037 (tamarind joining), and the spoken forms, which follow general Tamil Nadu speech.

---

# OUTPUT 2 · AGENT 2: Fixes and redesign

## 1. Fix log

Spelling key used below: ā ī ū ē ō are long · T N L R = ட ண ள ற · th = த · zh = ழ · ற்ற = tr.

| ID | Original | Corrected | Why it is better |
|---|---|---|---|
| **ERR-001** | அவர்கள் வந்தார்கள் | Tag each example Written, Spoken or Old. வந்தார்கள் (written) · வந்தாங்க (spoken) | The learner knows which form to say and which to write. |
| **ERR-002** | வேலன் மரத்தை வெட்டினான் | வேலன் மரத்தை வெட்டினான் · vēlan maraththai veTTinān | Readable from day one, with one fixed spelling key. |
| **ERR-003** | Put them together and you can read everything. | 12 + 18 + 216 + 1 (ஃ) = 247 letters. ஜ ஷ ஸ ஹ are guests, used for borrowed words. | The sum is right and borrowed words make sense. |
| **ERR-004** | Produced by the lower lip touching the upper teeth. | Add: ல tip on the ridge · ள tip curled back, touching · ழ curled back, touching nothing · ண curled-back n · ற்ற like “tr” | Coaches exactly the sounds learners get wrong. |
| **ERR-005** | உ (in between) | அ = far, இ = near. உ (in between) is old Tamil. | Two living letters to learn, one labelled fun fact. |
| **ERR-006** | இம்மனை | இந்த வீடு (this house) · அந்தப் புத்தகம் (that book) | Usable the same day. |
| **ERR-007** | The pointing letter attaches to the front of a noun. | அ + புத்தகம் = அப்புத்தகம்: the next consonant doubles | Rule now predicts the spelling shown. |
| **ERR-008** | After that, the ending tells you the gender and the number. | The ending is a clue, not a law: தோழி is feminine, but தம்பி (younger brother) is masculine. | Removes a clash between Levels 1 and 2. |
| **ERR-009** | தேவிமார் | ஆசிரியர்கள் (teachers); show one example per listed ending or drop the ending | Every ending is seen, with a word a child knows. |
| **ERR-010** | அவைகள் | அவை எல்லாம் | Correct form, and one less word to learn. |
| **ERR-011** | நீவிர் | Everyday: நான், நாங்கள், நாம், நீ, நீங்கள். Old: யான், யாம், நீர், நீவிர் | Safe pronouns first. |
| **ERR-012** | எல்லாம் works with every class and person. | People: நாம் எல்லோரும் · Things: அவை எல்லாம் | Matches the Journey, which already uses எல்லாரும். |
| **ERR-013** | ப் | Add: அது வரும் (it will come), பறவை பறக்கும் (the bird will fly) | Covers the most common future form in daily speech. |
| **ERR-014** | ஆநின்று | கிறு, கின்று. Spoken: பாடுறேன் | Two markers, plus the form they will hear. |
| **ERR-015** | en: "Always the same" | Always the same: வேறு, இல்லை, உண்டு. People only: யார் | The card no longer contradicts itself. |
| **ERR-016** | நீங்கள் செய்வீர்கள் | நீங்கள் வந்தீர்கள் (you came) | All nine rows now differ only in the ending. |
| **ERR-017** | கீழே விழப் பார்த்தான் | சாப்பிட்டு விட்டான் (he has finished eating) | Helper verb with a meaning a beginner can feel. |
| **ERR-018** | He is Murugan (Noun Predicate) | இவன் முருகன் = This is Murugan | Keeps Module 2 true. |
| **ERR-019** | வெட்டினான் வேலன் மரத்தை | Ask: “Which is the usual, calm order?” | One clear answer, no later contradiction. |
| **ERR-020** | After அ, ஆ, உ, ஊ, ஒ, ஔ add வ். | இ, ஈ, ஐ → ய். அ, ஆ, ஊ, ஓ → வ். Words like வீடு, காசு drop உ. Short தெரு, பசு keep it: தெருவோரம் | One rule set that works in both levels. |
| **ERR-021** | பூவறுத்தான் | கடை + இல் = கடையில் · அம்மா + ஐ = அம்மாவை · பூ + இல் = பூவில் | Same rule, seen in words used every day. |
| **ERR-022** | அழைத்தல் | வா = வருக (come) | The back of the card is now true. |
| **ERR-023** | முருகன் படித்தானிலன் | முருகன் படிக்கவில்லை · spoken: முருகன் படிக்கல | One pattern works for every person and verb. |
| **ERR-024** | Is it Krishnan? | கோவிந்தனா? Is it Govindan? · கிருஷ்ணனோ? Could it be Krishnan? · இராமனே: Raman himself! | Each ending has its own feeling. |
| **ERR-025** | எம்மாடு? | எந்த மாடு? | The form heard in every street. |
| **ERR-026** | வாரும் | வாருங்கள் (written) · வாங்க (spoken) | Truly polite, and the same as the Journey. |
| **ERR-027** | please fold / bend | உட்காருங்கள் · spoken உக்காருங்க (please sit) | A safe, daily word. |
| **ERR-028** | உண்ணேல் | சாப்பிடாதே (spoken: சாப்பிடாத) · polite சாப்பிடாதீங்க | The learner can stop a friend or warn an elder. |
| **ERR-029** | do not reject | விலக்கேல் = do not prevent (keep as an Aathichudi card) | Right meaning, right home. |
| **ERR-030** | ta: "தின்", en: "eat" | சாப்பிடு (eat) · note: தின்னு is for animals or teasing | Avoids an insult. |
| **ERR-031** | அரசு | அரசன் → அரசே! | Real vocative, and it matches மகன் → மகனே. |
| **ERR-032** | அம்மை | மாமா → மாமா! · பாட்டி → பாட்டி! Show அம்மை only as an old word | Family words a child really calls out. |
| **ERR-033** | பொன்னாற் | பொன்னால் செய்த மோதிரம் | The ending in the rule is visible in the word. |
| **ERR-034** | Tamil attaches little words like 'in, with, from, to' to the END of nouns. | -ம் becomes -த்து: மரம் → மரத்தில். -டு becomes -ட்டு: வீடு → வீட்டில் | Explains words already on the card. |
| **ERR-035** | "case_number": 7 | அம்மாவுடைய பை · spoken அம்மாவோட பை | Fills the gap with a daily need. |
| **ERR-036** | சோறுபோட்டான் | சோறு போட்டான் | Both known words are visible. |
| **ERR-037** | புளியங்கறி | புளிக்குழம்பு (tamarind curry) | Right joining, and on every lunch plate. |
| **ERR-038** | வலியற்ற | வலிமையற்ற அரக்கனை | Pairs neatly with வலிமையுள்ள. |
| **ERR-039** | கரைந்து போனான் | பாடம் படித்து விளையாடினான் (he studied, then played) | Two real actions, as the rule says. |
| **ERR-040** | வளர்ந்த சாத்தன் | பாடிய பெண் (the girl who sang) | Clear picture, common words. |
| **ERR-041** | சலசலவென்று மழை பெய்தது | சடசடவென்று மழை பெய்தது · ஓடை சலசலவென்று ஓடியது | Each sound matches its picture. |
| **ERR-042** | கலகலவென்று பேசினான் | கலகலவென்று சிரித்தாள் (she laughed merrily) | The natural partner word. |
| **ERR-043** | Add -தல், -அல், -பு, -வை, -வு, -வி to turn an action into a noun. | -தல் works widely: படித்தல், பாடுதல். Learn படிப்பு, பார்வை, கல்வி as whole words | One safe rule. |
| **ERR-044** | வீடு இடிந்தன | Formal: வீடு இடிந்தன · Usual: வீடுகள் இடிந்தன · With a number: இரண்டு வீடு | Links the rule to Level 1 and to shop talk. |
| **ERR-045** | மலை இடிந்\|தது | மரம் விழுந்தது / மரம் விழுந்தன | Natural verb. |
| **ERR-046** | The hard letter that starts the second word is doubled. | க ச த ப double after அந்த, இந்த, எந்த, -ஐ, -கு, அங்கு, இங்கு | A short list that is safe to trust. |
| **ERR-047** | இங்குச் சென்றான் | அங்குச் சென்றான் (he went there) | Same joining, sensible meaning. |
| **ERR-048** | "en": "jackfruit" | பலாக்காய் = unripe jackfruit | Teaches காய் vs பழம். |
| **ERR-049** | தந்தசுத்தி செய்து | காலையில் எழுந்து, பல் தேய்த்து, குளித்து, சாப்பிட்டு, பள்ளிக்குப் போனான் | Same chain, today’s words. |
| **ERR-050** | others: ["எழுந்து", "வணங்கி", "உண்டு"] | others: எழுந்து, வணங்கி, குளித்து | Only one complete verb is left. |
| **ERR-051** | ஒளவையார் | ஔவையார் | Right letter, right sound, same as the story. |
| **ERR-052** | Combines a supporting action phrase (வினையெச்சம்) with a main action. | மழை பெய்ததால், நான் குடை எடுத்தேன் (because it rained, I took an umbrella) | Two clauses, clearly joined. |
| **ERR-053** | answer: "விடைபெற்றுச்" | விடைபெற்று | The true word on the button. |
| **ERR-054** | மெல்ல பேசினான் | மெல்லப் பேசினான் · spoken மெதுவா பேசினான் | Correct spelling plus the word people say. |
| **ERR-055** | sweet/pleasant tree | இனிய குரல் (sweet voice) · மெல்லிய துணி (thin cloth) · வலிமையான கை (strong arm) | Every pair is something people say. |
| **ERR-056** | Before a noun: பெரிய. Before a verb: பெரிது. | சத்தமாகப் பேசினான் · வேகமாக ஓடினான் · spoken சத்தமா, வேகமா | One ending turns many words into adverbs. |
| **ERR-057** | பாம்பின் சீறினான் | அதைவிட இது பெரிது · spoken அத விட இது பெருசு · மயில் போல ஆடினாள் | Two words that work everywhere. Old forms move to a poetry card. |
| **ERR-058** | அவர் செல்வத்தில் பெரியவன் | அவர் செல்வத்தில் பெரியவர் | Subject and ending agree. |
| **ERR-059** | export const MEANINGS = ["like", "better / bigger than", "because of"] | Reword the option: “because of / in” | The key matches the translation shown. |
| **ERR-060** | முருகன் வேலனால் அடிபட்டான் | முருகன் வேலனால் அடிக்கப்பட்டான் | A pattern that builds any passive: செய்யப்பட்டது, எழுதப்பட்டது. |
| **ERR-061** | கட்டுண்டது | கட்டப்பட்டது | Same pattern as the main rule. |
| **ERR-062** | Add endings like -வி, -பி, -கு, -சு, -டு, -து, -பு, -று | செய்ய வை (make someone do) · சிரிக்க வை (make someone laugh) | One pattern for almost any verb. |
| **ERR-063** | பாடங் கற்பிப்பதாகக் | பாடம் கற்பிப்பதாகக் கூறினார் | பாடம் looks like பாடம். |
| **ERR-064** | 'நான் வருவேன்' என்று கண்ணன் கூறினான் | கண்ணன், தான் வருவதாகக் கூறினான் · spoken கண்ணன் வரேன்னு சொன்னான் | Same words, before and after. |
| **ERR-065** | செய்யேன் (I won't do it) | செய்ய மாட்டேன் · உடம்பு வலிக்குது · உடம்பு வலிக்கும் | Same eight types, living replies. |
| **ERR-066** | உடல் நொந்தது (My body aches) | உடல் நொந்தது = My body ached / got sore | Tense and type agree. |
| **ERR-067** | // For a question that is asked only once, the other choices answer a different question. | இது · நேராகப் போங்கள் · தெரியாது | All three could be said; only one points. |
| **ERR-068** | தாய் தலை | தம்பி சிறியவன் · அவள் கெட்டிக்காரி. Note: தாய்ப்பால் doubles | Examples that never break. |
| **ERR-069** | கன்மலை | பல் + பொடி = பற்பொடி (tooth powder) · பொன் + குடம் = பொற்குடம் (gold pot) | Known words, same change. |
| **ERR-070** | அவள்க் குறியள் | தம்பி சிறியவன் ✓ / தம்பிச் சிறியவன் ✗ | The mistake a learner would really make. |
| **ERR-071** | Glide from a to i in one beat. | Glide from a to i over two beats. | Consistent. |
| **ERR-072** | Rest the tongue just behind the upper teeth. | ன்: touch the gum ridge, a little behind the teeth. | The two n’s can be felt apart. |
| **ERR-073** | cuṟṟu | சுற்று sutru · காற்று kātru | Spelling matches the ear. |
| **ERR-074** | ஆனை | ஆந்தை (owl) for ஆ | Clean example for ஆ. |
| **ERR-075** | Uyir · Vowel 4 | Uyir · Vowel 5 | The order is right. |
| **ERR-076** | tha (soft th, as in bath) | t with the tongue touching the upper teeth, no hiss. Not the th in bath | Fixes the commonest accent slip. |
| **ERR-077** | va (as in water/v) | va: lower lip near the upper teeth, softer than English v | One clear target. |
| **ERR-078** | Pongal vaazhthukkal | Pongal vāzhththugaL, with a fixed key: L = ள, N = ண, R = ற, zh = ழ | The spelling finally carries the sound. |
| **ERR-079** | variants: ["vazhi", "vali"] | Remove vali and pal from the accepted answers | Praise matches the lesson. |
| **ERR-080** | // ண/ன and ர/ற share a sound | Keep the pass, but say: “Word understood. Listen again for ண.” | Honest, still kind. |
| **ERR-081** | எனக்கு பசிக்கிறது | எனக்குப் பசிக்கிறது · எனக்குத் தமிழ் சிறிது தெரியும் | Matches the Level 2 rule. |
| **ERR-082** | இனிய உளவாக இன்னாத கூறல் (குறள் 100) | Written: இனிய சொற்களைப் பேசுங்கள். Show Kural 100 whole, as a separate quote | A true pair, and a fair quotation. |
| **ERR-083** | Short -ஆ (-aa) | Spoken -ஆ means “if you …” | No contradiction. |
| **ERR-084** | நீங்க என்ன நினைச்சீங்களா? | நீங்க என்னை நினைச்சீங்களா? · என்னை கூப்பிட்டீங்களா? | “Me” and “what” look different. |
| **ERR-085** | பலம் (strength) uses dental ல | பலம் uses ல, tongue tip on the ridge | Agrees with the letter lesson. |
| **ERR-086** | Which word means “water” (thanneer) vs “that day”? | Which is the right spelling of “water”? | Tests ண vs ன only. |
| **ERR-087** | பேகன் யாரைப் பார்த்தார்? | பேகன் எதைப் பார்த்தார்? | Story and grammar agree. |
| **ERR-088** | யார் வழி தவறியது? | எது வழி தவறியது? | Question word and verb agree. |
| **ERR-089** | ஒரு அணை | ஓர் அணை, ஓர் ஆறு, ஓர் ஊர் (spoken: ஒரு is fine) | School-correct, like English a / an. |
| **ERR-090** | விளக்கெண்ணெய் | தீப எண்ணெய் (lamp oil) | Means what the picture shows. |
| **ERR-091** | title: "Meeting people", ta: "பழக்கம்" | அறிமுகம் (introduction) | The exact word. |
| **ERR-092** | இனிய இரவு\|Iniya iravu\|Good night | போய் தூங்கு, காலைல பாக்கலாம் (go to sleep, see you in the morning) | What Grandma would say. |

## 2. Best way to teach this (the anti-boring strategy)

**Method: “Hear it at Paatti’s door.”** Every lesson starts with two or three lines somebody says at home. The learner copies them, spots what changed, and only then sees the rule, in one sentence. The written form comes last, as a costume change of a word they already own.

**Why it beats rote.** A table asks you to remember endings. A scene gives each ending a person and a feeling. Finding the pattern yourself also makes it stick better than being told.

**The hook:** *One tiny sound, -ங்க, turns “Come!” into “Please come in, Grandma.”*

## 3. Redesigned micro-lesson (60–90 seconds)

### Polite commands: the magic -ங்க
Replaces Level 2 · Module 2. Resolves ERR-026 and ERR-028 here; ERR-027, 029 and 030 drop out with the old examples.

**Step 1 · Pattern hook (25 s).** Tap each pair and listen. What changed?

| To your little brother | To Paatti | Meaning |
|---|---|---|
| வா · vā | வா**ங்க** · vānga | come |
| இரு · iru | இரு**ங்க** · irunga | wait, stay |
| சொல்லு · sollu | சொல்லு**ங்க** · sollunga | tell |

**Step 2 · Aha! (10 s).**
> **-ங்க சேர்த்தால் மரியாதை!**
> **Add -ங்க and you are polite.**

**Step 3 · Tongue cue (15 s).** You will need ள in உள்ள (*uLLa*, inside).
- **ல**: tongue tip touches the ridge behind your top teeth. *la*
- **ள**: curl the tip back and touch the roof of your mouth. *La*
- **ழ**: curl it back the same way, but touch nothing. *zha*

**Step 4 · Spoken vs written (15 s).**

| Written (செந்தமிழ்) | Spoken (பேச்சுத்தமிழ்) |
|---|---|
| உள்ளே வாருங்கள் · uLLē vārungaL | உள்ள வாங்க · uLLa vānga |
| சொல்லுங்கள் · sollungaL | சொல்லுங்க · sollunga |
| சாப்பிடாதீர்கள் · sāppiDādhīrgaL | சாப்பிடாதீங்க · sāppiDādhīnga (please don’t eat) |

**Real life, today.**

| Tamil | Say it | Meaning | When |
|---|---|---|---|
| பாட்டி, உள்ள வாங்க! | pāTTi, uLLa vānga | Grandma, come in! | Opening the front door |
| கொஞ்சம் இருங்க. | konjam irunga | Please wait a moment. | On the phone, or to a shopkeeper |
| மெதுவா பேசுங்க. | medhuvā pēsunga | Please speak slowly. | When relatives talk too fast |

## 4. Gamified quiz pack

### Game 1 · Sound Duel 🥊 (+10 XP)
- **Instruction:** Paatti is cooking sambar. Listen, then hand her the right thing. Quick!
- **Question:** 🔊 “புளி குடுங்க!” (*puLi kuDunga*) What does she want?
- **Options:** A. 🐯 புலி (puli) · B. 🟤 புளி (puLi)
- **Correct answer:** B, tamarind
- **Wrong:** “A tiger in the sambar? Brave! Listen for the curled-back ள and try again.”
- **Right:** “Dinner is saved! Fun fact: the tiger, புலி, was the emblem of the Chola kings.”

### Game 2 · Spot the Goof 🕵️ (+15 XP)
- **Instruction:** One of these will earn you The Look. Tap it.
- **Question:** Which line forgot its manners?
- **Options:** A. பாட்டி, உள்ள வாங்க · B. தாத்தா, இங்க உக்காரு · C. டீச்சர், கொஞ்சம் இருங்க
- **Correct answer:** B. For Grandpa it is உக்காருங்க.
- **Wrong:** “That one has its -ங்க on. Look for the line that is missing it.”
- **Right:** “Manners rescued! Fun fact: -ங்க is the worn-down spoken form of the written -உங்கள்.”

### Game 3 · Drag & Snap 🧲 (+15 XP)
- **Instruction:** Snap on the tail that says “please tell me”.
- **Question:** சொல்லு + [ ? ]
- **Options:** A. -ங்க · B. -வேன் · C. -வான்
- **Correct answer:** A. சொல்லு + ங்க = சொல்லுங்க
- **Wrong:** “Close! -வேன் is “I will” and -வான் is “he will”. Which tail is for asking nicely?”
- **Right:** “Click! Now it works on பாடு, ஓடு and பேசு too.”

### Game 4 · Story Choice 🌧️ (+20 XP)
- **Instruction:** Ding-dong! It is pouring, and Thatha is on the step with a bag of mangoes.
- **Question:** What do you say?
- **Options:** A. உள்ள வா! · B. உள்ள வாங்க! · C. வெளிய போங்க!
- **Correct answer:** B
- **Wrong (A):** “He is in, but one eyebrow is up. Add the magic tail.” **Wrong (C):** “So polite! But you just sent him out into the rain. உள்ள is inside.”
- **Right:** “He hands you the biggest mango. 🥭 Fun fact: நீங்க also means “you all”, so respect treats one person like many.”

### Game 5 · Rapid-Fire Swipe ⚡ (+5 XP a card, +10 for all six)
- **Instruction:** 20 seconds. Little brother? Swipe left. Paatti? Swipe right.
- **Question:** Who are you talking to?
- **Cards:** வா · இருங்க · சாப்பிடுங்க · பாரு · கேளு · சொல்லுங்க
- **Correct answer:** Left: வா, பாரு, கேளு. Right: இருங்க, சாப்பிடுங்க, சொல்லுங்க.
- **Wrong:** “Peek at the tail: with -ங்க, it flies to Paatti.”
- **Right:** “Lightning thumbs! Kili is out of breath. 🦜”

## 5. The same recipe for all 24 modules

Examples first, then one sentence, then the two registers.

| Module | Hook examples | Sticky sentence | Written | Spoken | Best game |
|---|---|---|---|---|---|
| L1·1 Letters | ம → ம் · க → க் | A dot on top silences the vowel. | மரம்: every letter clear | மரம்: the last ம் fades into the nose | Sound Duel |
| L1·2 Pointing | அது / இது · அந்த / இந்த | அ points far. இ points near. | அங்கே, இங்கே | அங்க, இங்க | Rapid-Fire Swipe |
| L1·3 He or she | அவன் / அவள் · தோழன் / தோழி | ன் often means he, ள் she. Meaning decides. | அவள் வந்தாள் | அவ வந்தா | Spot the Goof |
| L1·4 We | நாம் / நாங்கள் | நாம் includes you. நாங்கள் leaves you out. | நாம், நாங்கள் | நாம, நாங்க | Story Choice |
| L1·5 Time | பாடினேன் · பாடுகிறேன் · பாடுவேன் | The middle of the verb tells the time. | பாடுகிறேன் | பாடுறேன் | Drag & Snap |
| L1·6 Who did it | நான் வந்தேன் · அவள் வந்தாள் | The verb’s tail shows who did it. | அவர்கள் வந்தார்கள் | அவங்க வந்தாங்க | Drag & Snap |
| L1·7 Word order | நான் பால் குடித்தேன் | Who, what, action. The verb usually comes last. | குடித்தேன் | குடிச்சேன் | Spot the Goof |
| L1·8 Joining vowels | கடை + இல் = கடையில் · பூ + இல் = பூவில் | After இ, ஈ, ஐ slip in ய். After அ, ஆ, ஊ, ஓ: வ். | கடையில், பூவில் | கடையில, பூவுல | Drag & Snap |
| L2·1 Ask and deny | வந்தான் → வந்தானா? · படி → படிக்கவில்லை | -ஆ asks a question. -அவில்லை means “did not”. | படிக்கவில்லை | படிக்கல | Rapid-Fire Swipe |
| L2·2 Polite commands | வா → வாங்க | Worked in full above. | வாருங்கள் | வாங்க | All five |
| L2·3 Calling | மகன் → மகனே! · அரசன் → அரசே! | To call someone, add -ஏ or stretch the end. | மகனே! | முருகா! அம்மா! | Sound Duel |
| L2·4 Endings | வீடு → வீட்டில் · கடை → கடைக்கு | English puts it before. Tamil sticks it on the end. | வீட்டில் | வீட்டுல | Drag & Snap |
| L2·5 Two verb shapes | படித்த பையன் · படித்து விளையாடினான் | படித்த waits for a noun. படித்து waits for an action. | படித்த, படித்து | படிச்ச, படிச்சு | Spot the Goof |
| L2·6 Sound words | சடசட (rain) · கலகல (laughter) | Say the sound twice, never once. | சடசடவென்று | சடசடன்னு | Sound Duel |
| L2·7 One or many | மரம் விழுந்தது · மரங்கள் விழுந்தன | For things: -அது is one, -அன is many. | மரங்கள் விழுந்தன | மரமெல்லாம் விழுந்துச்சு | Rapid-Fire Swipe |
| L2·8 Doubling | அந்த + பையன் = அந்தப் பையன் · கடைக்குப் போனான் | After அந்த, -ஐ and -கு, double க, ச, த, ப. | கடைக்குப் போனான் | கடைக்கு போனான் (often not doubled) | Spot the Goof |
| L3·1 Chains | எழுந்து, குளித்து, பள்ளிக்குப் போனான் | Only the last verb is finished. The others wait. | எழுந்து, குளித்து | எந்திரிச்சு, குளிச்சு | Drag & Snap |
| L3·2 Because | மழை பெய்ததால், குடை எடுத்தேன் | Put -ஆல் on the reason. The result comes last. | பெய்ததால் | பெஞ்சதால | Story Choice |
| L3·3 How | வேகம் → வேகமாக · சத்தம் → சத்தமாக | Add -ஆக to say how you did it. | வேகமாக ஓடினான் | வேகமா ஓடினான் | Drag & Snap |
| L3·4 Comparing | அண்ணனை விட உயரம் · மயில் போல ஆடினாள் | விட means than. போல means like. | அதை விட | அத விட | Story Choice |
| L3·5 Make and be done | எழுது → எழுத வை · எழுதப்பட்டது | வை makes someone do it. -ப்படு: it gets done. | கடிதம் எழுதப்பட்டது | லெட்டர் எழுதினாங்க (speech avoids the passive) | Spot the Goof |
| L3·6 Quoting | “வருவேன்” என்று சொன்னான் | என்று is a closing quote mark you can hear. | வருவேன் என்று சொன்னான் | வருவேன்னு சொன்னான் | Drag & Snap |
| L3·7 Answering | வருவாயா? → வருவேன் / வர மாட்டேன் | Tamil often answers with the verb, not yes or no. | வர மாட்டேன் | வர மாட்டேன் | Rapid-Fire Swipe |
| L3·8 Joining words | பூ + கடை = பூக்கடை · பல் + பொடி = பற்பொடி · மரம் + பெட்டி = மரப்பெட்டி | At the join, a letter is added, swapped or dropped. | பற்பொடி | பல்பொடி | Drag & Snap |
