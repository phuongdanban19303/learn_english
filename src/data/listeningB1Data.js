// CEFR B1 Listening Game: "Cafe Eavesdrop: The Office Scandal"
// Total estimated gameplay & listening time: ~10 minutes
// Features: 3 Acts, 2 Voices (Sarah & Mark), 3-Tier Hints, Interactive Tasks

export const listeningB1Data = {
  id: "b1_cafe_scandal",
  title: "Cafe Eavesdrop: The Office Scandal",
  level: "B1",
  duration: "~10 mins",
  badge: "Intermediate",
  synopsis: "You are having an espresso at a downtown cafe. At the adjacent booth, Sarah (Marketing Lead) and Mark (Product Manager) are whispering anxiously about a corporate breach. Listen closely to uncover who leaked the Q3 roadmap.",
  acts: [
    {
      actNumber: 1,
      title: "Act 1: The Urgent Coffee Meetup",
      ambientType: "cafe",
      speakerA: { name: "Sarah", role: "Marketing Director", gender: "female" },
      speakerB: { name: "Mark", role: "Product Manager", gender: "male" },
      dialogue: [
        {
          speaker: "Sarah",
          gender: "female",
          text: "Mark, over here! Please keep your voice down. Sit down quickly before anyone from the 14th floor sees us."
        },
        {
          speaker: "Mark",
          gender: "male",
          text: "Sarah, what is going on? You sent me three urgent Slack messages with red exclamation marks. I had to cancel my client review."
        },
        {
          speaker: "Sarah",
          gender: "female",
          text: "I am sorry, but this could not wait. Someone inside our department leaked the confidential Q3 product roadmap to Apex Media this morning."
        },
        {
          speaker: "Mark",
          gender: "male",
          text: "What? Are you serious? That document contains all our upcoming feature designs and pricing models! Who had access to it?"
        },
        {
          speaker: "Sarah",
          gender: "female",
          text: "Only five people had the administrative decryption key. The CEO is furious. An emergency internal audit is starting at two o'clock."
        },
        {
          speaker: "Mark",
          gender: "male",
          text: "Wait, do they suspect either of us? I was working from home yesterday because my daughter had a fever."
        },
        {
          speaker: "Sarah",
          gender: "female",
          text: "The security logs show the file was exported last night at 11:30 PM from an IP address registered to our downtown co-working branch."
        },
        {
          speaker: "Mark",
          gender: "male",
          text: "11:30 PM? Nobody from my engineering team stays that late unless they are deploying a major hotfix. Let's look at the badge swipe records."
        }
      ],
      tasks: [
        {
          id: "b1_a1_q1",
          type: "multiple_choice",
          question: "Why did Sarah urgently ask Mark to meet at the cafe?",
          options: [
            "She wanted to celebrate a successful product launch",
            "A confidential Q3 product document was leaked to the media",
            "She needed help preparing for an upcoming client review",
            "Mark forgot his badge at the office last night"
          ],
          correctAnswer: 1,
          points: 100,
          hints: {
            keyword: "Confidential (adj) /ˌkɒnfɪˈdenʃl/ - bí mật, tuyệt mật. Leaked (v) - bị rò rỉ.",
            context: "Listen to the 3rd sentence where Sarah explains what happened with Apex Media.",
            targetLineIndex: 2
          }
        },
        {
          id: "b1_a1_q2",
          type: "fill_blank",
          sentenceBefore: "The file was downloaded late at night at",
          sentenceAfter: "from a downtown co-working branch.",
          correctWord: "11:30 PM",
          options: ["10:00 PM", "11:30 PM", "2:00 PM", "Midnight"],
          points: 100,
          hints: {
            keyword: "IP address / Security logs - Nhật ký bảo mật máy chủ ghi nhận thời gian.",
            context: "Listen to Sarah mentioning the exact time the security system detected the export.",
            targetLineIndex: 6
          }
        },
        {
          id: "b1_a1_q3",
          type: "fact_or_rumor",
          question: "Is Mark's statement about his absence yesterday a verified fact or a personal alibi?",
          statement: "Mark claims he worked from home yesterday due to his daughter's illness.",
          options: [
            "Verified by the CEO in the audit",
            "Mark's personal alibi that still needs confirmation",
            "Disproven by the badge swipe system",
            "Mentioned in Apex Media's article"
          ],
          correctAnswer: 1,
          points: 100,
          hints: {
            keyword: "Alibi (n) /ˈæləbaɪ/ - chứng cứ ngoại phạm.",
            context: "Notice Mark's defensive reaction when he asks: 'Wait, do they suspect either of us?'.",
            targetLineIndex: 5
          }
        }
      ]
    },
    {
      actNumber: 2,
      title: "Act 2: The Suspect Shortlist",
      ambientType: "cafe",
      speakerA: { name: "Sarah", role: "Marketing Director", gender: "female" },
      speakerB: { name: "Mark", role: "Product Manager", gender: "male" },
      dialogue: [
        {
          speaker: "Mark",
          gender: "male",
          text: "Sarah, let's think logically. Aside from you and me, who else held the decryption password?"
        },
        {
          speaker: "Sarah",
          gender: "female",
          text: "David, the senior backend engineer, Greg, the VP of Sales, and Chloe, the intern who surprisingly handed in her resignation two days ago."
        },
        {
          speaker: "Mark",
          gender: "male",
          text: "Chloe? Why would an intern risk her entire future career for a company leak? That doesn't make any sense."
        },
        {
          speaker: "Sarah",
          gender: "female",
          text: "Word on the grapevine is that she received an extraordinary job offer from Horizon Tech, our primary competitor."
        },
        {
          speaker: "Mark",
          gender: "male",
          text: "Hold on. Chloe never had administrative credentials to download the unencrypted database. She would need a manager's hardware token."
        },
        {
          speaker: "Sarah",
          gender: "female",
          text: "Exactly. And guess whose hardware security token was left plugged into the server room terminal yesterday afternoon?"
        },
        {
          speaker: "Mark",
          gender: "male",
          text: "Don't tell me... Greg's? Greg is always careless with security protocols because he thinks rules only apply to junior staff."
        },
        {
          speaker: "Sarah",
          gender: "female",
          text: "Bingo. But here is the strange part: Greg was in Singapore attending an international investor symposium."
        }
      ],
      tasks: [
        {
          id: "b1_a2_q1",
          type: "multiple_choice",
          question: "Why does Sarah consider Chloe a potential suspect?",
          options: [
            "Chloe was seen entering the server room with Greg",
            "Chloe resigned two days ago and allegedly received an offer from a competitor",
            "Chloe wrote the encryption protocol herself",
            "Chloe confessed in an email to Sarah"
          ],
          correctAnswer: 1,
          points: 100,
          hints: {
            keyword: "Grapevine (idiom) - tin đồn hành lang. Resignation (n) - đơn từ chức.",
            context: "Listen to what Sarah heard about Horizon Tech.",
            targetLineIndex: 3
          }
        },
        {
          id: "b1_a2_q2",
          type: "multiple_choice",
          question: "What major security mistake did Greg make?",
          options: [
            "He emailed his password to Apex Media",
            "He left his hardware security token plugged in the terminal",
            "He lost his laptop at Singapore airport",
            "He forgot to encrypt the client files"
          ],
          correctAnswer: 1,
          points: 100,
          hints: {
            keyword: "Hardware token (n) - thiết bị khóa bảo mật phần cứng.",
            context: "Listen to Mark mentioning Greg being careless with security rules.",
            targetLineIndex: 6
          }
        },
        {
          id: "b1_a2_q3",
          type: "inference",
          question: "What makes Greg an unlikely person to have physically taken the file himself last night?",
          options: [
            "He was out of the country attending a symposium in Singapore",
            "He doesn't know how to export PDF files",
            "His daughter was sick in the hospital",
            "He was having coffee with Sarah"
          ],
          correctAnswer: 0,
          points: 100,
          hints: {
            keyword: "Symposium (n) /sɪmˈpəʊziəm/ - hội nghị chuyên đề quốc tế.",
            context: "Listen to the very last line Sarah says about Greg's travel location.",
            targetLineIndex: 7
          }
        }
      ]
    },
    {
      actNumber: 3,
      title: "Act 3: The Clever Trap & Resolution",
      ambientType: "cafe",
      speakerA: { name: "Sarah", role: "Marketing Director", gender: "female" },
      speakerB: { name: "Mark", role: "Product Manager", gender: "male" },
      dialogue: [
        {
          speaker: "Mark",
          gender: "male",
          text: "If Greg was abroad in Singapore, someone must have physically taken advantage of his unattended token."
        },
        {
          speaker: "Sarah",
          gender: "female",
          text: "I checked the cafe Wi-Fi logs right before I called you. Someone connected to our corporate VPN using David's credentials."
        },
        {
          speaker: "Mark",
          gender: "male",
          text: "Wait! David? But David is the most loyal engineer in the company! He has stock options vesting next month."
        },
        {
          speaker: "Sarah",
          gender: "female",
          text: "Listen to this twist: David told me this morning that his company laptop was stolen from his car two nights ago, but he was afraid to report it."
        },
        {
          speaker: "Mark",
          gender: "male",
          text: "Unbelievable! So the thief used David's stolen laptop and Greg's forgotten token to extract the roadmap without raising red flags."
        },
        {
          speaker: "Sarah",
          gender: "female",
          text: "Precisely. But I planted a digital watermark in that roadmap last week. Any download triggers a hidden GPS telemetry ping."
        },
        {
          speaker: "Mark",
          gender: "male",
          text: "You are brilliant, Sarah! Where is the telemetry signal pinging from right now?"
        },
        {
          speaker: "Sarah",
          gender: "female",
          text: "Right across the street at the co-working lounge! Let's notify building security immediately before they attempt to upload the files."
        }
      ],
      tasks: [
        {
          id: "b1_a3_q1",
          type: "multiple_choice",
          question: "How did the real culprit manage to access the files without being detected immediately?",
          options: [
            "By guessing the CEO's personal password",
            "By using David's stolen laptop combined with Greg's forgotten token",
            "By hacking into Apex Media's email server",
            "By bribing building security at the front desk"
          ],
          correctAnswer: 1,
          points: 100,
          hints: {
            keyword: "Culprit (n) /ˈkʌlprɪt/ - thủ phạm. Unattended - không có người trông coi.",
            context: "Listen to Mark connecting David's stolen laptop with Greg's token.",
            targetLineIndex: 4
          }
        },
        {
          id: "b1_a3_q2",
          type: "multiple_choice",
          question: "What proactive measure did Sarah take to track down whoever downloaded the document?",
          options: [
            "She changed all company passwords at midnight",
            "She embedded a digital watermark that transmits a GPS telemetry ping",
            "She hired a private detective to follow the intern",
            "She contacted the police before coming to the cafe"
          ],
          correctAnswer: 1,
          points: 100,
          hints: {
            keyword: "Digital watermark (n) - dấu mờ kỹ thuật số để truy vết bản quyền.",
            context: "Sarah explains what she planted in the roadmap last week.",
            targetLineIndex: 5
          }
        },
        {
          id: "b1_a3_q3",
          type: "vocabulary_check",
          question: "What does the phrase 'raise red flags' mean in this context?",
          options: [
            "Wave a colored banner at an event",
            "Create obvious signs of danger or suspicious activity",
            "Signal an official company holiday",
            "Decorate the office room"
          ],
          correctAnswer: 1,
          points: 100,
          hints: {
            keyword: "Idiom: 'Raise red flags' = Báo động dấu hiệu khả nghi.",
            context: "Notice how Mark describes avoiding detection by security.",
            targetLineIndex: 4
          }
        }
      ]
    }
  ],
  vocabularyList: [
    { word: "Confidential", ipa: "/ˌkɒnfɪˈdenʃl/", meaning: "Tuyệt mật, bảo mật trong nội bộ", example: "The Q3 roadmap was marked strictly confidential." },
    { word: "Alibi", ipa: "/ˈæləbaɪ/", meaning: "Bằng chứng ngoại phạm", example: "He had a solid alibi proving he was at home." },
    { word: "Grapevine", ipa: "/ˈɡreɪpvaɪn/", meaning: "Tin đồn truyền miệng công sở", example: "I heard on the grapevine that layoffs are coming." },
    { word: "Careless", ipa: "/ˈkeələs/", meaning: "Bất cẩn, sơ suất", example: "He was careless with his security credentials." },
    { word: "Telemetry", ipa: "/təˈlemətri/", meaning: "Đo đạc và truyền dữ liệu từ xa", example: "The watermark sent GPS telemetry to track location." },
    { word: "Raise red flags", ipa: "/reɪz red flæɡz/", meaning: "Báo hiệu dấu hiệu đáng ngờ", example: "The unexpected login raised red flags across IT." }
  ]
};
