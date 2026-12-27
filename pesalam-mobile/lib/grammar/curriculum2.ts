// The Level 2 curriculum, as corrected after the Tamil audit (TAMIL-AUDIT.md). Lessons, games and quizzes are derived from it.
export const CURRICULUM2 = {
  "curriculum_id": "basic_tamil_grammar_level2_v1",
  "target_level": "beginner_level_2_class_1_to_5",
  "language_pair": "en-ta",
  "modules": [
    {
      "id": "l2_mod_1_sentence_types",
      "order": 1,
      "title_en": "4 Simple Types of Sentences",
      "title_ta": "வாக்கிய வகைகள்",
      "sentence_types": [
        {
          "type_en": "Statement",
          "type_ta": "செய்தி வாக்கியம்",
          "rule_en": "Simply states a fact or action.",
          "examples": [
            {
              "ta": "முருகன் பாடம் படித்தான்",
              "en": "Murugan studied the lesson"
            }
          ]
        },
        {
          "type_en": "Command",
          "type_ta": "கட்டளை வாக்கியம்",
          "rule_en": "Tells someone to do something.",
          "examples": [
            {
              "ta": "முருகா! வா",
              "en": "Muruga! Come"
            }
          ]
        },
        {
          "type_en": "Question",
          "type_ta": "வினா வாக்கியம்",
          "rule_en": "Asks a question.",
          "examples": [
            {
              "ta": "முருகன் வந்தானா?",
              "en": "Did Murugan come?"
            }
          ]
        },
        {
          "type_en": "Exclamation",
          "type_ta": "உணர்ச்சி வாக்கியம்",
          "rule_en": "Shows surprise or strong feeling.",
          "examples": [
            {
              "ta": "ஆ! முருகா!",
              "en": "Oh! Muruga!"
            },
            {
              "ta": "ஆகா! இன்று வேலன் எவ்வளவு திறமையுடன் போர் செய்து வெற்றி பெற்றான்!",
              "en": "Aha! How skillfully Velan fought and won today!"
            }
          ]
        }
      ],
      "polarity": {
        "positive": {
          "ta": "முருகன் படித்தான்",
          "en": "Murugan studied",
          "label_ta": "உடன்பாடு"
        },
        "negative": {
          "ta": "முருகன் படிக்கவில்லை",
          "en": "Murugan did not study",
          "label_ta": "எதிர்மறை"
        }
      },
      "quick_question_tip": {
        "rule_en": "-ஆ asks. -ஓ wonders. -ஏ stresses (“himself!”). எந்த before a noun asks “which?”",
        "examples": [
          "கோவிந்தனா?",
          "கிருஷ்ணனோ?",
          "இராமனே!",
          "எந்த மாடு?"
        ]
      }
    },
    {
      "id": "l2_mod_2_commands_wishes",
      "order": 2,
      "title_en": "Giving Commands & Polite Wishes",
      "title_ta": "ஏவல் & வியங்கோள்",
      "categories": [
        {
          "name_en": "Simple / Casual Command (Singular)",
          "name_ta": "ஏவல் ஒருமை",
          "rule_en": "Use the verb by itself. For people, “eat” is சாப்பிடு. தின்னு is for animals, or for teasing a friend.",
          "examples": [
            {
              "ta": "நட",
              "en": "walk"
            },
            {
              "ta": "வா",
              "en": "come"
            },
            {
              "ta": "போ",
              "en": "go"
            },
            {
              "ta": "சாப்பிடு",
              "en": "eat"
            },
            {
              "ta": "பார்",
              "en": "look"
            },
            {
              "ta": "வாழ்",
              "en": "live"
            },
            {
              "ta": "கேள்",
              "en": "listen / ask"
            },
            {
              "ta": "விடு",
              "en": "leave"
            }
          ]
        },
        {
          "name_en": "Respectful / Plural Command",
          "name_ta": "ஏவல் பன்மை",
          "rule_en": "Add -ங்கள் or -உங்கள் to the verb. At home it becomes -ங்க.",
          "examples": [
            {
              "ta": "வாருங்கள்",
              "en": "please come"
            },
            {
              "ta": "நடங்கள்",
              "en": "please walk"
            },
            {
              "ta": "உட்காருங்கள்",
              "en": "please sit"
            },
            {
              "ta": "சாப்பிடுங்கள்",
              "en": "please eat"
            }
          ]
        },
        {
          "name_en": "'Don't!' Command",
          "name_ta": "எதிர்மறை ஏவல்",
          "rule_en": "Add -ஆதே for one friend. To an elder, or to many, say -ஆதீர்கள்.",
          "examples": [
            {
              "ta": "சாப்பிடாதே",
              "en": "do not eat"
            },
            {
              "ta": "போகாதே",
              "en": "do not go"
            },
            {
              "ta": "ஓடாதே",
              "en": "do not run"
            },
            {
              "ta": "பேசாதே",
              "en": "do not talk"
            },
            {
              "ta": "போகாதீர்கள்",
              "en": "please do not go"
            }
          ]
        },
        {
          "name_en": "Polite Wishes",
          "name_ta": "வியங்கோள் வினைமுற்று",
          "rule_en": "Add -க or -இய. Stays the exact same for all genders and persons!",
          "examples": [
            {
              "ta": "வருக",
              "en": "welcome / may you come"
            },
            {
              "ta": "வாழிய",
              "en": "may you live well"
            }
          ]
        }
      ],
      "old_tamil": {
        "name_en": "Old Tamil: Aathichudi",
        "name_ta": "ஆத்திசூடி",
        "rule_en": "In Avvaiyar’s short lines, -ஏல் means “do not”. Enjoy them when you read. Do not say them at home.",
        "examples": [
          {
            "ta": "ஈவது விலக்கேல்",
            "en": "do not stop someone from giving"
          },
          {
            "ta": "எண் எழுத்து இகழேல்",
            "en": "do not look down on numbers and letters"
          },
          {
            "ta": "ஊக்கமது கைவிடேல்",
            "en": "do not give up your drive"
          }
        ]
      }
    },
    {
      "id": "l2_mod_3_vocative",
      "order": 3,
      "title_en": "Calling Someone by Name",
      "title_ta": "விளி (எட்டாம் வேற்றுமை)",
      "rule_en": "When calling out to someone, the ending of their name or title often changes slightly.",
      "transformations": [
        {
          "base": "அம்மா",
          "vocative": "அம்மா",
          "en": "Mother",
          "change_en": "Stays the same"
        },
        {
          "base": "முருகன்",
          "vocative": "முருகா",
          "en": "Murugan",
          "change_en": "Ending dropped & vowel lengthened"
        },
        {
          "base": "அண்ணன்",
          "vocative": "அண்ணா",
          "en": "Older brother",
          "change_en": "Ending dropped & vowel lengthened"
        },
        {
          "base": "மகன்",
          "vocative": "மகனே",
          "en": "Son",
          "change_en": "Added -ஏ at the end"
        },
        {
          "base": "அரசன்",
          "vocative": "அரசே",
          "en": "King",
          "change_en": "-அன் changed to -ஏ"
        },
        {
          "base": "தம்பி",
          "vocative": "தம்பி",
          "en": "Younger brother",
          "change_en": "Stays the same"
        }
      ]
    },
    {
      "id": "l2_mod_4_case_endings",
      "order": 4,
      "title_en": "Everyday Word Endings",
      "title_ta": "அடிப்படை வேற்றுமை உருபுகள்",
      "rule_en": "Tamil attaches little words like 'in, with, from, to' to the END of nouns.",
      "endings": [
        {
          "case_number": 2,
          "markers": [
            "-ஐ"
          ],
          "meaning_en": "Marks the object receiving the action",
          "examples": [
            {
              "ta": "மரத்தை வெட்டினான்",
              "en": "cut the tree"
            },
            {
              "ta": "கோட்டையைக் கட்டினான்",
              "en": "built the fort"
            },
            {
              "ta": "பணத்தைப் பெற்றான்",
              "en": "got the money"
            }
          ]
        },
        {
          "case_number": 3,
          "markers": [
            "-ஆல்",
            "-ஓடு",
            "-உடன்",
            "கொண்டு"
          ],
          "meaning_en": "By / With (tool or companion)",
          "examples": [
            {
              "ta": "பொன்னால் செய்த மோதிரம்",
              "en": "ring made of gold"
            },
            {
              "ta": "வாள் கொண்டு வெட்டினான்",
              "en": "cut with a sword"
            },
            {
              "ta": "அவனுடன் போனான்",
              "en": "went with him"
            }
          ]
        },
        {
          "case_number": 4,
          "markers": [
            "-கு"
          ],
          "meaning_en": "To / For",
          "examples": [
            {
              "ta": "ஏழைகளுக்குச் சோறு போட்டான்",
              "en": "gave food to the poor"
            },
            {
              "ta": "கூலிக்கு வேலை செய்தான்",
              "en": "worked for wages"
            }
          ]
        },
        {
          "case_number": 5,
          "markers": [
            "-இருந்து"
          ],
          "meaning_en": "From (moving away from a place)",
          "examples": [
            {
              "ta": "வண்டியிலிருந்து இறங்கினான்",
              "en": "got down from the cart"
            },
            {
              "ta": "ஊரிலிருந்து வந்தான்",
              "en": "came from the town"
            }
          ]
        },
        {
          "case_number": 6,
          "markers": [
            "-உடைய",
            "-அது"
          ],
          "meaning_en": "Whose (belonging to someone)",
          "examples": [
            {
              "ta": "அம்மாவுடைய பை",
              "en": "Mom’s bag"
            },
            {
              "ta": "அவனுடைய புத்தகம்",
              "en": "his book"
            },
            {
              "ta": "எனது வீடு",
              "en": "my house"
            }
          ]
        },
        {
          "case_number": 7,
          "markers": [
            "-இல்",
            "-இடம்",
            "-மேல்"
          ],
          "meaning_en": "In / At / To / On (place)",
          "examples": [
            {
              "ta": "ஊரில் இருந்தான்",
              "en": "was in the town"
            },
            {
              "ta": "அவனிடம் போனான்",
              "en": "went to him"
            },
            {
              "ta": "மரத்தில் பறவை",
              "en": "bird in the tree"
            },
            {
              "ta": "கையில் மோதிரம்",
              "en": "ring on the hand"
            },
            {
              "ta": "மேசை மேல் புத்தகம்",
              "en": "book on the table"
            }
          ]
        }
      ],
      "stem_changes": {
        "name_en": "The noun changes first",
        "name_ta": "சாரியை",
        "rule_en": "-ம் becomes -த்து, -டு becomes -ட்டு, and -று becomes -ற்று. Then the ending joins.",
        "examples": [
          {
            "ta": "மரத்தில்",
            "en": "மரம் + இல்: in the tree"
          },
          {
            "ta": "வீட்டில்",
            "en": "வீடு + இல்: in the house"
          },
          {
            "ta": "ஆற்றில்",
            "en": "ஆறு + இல்: in the river"
          }
        ]
      }
    },
    {
      "id": "l2_mod_5_modifiers_participles",
      "order": 5,
      "title_en": "Describing Words & Mini-Actions",
      "title_ta": "அடைமொழி & எச்சங்கள்",
      "sections": [
        {
          "name_en": "Describing Words Position",
          "name_ta": "அடைமொழி",
          "rule_en": "Describing words always sit right in front of the word they describe.",
          "examples": [
            {
              "ta": "வலிமையுள்ள வேலன் வலிமையற்ற அரக்கனை எளிதில் அழித்தான்",
              "en": "Strong Velan easily destroyed the weak demon"
            }
          ]
        },
        {
          "name_en": "Compound Describing Words",
          "name_ta": "பண்புத்தொகை",
          "examples": [
            {
              "category": "Color",
              "ta": "கருங்குதிரை",
              "en": "black horse"
            },
            {
              "category": "Color",
              "ta": "செந்தாமரை",
              "en": "red lotus"
            },
            {
              "category": "Shape",
              "ta": "வட்டக்கல்",
              "en": "round stone"
            },
            {
              "category": "Shape",
              "ta": "சதுரப்பலகை",
              "en": "square plank"
            },
            {
              "ta": "புளிக்குழம்பு",
              "en": "tamarind curry",
              "category": "Taste"
            },
            {
              "ta": "புளிச்சோறு",
              "en": "tamarind rice",
              "category": "Taste"
            },
            {
              "category": "Specific + General",
              "ta": "மாமரம்",
              "en": "mango tree"
            },
            {
              "category": "Specific + General",
              "ta": "சாரைப்பாம்பு",
              "en": "rat snake"
            }
          ]
        },
        {
          "name_en": "Action + Noun (Relative Participle)",
          "name_ta": "பெயரெச்சம்",
          "rule_en": "An incomplete action word sits before a noun.",
          "examples": [
            {
              "ta": "சாப்பிட்ட மனிதன்",
              "en": "the man who ate"
            },
            {
              "ta": "படித்த பையன்",
              "en": "the boy who studied"
            },
            {
              "ta": "பாடிய பெண்",
              "en": "the woman who sang"
            }
          ]
        },
        {
          "name_en": "Action + Action (Verbal Participle)",
          "name_ta": "வினையெச்சம்",
          "rule_en": "An incomplete action word sits before another action.",
          "examples": [
            {
              "ta": "சாப்பிட்டுப் போனான்",
              "en": "having eaten, he went"
            },
            {
              "ta": "பாடம் படித்து விளையாடினான்",
              "en": "having studied the lesson, he played"
            }
          ]
        }
      ]
    },
    {
      "id": "l2_mod_6_helpers_nouns_sounds",
      "order": 6,
      "title_en": "Helper Verbs, Action Nouns & Sound Words",
      "title_ta": "துணைவினை, தொழிற்பெயர் & இரட்டைக்கிளவி",
      "helpers": [
        {
          "marker": "-விடு",
          "meaning_en": "Action is completely finished / done with certainty",
          "examples": [
            {
              "ta": "வந்துவிட்டான்",
              "en": "he has arrived"
            },
            {
              "ta": "முடித்துவிட்டாள்",
              "en": "she has finished"
            }
          ]
        },
        {
          "marker": "-கொள்",
          "meaning_en": "Action done to or for oneself",
          "examples": [
            {
              "ta": "அடித்துக்கொண்டான்",
              "en": "hit himself"
            },
            {
              "ta": "குத்திக்கொண்டான்",
              "en": "poked himself"
            }
          ]
        }
      ],
      "verbal_nouns": {
        "name_ta": "தொழிற்பெயர்",
        "rule_en": "-தல் works with most verbs. Learn the others as whole words.",
        "examples": [
          {
            "ta": "ஆகுதல்",
            "en": "becoming / happening",
            "suffix": "தல்"
          },
          {
            "ta": "படித்தல்",
            "en": "reading / studying",
            "suffix": "தல்"
          },
          {
            "ta": "ஆடல்",
            "en": "dancing",
            "suffix": "அல்"
          },
          {
            "ta": "படிப்பு",
            "en": "studying / education",
            "suffix": "பு"
          },
          {
            "ta": "பார்வை",
            "en": "sight / looking",
            "suffix": "வை"
          },
          {
            "ta": "செலவு",
            "en": "spending",
            "suffix": "வு"
          },
          {
            "ta": "கல்வி",
            "en": "learning",
            "suffix": "வி"
          }
        ]
      },
      "sound_words": {
        "name_ta": "இரட்டைக்கிளவி",
        "rule_en": "Paired sound words that only make sense together; splitting them leaves no meaning.",
        "examples": [
          {
            "ta": "கலகலவென்று சிரித்தாள்",
            "en": "she laughed merrily"
          },
          {
            "ta": "சடசடவென்று மழை பெய்தது",
            "en": "the rain came pattering down"
          },
          {
            "ta": "ஓடை சலசலவென்று ஓடியது",
            "en": "the stream ran babbling along"
          }
        ]
      }
    },
    {
      "id": "l2_mod_7_number_neutral_nouns",
      "order": 7,
      "title_en": "One or Many? Number-Neutral Non-Human Nouns",
      "title_ta": "பால்பகா அஃறிணைப் பெயர்",
      "rule_en": "In formal Tamil, a thing word can stay the same for one or many. The verb at the end tells you which.",
      "common_nouns": [
        "வீடு",
        "மரம்",
        "காடு",
        "மாடு",
        "மலை"
      ],
      "contrast_examples": [
        {
          "ta": "வீடு இடிந்தது",
          "en": "One house collapsed",
          "number": "singular"
        },
        {
          "ta": "வீடு இடிந்தன",
          "en": "Multiple houses collapsed",
          "number": "plural"
        }
      ],
      "everyday": {
        "name_en": "What you will meet most",
        "rule_en": "Today most people add -கள் for many. With a number, speech often leaves it out.",
        "examples": [
          {
            "ta": "வீடுகள் இடிந்தன",
            "en": "the houses collapsed"
          },
          {
            "ta": "இரண்டு வீடு",
            "en": "two houses (in speech)"
          }
        ]
      }
    },
    {
      "id": "l2_mod_8_easy_word_joining",
      "order": 8,
      "title_en": "Easy Everyday Word Joining",
      "title_ta": "எளிய புணர்ச்சி",
      "patterns": [
        {
          "pattern_en": "No Change (Natural Join)",
          "pattern_ta": "இயல்பு புணர்ச்சி",
          "examples": [
            {
              "parts": "மண் + வீடு",
              "result": "மண்வீடு",
              "en": "mud house"
            },
            {
              "parts": "பொன் + மணி",
              "result": "பொன்மணி",
              "en": "gold gem"
            }
          ]
        },
        {
          "pattern_en": "Consonant + Vowel Merge",
          "pattern_ta": "மெய்யீற்றின் பின் உயிர்",
          "rule_en": "The vowel hops onto the ending consonant. If the first word is a short single-syllable word, the consonant doubles first.",
          "examples": [
            {
              "parts": "வேல் + அழகு",
              "result": "வேலழகு",
              "type": "standard"
            },
            {
              "parts": "பால் + இனிது",
              "result": "பாலினிது",
              "type": "standard"
            },
            {
              "parts": "கல் + எறிந்தான்",
              "result": "கல்லெறிந்தான்",
              "type": "short_word_doubling"
            },
            {
              "parts": "மண் + அழகு",
              "result": "மண்ணழகு",
              "type": "short_word_doubling"
            }
          ]
        },
        {
          "pattern_en": "Dropping 'உ' Before a Vowel",
          "pattern_ta": "உகர நீக்கம்",
          "examples": [
            {
              "parts": "நாடு + ஆண்டான்",
              "result": "நாடாண்டான்"
            },
            {
              "parts": "அறிவு + இல்லை",
              "result": "அறிவில்லை"
            },
            {
              "parts": "கதவு + உடைத்தான்",
              "result": "கதவுடைத்தான்"
            }
          ]
        },
        {
          "pattern_en": "Everyday Hard Letter Doubling",
          "pattern_ta": "வல்லினம் மிகுதல்",
          "examples": [
            {
              "parts": "வாழை + பழம்",
              "result": "வாழைப்பழம்",
              "en": "banana"
            },
            {
              "parts": "பலா + காய்",
              "result": "பலாக்காய்",
              "en": "unripe jackfruit"
            },
            {
              "parts": "புளி + சோறு",
              "result": "புளிச்சோறு",
              "en": "tamarind rice"
            },
            {
              "parts": "அங்கு + கண்டான்",
              "result": "அங்குக் கண்டான்",
              "en": "saw there"
            },
            {
              "parts": "அங்கு + சென்றான்",
              "result": "அங்குச் சென்றான்",
              "en": "went there"
            },
            {
              "parts": "அந்த + பையன்",
              "result": "அந்தப் பையன்",
              "en": "that boy"
            }
          ],
          "rule_en": "A starting க, ச, த or ப doubles after அந்த, இந்த, எந்த, அங்கு, இங்கு, -ஐ and -கு, and inside many joined nouns. Not everywhere: வந்த பையன் stays as it is."
        }
      ]
    }
  ]
};
