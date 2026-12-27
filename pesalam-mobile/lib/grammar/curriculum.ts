// The Level 1 curriculum, as corrected after the Tamil audit (TAMIL-AUDIT.md). Lessons, games and quizzes are derived from it.
export const CURRICULUM = {
  "curriculum_id": "basic_tamil_grammar_v1",
  "target_level": "beginner",
  "language_pair": "en-ta",
  "modules": [
    {
      "id": "mod_1_letters",
      "order": 1,
      "title_en": "The Building Blocks: Letters",
      "title_ta": "எழுத்துகள்",
      "sections": [
        {
          "subtitle_en": "Vowels (12)",
          "subtitle_ta": "உயிரெழுத்துகள்",
          "groups": [
            {
              "name_en": "Short Vowels (5)",
              "name_ta": "குறில்",
              "letters": [
                "அ",
                "இ",
                "உ",
                "எ",
                "ஒ"
              ]
            },
            {
              "name_en": "Long Vowels (7)",
              "name_ta": "நெடில்",
              "letters": [
                "ஆ",
                "ஈ",
                "ஊ",
                "ஏ",
                "ஐ",
                "ஓ",
                "ஔ"
              ]
            }
          ]
        },
        {
          "subtitle_en": "Consonants (18)",
          "subtitle_ta": "மெய்யெழுத்துகள்",
          "rule_en": "Consonants have a dot above them and take half a beat (அரை மாத்திரை) to pronounce.",
          "groups": [
            {
              "name_en": "Hard (6)",
              "name_ta": "வல்லினம்",
              "letters": [
                "க்",
                "ச்",
                "ட்",
                "த்",
                "ப்",
                "ற்"
              ]
            },
            {
              "name_en": "Soft / Nasal (6)",
              "name_ta": "மெல்லினம்",
              "letters": [
                "ங்",
                "ஞ்",
                "ண்",
                "ந்",
                "ம்",
                "ன்"
              ]
            },
            {
              "name_en": "Medial (6)",
              "name_ta": "இடையினம்",
              "letters": [
                "ய்",
                "ர்",
                "ல்",
                "வ்",
                "ழ்",
                "ள்"
              ]
            }
          ]
        },
        {
          "subtitle_en": "Compound Letters (216)",
          "subtitle_ta": "உயிர்மெய் எழுத்துகள்",
          "rule_en": "18 consonants combine with 12 vowels to form 216 compound letters."
        },
        {
          "subtitle_en": "One special letter (1)",
          "subtitle_ta": "ஆய்த எழுத்து",
          "rule_en": "12 vowels + 18 consonants + 216 compound letters + ஃ = 247 letters.",
          "groups": [
            {
              "name_en": "The special letter",
              "name_ta": "ஆய்தம்",
              "letters": [
                "ஃ"
              ]
            },
            {
              "name_en": "Guest letters, for borrowed words",
              "name_ta": "",
              "letters": [
                "ஜ",
                "ஷ",
                "ஸ",
                "ஹ"
              ]
            }
          ]
        }
      ],
      "pronunciation_tips": [
        {
          "letters": [
            "அ",
            "ஆ"
          ],
          "tip_en": "Open your mouth. Do not round or spread your lips."
        },
        {
          "letters": [
            "இ",
            "ஈ",
            "எ",
            "ஏ",
            "ஐ"
          ],
          "tip_en": "Spread your lips a little, as if you smile."
        },
        {
          "letters": [
            "உ",
            "ஊ",
            "ஒ",
            "ஓ",
            "ஔ"
          ],
          "tip_en": "Round your lips."
        },
        {
          "letters": [
            "ப்",
            "ம்"
          ],
          "tip_en": "Bring your upper and lower lips together."
        },
        {
          "letters": [
            "வ்"
          ],
          "tip_en": "Bring your lower lip near your upper teeth, softly."
        },
        {
          "letters": [
            "ல்"
          ],
          "tip_en": "Say l with the tongue tip on the ridge behind your top teeth."
        },
        {
          "letters": [
            "ள்"
          ],
          "tip_en": "Say l with the tongue tip curled back, touching the roof of your mouth."
        },
        {
          "letters": [
            "ழ்"
          ],
          "tip_en": "Curl the tongue tip back, but touch nothing."
        },
        {
          "letters": [
            "ந்"
          ],
          "tip_en": "Say n with the tongue tip against your upper teeth."
        },
        {
          "letters": [
            "ன்"
          ],
          "tip_en": "Say n with the tongue tip on the ridge behind your top teeth."
        },
        {
          "letters": [
            "ண்"
          ],
          "tip_en": "Say n with the tongue tip curled back, touching the roof of your mouth."
        },
        {
          "letters": [
            "ற்"
          ],
          "tip_en": "When this letter is doubled, it sounds close to “tr”."
        }
      ]
    },
    {
      "id": "mod_2_demonstratives",
      "order": 2,
      "title_en": "Pointing Words (Demonstratives)",
      "title_ta": "சுட்டெழுத்துகள்",
      "rule_en": "அ points far (that). இ points near (this). உ (in between) is old Tamil.",
      "types": [
        {
          "name_en": "Internal Demonstratives",
          "name_ta": "அகச்சுட்டு",
          "rule_en": "The pointing letter is built inside the word.",
          "examples": [
            {
              "ta": "அவன்",
              "en": "he (that boy)"
            },
            {
              "ta": "அவள்",
              "en": "she"
            },
            {
              "ta": "அவர்",
              "en": "they / he / she (respectful)"
            },
            {
              "ta": "அது",
              "en": "it / that"
            },
            {
              "ta": "அவை",
              "en": "those"
            },
            {
              "ta": "இவன்",
              "en": "this boy"
            },
            {
              "ta": "இவள்",
              "en": "this girl"
            },
            {
              "ta": "இவர்",
              "en": "this person (respectful)"
            },
            {
              "ta": "இது",
              "en": "this"
            },
            {
              "ta": "இவை",
              "en": "these"
            }
          ]
        },
        {
          "name_en": "External Demonstratives",
          "name_ta": "புறச்சுட்டு",
          "rule_en": "The pointing letter joins the front of a noun, and the next consonant doubles. You will see this in books.",
          "examples": [
            {
              "ta": "அப்புத்தகம்",
              "en": "that book"
            },
            {
              "ta": "இவ்வீடு",
              "en": "this house"
            },
            {
              "ta": "உப்பொருள்",
              "en": "that object in between (old Tamil)"
            }
          ]
        },
        {
          "name_en": "Everyday Pointing Words",
          "name_ta": "சுட்டுத்திரிபு",
          "rule_en": "Every day, say அந்த (that) or இந்த (this) before the noun.",
          "examples": [
            {
              "ta": "அந்தப் புத்தகம்",
              "en": "that book"
            },
            {
              "ta": "அந்த மரம்",
              "en": "that tree"
            },
            {
              "ta": "இந்த வீடு",
              "en": "this house"
            },
            {
              "ta": "இந்தப் பெண்",
              "en": "this woman"
            }
          ]
        }
      ]
    },
    {
      "id": "mod_3_class_gender_number",
      "order": 3,
      "title_en": "Noun Classes, Gender & Number",
      "title_ta": "திணை, பால், எண்",
      "classes": [
        {
          "class_ta": "உயர்திணை",
          "class_en": "Human / Rational",
          "genders": [
            {
              "gender_ta": "ஆண்பால்",
              "gender_en": "Masculine",
              "number": "singular",
              "endings": [
                "அன்"
              ],
              "examples": [
                "சிறுவன்",
                "தோழன்",
                "வீரன்"
              ]
            },
            {
              "gender_ta": "பெண்பால்",
              "gender_en": "Feminine",
              "number": "singular",
              "endings": [
                "இ",
                "அள்"
              ],
              "examples": [
                "சிறுமி",
                "தோழி",
                "அரசி",
                "தலைவி",
                "மகள்"
              ]
            },
            {
              "gender_ta": "பலர்பால்",
              "gender_en": "Human Plural",
              "number": "plural",
              "endings": [
                "அர்",
                "கள்"
              ],
              "examples": [
                "சிறுவர்",
                "சிறுமிகள்",
                "மக்கள்",
                "பெண்கள்",
                "ஆசிரியர்கள்"
              ]
            }
          ]
        },
        {
          "class_ta": "அஃறிணை",
          "class_en": "Non-Human / Irrational",
          "genders": [
            {
              "gender_ta": "ஒன்றன்பால்",
              "gender_en": "Non-Human Singular",
              "number": "singular",
              "endings": [
                "து"
              ],
              "examples": [
                "அது",
                "சிறியது"
              ]
            },
            {
              "gender_ta": "பலவின்பால்",
              "gender_en": "Non-Human Plural",
              "number": "plural",
              "endings": [
                "வை",
                "கள்"
              ],
              "examples": [
                "அவை",
                "குதிரைகள்"
              ]
            }
          ]
        }
      ],
      "tip_en": "The ending is a clue, not a law. தோழி is a girl, but தம்பி (younger brother) ends in -இ too."
    },
    {
      "id": "mod_4_persons",
      "order": 4,
      "title_en": "Pronouns & Three Persons",
      "title_ta": "மூவிடம்",
      "persons": [
        {
          "person_ta": "தன்மை",
          "person_en": "1st Person (Speaker)",
          "singular": [
            "நான்"
          ],
          "plural": [
            "நாம்",
            "நாங்கள்"
          ],
          "verb_examples": [
            "வந்தேன்",
            "வந்தோம்"
          ],
          "old": [
            "யான்",
            "யாம்"
          ]
        },
        {
          "person_ta": "முன்னிலை",
          "person_en": "2nd Person (Listener)",
          "singular": [
            "நீ"
          ],
          "plural": [
            "நீங்கள்"
          ],
          "verb_examples": [
            "நடந்தாய்",
            "வந்தீர்கள்",
            "சென்றீர்கள்"
          ],
          "old": [
            "நீர்",
            "நீவிர்"
          ]
        },
        {
          "person_ta": "படர்க்கை",
          "person_en": "3rd Person (Spoken About)",
          "singular": [
            "அவன்",
            "அவள்",
            "அது"
          ],
          "plural": [
            "அவர்",
            "அவர்கள்",
            "அவை"
          ],
          "verb_examples": [
            "வந்தான்",
            "சென்றாள்",
            "படித்தனர்",
            "பறந்தது",
            "பறந்தன"
          ],
          "old": []
        }
      ],
      "tips": [
        "1st person (நான்) and 2nd person (நீ) show singular/plural only, NOT male/female gender (e.g., நான் புத்தகம் கொடுத்தேன்).",
        "For people, say எல்லோரும் (நாம் எல்லோரும், நீங்கள் எல்லோரும், அவர்கள் எல்லோரும்). For things, say எல்லாம் (அவை எல்லாம்)."
      ]
    },
    {
      "id": "mod_5_tenses",
      "order": 5,
      "title_en": "Tenses: Past, Present & Future",
      "title_ta": "காலம்",
      "tenses": [
        {
          "tense_ta": "இறந்தகாலம்",
          "tense_en": "Past Tense",
          "markers": [
            "த்",
            "ட்",
            "ற்",
            "இன்"
          ],
          "examples": [
            {
              "ta": "வந்தான்",
              "en": "he came"
            },
            {
              "ta": "பேசினார்கள்",
              "en": "they spoke"
            }
          ]
        },
        {
          "tense_ta": "நிகழ்காலம்",
          "tense_en": "Present Tense",
          "markers": [
            "கிறு",
            "கின்று"
          ],
          "examples": [
            {
              "ta": "பாடுகிறேன்",
              "en": "I sing / I am singing"
            },
            {
              "ta": "பாடுகின்றேன்",
              "en": "I am singing"
            },
            {
              "ta": "மேய்கின்றன",
              "en": "they (animals) are grazing"
            }
          ]
        },
        {
          "tense_ta": "எதிர்காலம்",
          "tense_en": "Future Tense",
          "markers": [
            "ப்",
            "வ்",
            "உம்"
          ],
          "examples": [
            {
              "ta": "விளையாடுவான்",
              "en": "he will play"
            },
            {
              "ta": "கொடுப்பாய்",
              "en": "you will give"
            },
            {
              "ta": "செய்வீர்கள்",
              "en": "you (pl.) will do"
            },
            {
              "ta": "அது வரும்",
              "en": "it will come"
            },
            {
              "ta": "பறவை பறக்கும்",
              "en": "the bird will fly"
            }
          ]
        }
      ],
      "invariant_words": [
        {
          "ta": "வேறு",
          "en": "different",
          "rule": "Same for all 5 genders and 3 persons"
        },
        {
          "ta": "இல்லை",
          "en": "no / not",
          "rule": "Same for all 5 genders and 3 persons"
        },
        {
          "ta": "உண்டு",
          "en": "exists / yes",
          "rule": "Same for all 5 genders and 3 persons"
        },
        {
          "ta": "யார்",
          "en": "who?",
          "rule": "Used for people only (அவன் யார்?, அவள் யார்?, அவர் யார்?)"
        }
      ]
    },
    {
      "id": "mod_6_agreement",
      "order": 6,
      "title_en": "Subject–Verb Agreement",
      "title_ta": "திணை, பால், எண், இடம் இயைபு",
      "rule_en": "Tamil verb endings change to match the Subject's Class, Gender, Number, and Person.",
      "agreement_matrix": [
        {
          "subject": "நான்",
          "ending": "-ஏன்",
          "sentence_ta": "நான் வந்தேன்",
          "sentence_en": "I came",
          "category": "1st Person Singular"
        },
        {
          "subject": "நாம்",
          "ending": "-ஓம்",
          "sentence_ta": "நாம் வந்தோம்",
          "sentence_en": "We came",
          "category": "1st Person Plural"
        },
        {
          "subject": "நீ",
          "ending": "-ஆய்",
          "sentence_ta": "நீ வந்தாய்",
          "sentence_en": "You came",
          "category": "2nd Person Singular"
        },
        {
          "subject": "நீங்கள்",
          "ending": "-ஈர்கள்",
          "sentence_ta": "நீங்கள் வந்தீர்கள்",
          "sentence_en": "You (pl.) came",
          "category": "2nd Person Plural"
        },
        {
          "subject": "அவன்",
          "ending": "-ஆன்",
          "sentence_ta": "அவன் வந்தான்",
          "sentence_en": "He came",
          "category": "3rd Person Human Masculine Sg."
        },
        {
          "subject": "அவள்",
          "ending": "-ஆள்",
          "sentence_ta": "அவள் வந்தாள்",
          "sentence_en": "She came",
          "category": "3rd Person Human Feminine Sg."
        },
        {
          "subject": "அவர்கள்",
          "ending": "-ஆர்கள்",
          "sentence_ta": "அவர்கள் வந்தார்கள்",
          "sentence_en": "They came",
          "category": "3rd Person Human Plural"
        },
        {
          "subject": "அது",
          "ending": "-து",
          "sentence_ta": "அது வந்தது",
          "sentence_en": "It came",
          "category": "3rd Person Non-Human Sg."
        },
        {
          "subject": "அவை",
          "ending": "-அன",
          "sentence_ta": "அவை வந்தன",
          "sentence_en": "They (non-human) came",
          "category": "3rd Person Non-Human Pl."
        }
      ]
    },
    {
      "id": "mod_7_sentence_structure",
      "order": 7,
      "title_en": "Basic Sentence Structure",
      "title_ta": "வாக்கிய அமைப்பு",
      "rules": [
        {
          "name": "SOV Word Order",
          "explanation_en": "The usual order: Subject (எழுவாய்) first, Object (செயப்படுபொருள்) in the middle, and Predicate (பயனிலை) at the end.",
          "examples": [
            {
              "ta": "வேலன் மரத்தை வெட்டினான்",
              "en": "Velan cut the tree",
              "breakdown": "வேலன் (S) + மரத்தை (O) + வெட்டினான் (V)"
            },
            {
              "ta": "கந்தன் வந்தான்",
              "en": "Kandhan came",
              "breakdown": "கந்தன் (S) + வந்தான் (Verb Predicate)"
            }
          ]
        },
        {
          "name": "Noun & Question Predicates",
          "explanation_en": "A sentence can end with a noun (no 'is' needed) or with a question word.",
          "examples": [
            {
              "ta": "இவன் முருகன்",
              "en": "This is Murugan (Noun Predicate)"
            },
            {
              "ta": "அவர் யார்?",
              "en": "Who is that? (Question Predicate)"
            }
          ]
        },
        {
          "name": "Implied Subject in Commands",
          "explanation_en": "In commands, the subject can be omitted.",
          "examples": [
            {
              "ta": "போ",
              "en": "Go (Full form: நீ போ)"
            }
          ]
        },
        {
          "name": "Invariant Adjectives",
          "explanation_en": "Adjectives do not change for gender or number.",
          "examples": [
            {
              "ta": "நல்ல பையன்",
              "en": "good boy"
            },
            {
              "ta": "நல்ல பெண்",
              "en": "good girl"
            }
          ]
        },
        {
          "name": "Auxiliary Verbs Follow Main Verbs",
          "explanation_en": "Helping verbs (துணைவினை) come AFTER the main verb.",
          "examples": [
            {
              "ta": "சாப்பிட்டு விட்டான்",
              "en": "He has finished eating (சாப்பிட்டு = main verb, விட்டான் = helper)"
            }
          ]
        }
      ]
    },
    {
      "id": "mod_8_word_joining",
      "order": 8,
      "title_en": "Basic Word Joining (Vowel + Vowel)",
      "title_ta": "எளிய புணர்ச்சி (உடம்படுமெய்)",
      "rules": [
        {
          "condition": "First word ends in இ, ஈ, or ஐ + second word starts with a vowel",
          "connector": "ய்",
          "examples": [
            {
              "parts": "மணி + ஓசை",
              "result": "மணியோசை"
            },
            {
              "parts": "கடை + இல்",
              "result": "கடையில்"
            },
            {
              "parts": "மலை + இல்",
              "result": "மலையில்"
            },
            {
              "parts": "தீ + இல்",
              "result": "தீயில்"
            }
          ]
        },
        {
          "condition": "First word ends in அ, ஆ, ஊ, or ஓ, or is a short word like தெரு + second word starts with a vowel",
          "connector": "வ்",
          "examples": [
            {
              "parts": "அம்மா + ஐ",
              "result": "அம்மாவை"
            },
            {
              "parts": "பூ + இல்",
              "result": "பூவில்"
            },
            {
              "parts": "தெரு + இல்",
              "result": "தெருவில்"
            }
          ]
        }
      ],
      "tip_en": "Longer words ending in உ, like வீடு, drop it instead: வீடு + இல்லை = வீடில்லை."
    }
  ],
  "bonus_flashcards": {
    "title_en": "One-Letter Tamil Words",
    "title_ta": "ஓரெழுத்து ஒருமொழி",
    "cards": [
      {
        "ta": "தா",
        "en": "give",
        "ta_meaning": "கொடு"
      },
      {
        "ta": "தீ",
        "en": "fire",
        "ta_meaning": "நெருப்பு"
      },
      {
        "ta": "பூ",
        "en": "flower",
        "ta_meaning": "மலர்"
      },
      {
        "ta": "வா",
        "en": "come",
        "ta_meaning": "வருக"
      },
      {
        "ta": "போ",
        "en": "go",
        "ta_meaning": "செல்"
      },
      {
        "ta": "நீ",
        "en": "you",
        "ta_meaning": "முன்னிலை ஒருமை"
      },
      {
        "ta": "பா",
        "en": "song / poem",
        "ta_meaning": "பாடல்"
      },
      {
        "ta": "மா",
        "en": "mango tree",
        "ta_meaning": "மாமரம்"
      }
    ]
  }
};
