# Pesalam: product strategy and audit

28 December 2026. Labels: **Fact** = seen in the code, the live site or a linked source. **Assumption** = believed, not tested.
No learner has been interviewed and there is no usage data. Nothing here is validated demand.

## 1. The business
| Question | Answer | Status |
|---|---|---|
| What is it? | Spoken Tamil practice through acted conversations, with feedback on the learner's own voice | Fact |
| Who is it for first? | Adults and older children who follow family Tamil but answer in English | Assumption |
| Who else? | People moving to Tamil Nadu from other Indian states (Hindi, Telugu, Kannada, Malayalam) | Assumption |
| Their problem | Shame and lack of practice in speaking, more than lack of vocabulary | Assumption |
| Why Pesalam? | Everyday spoken Tamil, said aloud and checked, explained in the learner's own language | Fact as a feature; its value is an assumption |
| Revenue | None. Play money only, nothing for sale | Fact |

**Competitors** (one search each on 28 Dec; many sources are the vendors themselves)
- Duolingo: we found only [English for Tamil speakers](https://deccanchronicle.com/education/duolingo-unveils-learn-english-from-tamil-course-to-empower-tamil-nadu-learners-1853947), no course teaching Tamil. This could change.
- [Ling](https://ling-app.com/blog/best-apps-to-learn-tamil/): teaches Tamil, says it uses speech recognition, lists a yearly plan at $89.99.
- [Learn Tamil AI](https://apps.apple.com/us/app/id6761477142): spoken Tamil audio lessons, $7.99 a month or $69.99 a year.
- Free substitutes: relatives, YouTube, films, weekend Tamil schools, tutors ([Preply's list](https://preply.com/en/blog/best-apps-learn-tamil/)).

So "speaks Tamil" and "speech recognition" are **not** unique. The gap we can defend is the mix: acted family conversations +
feedback on your own voice + starting from four other Indian languages. Never claim to be the first or only one.

**Weak points to face**
1. **Two audiences.** Heritage learners and movers want different first lessons. Lead with family until evidence says otherwise.
2. **The promise and the first lesson differ.** The front page shows a talk with Paatti; the first lesson is the word அம்மா.
3. **The name.** Other products use "Pesalam" (IDEA.md). Check trademarks before spending on the brand.
4. **Trust.** No native speaker has reviewed the four translated versions.
5. **Cost.** Every spoken try uses paid speech services. Measure cost per active learner before choosing a price.

## 2. Users and journey
Working profiles, to be tested in interviews:
- **The one who understands but answers in English.** Job: "When my grandmother calls, help me reply in Tamil without feeling silly."
- **The one who moved.** Job: "When I deal with a shop or neighbour, help me say it so they understand."

| Step | Where people may leave | State |
|---|---|---|
| Arrive | Blank page; unclear what it is; phone number asked | **Fixed** |
| Choose language and figure | A choice before any value | Kept; test removing it |
| Story, 4 screens | Delay before speaking | Has Skip; test moving it later |
| First lesson | Microphone permission | Watch the refusal rate |
| Come back | No reminder | Not built |

Site map: Front → figure → story → Journey (lessons, letters, grammar, games) · Talk · Bank · Family · Me.

## 3. Design rules
Tokens are in `lib/theme.ts`. Maroon = main action, indigo = secondary and sound, gold = progress. One main action a screen.
Show the product's own scenes, never stock art. No statistics, testimonials or logos until they are real. Touch targets at least 44 px.

## 4. Goals, measures and experiments
**Main goal:** a visitor says one Tamil line aloud and sees the result. **Second:** they return on another day.
**No analytics are installed**, so none of these are measured yet. Suggested events, with no voice, text or phone number in them:
`front_view`, `sample_played`, `start_pressed`, `figure_chosen`, `first_spoken_try` (heard / not heard / mic refused), `lesson_done`, `returned_day_2`.

| Test | Hypothesis | Decide by |
|---|---|---|
| Watch 5 heritage learners use it | They can say what it is within 10 seconds and speak without help | 4 of 5 succeed |
| Paatti scene first vs அம்மா first | Keeping the front page's promise gets more people speaking | `first_spoken_try` / `start_pressed` |
| Figure choice after lesson 1 | Fewer choices up front means more people reach a lesson | Same |
| Price question in interviews | Someone has already paid for Tamil teaching | What they paid, not what they say they would pay |

Starting without sign-up follows [Duolingo's reported experience](https://review.firstround.com/the-tenets-of-a-b-testing-from-duolingos-master-growth-hacker). That suggests it is worth doing; it does not prove it works here.

## 5. Audit of the first visit
| Question for a newcomer | Before | Now |
|---|---|---|
| What is it? | "A lost poem. Five ancient lands." | "Talk with your family in Tamil", with a scene you can hear |
| Who for? | Not said | Families; five languages at the top |
| Why this? | Not said | It hears you and helps you fix it; no Tamil letters needed |
| Why trust it? | Phone number asked, though progress stays on the device | No form; says where recordings go |
| What next? | Login button, guest link below it | One button: Start speaking Tamil |

**Speed** (headless Chromium, 4× slower CPU, 1.6 Mbps, 150 ms; old = live site, new = local copy, so compare roughly):
first text 5.7–6.2 s → 0.2 s. Ready to use is still about 5.6 s, because the app is one file of about 1 MB compressed.

**Still open, in order**
1. Native-speaker review of the four languages.
2. Split the app file, so the languages and games load only when needed.
3. Analytics as above, after a short privacy page.
4. Screen-reader labels are English in every language. No full WCAG 2.2 AA test has been done.
5. The profile form is English only.
