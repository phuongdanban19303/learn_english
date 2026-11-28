// CEFR B2 Listening Game: "The Interrogation Room: The Crypto AI Heist"
// Total estimated gameplay & listening time: ~10 minutes
// Features: Fast-paced upper-intermediate dialogue, Real-time "OBJECTION" buzzer,
// Evidence Dossier, Sarcasm/Tone detection, 3-Tier B2 Hints.

export const listeningB2Data = {
  id: "b2_crypto_heist",
  title: "The Interrogation Room: The Crypto AI Heist",
  level: "B2",
  duration: "~10 mins",
  badge: "Upper-Intermediate",
  synopsis: "Julian Vance, lead architect of a high-profile fintech startup, is under police interrogation after $40 million in client cryptocurrency vanished overnight during an alleged 'smart contract glitch'. As Detective Inspector Cross, catch his contradictions and expose his evasion tactics.",
  dossierEvidence: [
    { id: "ev1", title: "Flight Manifest #AF-891", desc: "A one-way ticket to Zurich booked under an alias at 11:45 PM." },
    { id: "ev2", title: "Git Commit Hash #8a3f", desc: "Manual backdoor snippet pushed 20 minutes before the token drain." },
    { id: "ev3", title: "Encrypted Telegram Log", desc: "Contact 'ShadowBroker' discussing an offshore wallet address." }
  ],
  acts: [
    {
      actNumber: 1,
      title: "Act 1: The Alibi & Opening Statement",
      ambientType: "interrogation",
      speakerA: { name: "Inspector Cross", role: "Lead Investigator", gender: "female" },
      speakerB: { name: "Julian Vance", role: "Chief Architect", gender: "male" },
      dialogue: [
        {
          speaker: "Inspector Cross",
          gender: "female",
          text: "Sit down, Mr. Vance. It is two o'clock in the morning, and forty million dollars of investor liquidity evaporated into thin air six hours ago."
        },
        {
          speaker: "Julian Vance",
          gender: "male",
          text: "With all due respect, Inspector, calling it a heist is premature. In decentralized finance, protocol vulnerabilities are an occupational hazard."
        },
        {
          speaker: "Inspector Cross",
          gender: "female",
          text: "Cut the corporate jargon. Your automated circuit-breaker failed to trigger, and your offshore cold wallet received thirty percent of the drained funds."
        },
        {
          speaker: "Julian Vance",
          gender: "male",
          text: "That wallet isn't in my custody! I relinquished access to all multisig keys when our compliance audit commenced three weeks back."
        },
        {
          speaker: "Inspector Cross",
          gender: "female",
          text: "Really? Because our forensic cybersecurity squad recovered a remote shell connection authenticated with your personal biometric YubiKey at 9:15 PM."
        },
        {
          speaker: "Julian Vance",
          gender: "male",
          text: "Look, I admit I logged in briefly to verify server uptime, but I never touched the liquidity pools. I was having dinner at Le Bernardin all evening."
        },
        {
          speaker: "Inspector Cross",
          gender: "female",
          text: "Interesting. You claim you were dining at a fine restaurant, yet you just admitted to executing an emergency server diagnostic at the exact same hour."
        },
        {
          speaker: "Julian Vance",
          gender: "male",
          text: "I did it via my mobile tethering while waiting for dessert! Since when is checking on an infrastructure outage an admission of guilt?"
        }
      ],
      objectionTargetLineIndex: 5, // When Julian claims he was dining all evening right after logging in
      tasks: [
        {
          id: "b2_a1_q1",
          type: "objection_spotter",
          question: "Where did Julian Vance contradict his own narrative during the interrogation?",
          options: [
            "He claimed he never owned cryptocurrency, then showed his wallet balance",
            "He claimed he relinquished all access keys, but admitted logging in via his key during dinner",
            "He denied knowing the Inspector, but called her by her first name",
            "He stated the funds were returned to the investors"
          ],
          correctAnswer: 1,
          points: 150,
          hints: {
            idiom: "Relinquish (v) /rɪˈlɪŋkwɪʃ/ - từ bỏ quyền sở hữu/kiểm soát.",
            mentorTip: "Compare Julian's fourth line ('I relinquished access') with his sixth line ('I admit I logged in briefly').",
            targetLineIndex: 5
          }
        },
        {
          id: "b2_a1_q2",
          type: "tone_analysis",
          question: "How would you characterize Julian's tone when he calls the loss an 'occupational hazard'?",
          options: [
            "Deeply apologetic and remorseful",
            "Dismissive and intellectually condescending",
            "Terrified and panicking",
            "Confused and uncooperative"
          ],
          correctAnswer: 1,
          points: 100,
          hints: {
            idiom: "Occupational hazard (n) - rủi ro nghề nghiệp khó tránh.",
            mentorTip: "Listen to his formal, detached phrasing to downplay a multi-million-dollar catastrophe.",
            targetLineIndex: 1
          }
        },
        {
          id: "b2_a1_q3",
          type: "inference",
          question: "What does Inspector Cross mean by 'Cut the corporate jargon'?",
          options: [
            "Stop speaking English and speak French",
            "Stop using obscure buzzwords to disguise and excuse fraudulent actions",
            "Explain the technical blockchain code more thoroughly",
            "Print out the paper documents immediately"
          ],
          correctAnswer: 1,
          points: 100,
          hints: {
            idiom: "Corporate jargon (n) - thuật ngữ sáo rỗng nơi công sở nhằm đánh lạc hướng.",
            mentorTip: "The Inspector is demanding plain, honest truth instead of defensive buzzwords.",
            targetLineIndex: 2
          }
        }
      ]
    },
    {
      actNumber: 2,
      title: "Act 2: The Evidence Confrontation",
      ambientType: "interrogation",
      speakerA: { name: "Inspector Cross", role: "Lead Investigator", gender: "female" },
      speakerB: { name: "Julian Vance", role: "Chief Architect", gender: "male" },
      dialogue: [
        {
          speaker: "Inspector Cross",
          gender: "female",
          text: "Let's examine Exhibit B, Mr. Vance: Git commit hash 8a3f, pushed to production repository at 8:40 PM yesterday."
        },
        {
          speaker: "Julian Vance",
          gender: "male",
          text: "That was an automated dependency update. Anyone on our DevOps pipeline could have triggered that webhook."
        },
        {
          speaker: "Inspector Cross",
          gender: "female",
          text: "Except the commit author used the handle 'Vance_Deploy', and the code comment specifically disables the withdrawal delay threshold."
        },
        {
          speaker: "Julian Vance",
          gender: "male",
          text: "That is preposterous! Someone must have spoofed my SSH key to frame me as a scapegoat."
        },
        {
          speaker: "Inspector Cross",
          gender: "female",
          text: "A scapegoat who happened to book a one-way business class flight to Zurich departing at dawn under the alias 'Arthur Pendelton'?"
        },
        {
          speaker: "Julian Vance",
          gender: "male",
          text: "Zurich? That was a long-planned family reunion. I booked that alias simply to evade invasive press journalists!"
        },
        {
          speaker: "Inspector Cross",
          gender: "female",
          text: "With two carry-on duffel bags and thirty thousand euros in cash discovered in your apartment trunk?"
        },
        {
          speaker: "Julian Vance",
          gender: "male",
          text: "Listen... You have no idea the kind of pressure I was under. The venture capitalists gave us a 48-hour ultimatum to deliver yields."
        }
      ],
      objectionTargetLineIndex: 5,
      tasks: [
        {
          id: "b2_a2_q1",
          type: "multiple_choice",
          question: "How does Julian Vance attempt to explain away the suspicious flight to Zurich?",
          options: [
            "He claimed he was going to open a European branch office",
            "He claimed it was a family reunion and used a fake name to evade reporters",
            "He denied buying the ticket and claimed his identity was stolen",
            "He stated the ticket was purchased by the venture capitalists"
          ],
          correctAnswer: 1,
          points: 150,
          hints: {
            idiom: "Alias (n) /ˈeɪliəs/ - biệt danh, tên giả.",
            mentorTip: "Notice how quickly Julian comes up with a convenient excuse about journalists.",
            targetLineIndex: 5
          }
        },
        {
          id: "b2_a2_q2",
          type: "vocabulary_check",
          question: "What does the term 'scapegoat' mean when Julian says 'frame me as a scapegoat'?",
          options: [
            "A key witness who receives police protection",
            "A person blamed for the wrongdoings, mistakes, or faults of others",
            "A software engineer who writes faulty code deliberately",
            "An investor who loses their money in market volatility"
          ],
          correctAnswer: 1,
          points: 100,
          hints: {
            idiom: "Scapegoat (n) /ˈskeɪpɡəʊt/ - kẻ gánh tội thay, con tốt thí.",
            mentorTip: "Look at his defense: he claims someone deliberately set him up to take the blame.",
            targetLineIndex: 3
          }
        },
        {
          id: "b2_a2_q3",
          type: "inference",
          question: "What subtle shift occurs in Julian's posture in the final sentence of Act 2?",
          options: [
            "He becomes completely arrogant and walks out of the room",
            "He transitions from total denial to making defensive excuses about venture capitalist pressure",
            "He bursts into tears and begs for financial compensation",
            "He accuses Inspector Cross of accepting bribes"
          ],
          correctAnswer: 1,
          points: 150,
          hints: {
            idiom: "Ultimatum (n) /ˌʌltɪˈmeɪtəm/ - tối hậu thư.",
            mentorTip: "Listen to his crack in composure: 'Listen... You have no idea the kind of pressure I was under'.",
            targetLineIndex: 7
          }
        }
      ]
    },
    {
      actNumber: 3,
      title: "Act 3: The Confession & Whistleblower Climax",
      ambientType: "interrogation",
      speakerA: { name: "Inspector Cross", role: "Lead Investigator", gender: "female" },
      speakerB: { name: "Julian Vance", role: "Chief Architect", gender: "male" },
      dialogue: [
        {
          speaker: "Inspector Cross",
          gender: "female",
          text: "Pressure does not exonerate grand larceny, Julian. If you want leniency, the time for plausible deniability is over."
        },
        {
          speaker: "Julian Vance",
          gender: "male",
          text: "You don't understand. I wasn't operating in a vacuum. The board members orchestrated this entire liquidity drain from the top down."
        },
        {
          speaker: "Inspector Cross",
          gender: "female",
          text: "Can you substantiate that allegation with concrete electronic correspondence, or is this another desperate red herring?"
        },
        {
          speaker: "Julian Vance",
          gender: "male",
          text: "I have encrypted offsite backups of every Slack thread, audio recording, and board resolution on an air-gapped USB drive."
        },
        {
          speaker: "Inspector Cross",
          gender: "female",
          text: "Where is that drive right now, Julian? If you surrender it to the District Attorney, it will change your classification from prime suspect to cooperating whistleblower."
        },
        {
          speaker: "Julian Vance",
          gender: "male",
          text: "It is in a safety deposit box at the Grand Central depository. The master cryptographic key is memorized in my head."
        },
        {
          speaker: "Inspector Cross",
          gender: "female",
          text: "Good. You cooperate with federal prosecutors to recover the stolen forty million, and we will recommend a plea bargain."
        },
        {
          speaker: "Julian Vance",
          gender: "male",
          text: "Deal, Inspector. But keep protective custody tight. When these board members realize I've turned state's evidence, my life won't be worth a nickel."
        }
      ],
      tasks: [
        {
          id: "b2_a3_q1",
          type: "vocabulary_check",
          question: "What does 'plausible deniability' mean in high-stakes legal investigations?",
          options: [
            "The ability to completely forgive criminal charges",
            "The ability to deny responsibility because of lack of clear evidence proving complicity",
            "A formal contract signed before beginning employment",
            "A police technique to force suspects to tell the truth"
          ],
          correctAnswer: 1,
          points: 150,
          hints: {
            idiom: "Plausible deniability (collocation) - khả năng chối bỏ trách nhiệm hợp lý.",
            mentorTip: "Inspector Cross warns Julian that pretending he knew nothing won't work anymore.",
            targetLineIndex: 0
          }
        },
        {
          id: "b2_a3_q2",
          type: "multiple_choice",
          question: "What crucial evidence does Julian possess to substantiate his claims against the board members?",
          options: [
            "Printed photos of the bank robbery",
            "An air-gapped USB drive containing backups of chats, audio, and board resolutions",
            "A signed confession by the CEO of Apex Media",
            "A gold bar stored in his apartment"
          ],
          correctAnswer: 1,
          points: 150,
          hints: {
            idiom: "Air-gapped (adj) - cô lập hoàn toàn khỏi mạng internet để tránh hack.",
            mentorTip: "Listen to Julian describing his backup files and where they are stored.",
            targetLineIndex: 3
          }
        },
        {
          id: "b2_a3_q3",
          type: "idiom_check",
          question: "What does Julian mean by 'turned state's evidence' in the final line?",
          options: [
            "Decided to run for state governor",
            "Agreed to testify against criminal accomplices in exchange for a lighter sentence",
            "Destroyed all government records",
            "Stole evidence from the police station"
          ],
          correctAnswer: 1,
          points: 150,
          hints: {
            idiom: "Turn state's evidence (legal idiom) - trở thành nhân chứng hợp tác với công tố viên.",
            mentorTip: "He is warning the Inspector about danger because he is now snitching on powerful board members.",
            targetLineIndex: 7
          }
        }
      ]
    }
  ],
  vocabularyList: [
    { word: "Plausible deniability", ipa: "/ˈplɔːzəbl dɪˌnaɪəˈbɪləti/", meaning: "Khả năng chối tội hợp lý do thiếu chứng cứ trực tiếp", example: "Executives maintained plausible deniability regarding the fraudulent accounting." },
    { word: "Whistleblower", ipa: "/ˈwɪslbləʊər/", meaning: "Người tố cáo tiêu cực, sai phạm nội bộ", example: "The whistleblower handed over the unredacted audit report." },
    { word: "Scapegoat", ipa: "/ˈskeɪpɡəʊt/", meaning: "Kẻ bị đem ra gánh tội thay, con tốt thí", example: "Junior managers were made scapegoats for the CEO's reckless decisions." },
    { word: "Red herring", ipa: "/ˌred ˈherɪŋ/", meaning: "Manh mối đánh lạc hướng điều tra", example: "The anonymous phone call turned out to be a deliberate red herring." },
    { word: "Turn state's evidence", ipa: "/tɜːn steɪts ˈevɪdəns/", meaning: "Nhận tội và làm chứng chống lại đồng bọn để giảm án", example: "He agreed to turn state's evidence in exchange for immunity." },
    { word: "Substantiate", ipa: "/səbˈstænʃieɪt/", meaning: "Chứng minh, cung cấp bằng chứng xác thực", example: "Can you substantiate these accusations with server access logs?" }
  ]
};
