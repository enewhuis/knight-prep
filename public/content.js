/* Content for the KofC Exemplification Prep app.
   Public sources only; ceremony content is paraphrased, no ritual text is reproduced. */
(function () {
  // Q = [question, correct, wrong1, wrong2, wrong3, explanation]
  const BANK1 = [
    ["What are the membership requirements in the Laws of the Order?", "A man at least 18 years old who is a practical Catholic in union with the Holy See", "A man at least 21 years old with ten years of parish service", "Any adult who is a US citizen and has a sponsor", "A Catholic man who has finished a written entrance exam", "Section 101 of the Laws of the Order sets two requirements: age 18 or older and being a practical Catholic in union with the Holy See. Profession, education, nationality and finances are not requirements."],
    ["About how long does the Exemplification of Charity, Unity and Fraternity take?", "About 30 minutes", "About 3 hours", "A full overnight vigil", "About 5 minutes", "The Order describes it as a single ceremony of roughly half an hour, designed to be easy for candidates and families to attend."],
    ["How does today’s ceremony differ from the old degrees?", "There is no secrecy, and family and friends can watch", "Candidates attend alone behind closed doors", "It is held only at the state convention", "Candidates must travel to New Haven", "The Order removed the secrecy and time barriers so that families can see what their loved ones are joining. It is designed to be held in a parish with family and friends in the pews."],
    ["What does a candidate have to memorize for the ceremony?", "Nothing: the team leads, and you answer “I do” to the promises", "The full ceremony script", "The Constitution and Laws of the Order", "The Baltimore Catechism", "The official materials ask candidates to review the promises beforehand and sign the Constitutional Roll. The presenters read or perform the lessons. Nothing in the published script asks a candidate to recite."],
    ["What did this single ceremony replace?", "The separate First, Second and Third Degree ceremonies", "The Fourth Degree", "Council elections", "Baptism and Confirmation", "Since 2020 the Exemplification of Charity, Unity and Fraternity brings a new member through all three of the former degrees in one ceremony. At the end you are a Third Degree member."],
    ["What do candidates receive during the ceremony?", "A rosary and a lapel pin (the emblem of the Order)", "A sword and a cape", "A membership card, immediately", "A copy of the Laws of the Order", "The investing officer presents each candidate with a rosary and the lapel pin. Membership cards come afterwards from the Financial Secretary."],
    ["What mission does the Order’s founder page give for Father McGivney’s work?", "Help keep men Catholic and protect their families financially", "Run Catholic schools in every city", "Build a national army of Catholic volunteers", "Replace the parish council", "The Order was founded to unite Catholic men in faith and to give their families security if the father died."]
  ];
  const BANK2 = [
    ["Where was the Knights of Columbus founded?", "New Haven, Connecticut", "Boston, Massachusetts", "Chicago, Illinois", "Rome, Italy", "Father McGivney gathered men in the parish of St. Mary’s in New Haven. The Order’s headquarters are still in New Haven."],
    ["Who founded the Order, and how old was he?", "Father Michael McGivney, 29", "Christopher Columbus, 41", "Pope Leo XIII, 72", "Cardinal Gibbons, 50", "McGivney was an assistant priest at St. Mary’s when he gathered men on Oct. 2, 1881, aged 29."],
    ["What date is Founder’s Day?", "March 29", "October 12", "December 25", "February 6", "The Order assumed corporate status on March 29, 1882, which the Order recognizes as Founder’s Day. Feb. 6, 1882 is when the first members chose Columbus as their patron."],
    ["Which two principles did the Order start with?", "Charity and Unity", "Fraternity and Patriotism", "Faith and Hope", "Prudence and Justice", "Charity and unity came first. Fraternity and patriotism were added later."],
    ["Why did the first Knights choose the name Columbus?", "He was a Catholic hero admired in their day and a model for living Catholic faith in the New World", "He founded the town of New Haven", "He was a priest who inspired McGivney", "The Pope required it", "The Order’s founder page says Columbus was widely admired in American culture despite being a Catholic, and McGivney proposed him as a model for those first Knights."],
    ["What is Father McGivney’s current standing in the Church?", "Blessed (beatified Oct. 31, 2020)", "Canonized saint since 1890", "Venerable only, never beatified", "No cause has been opened", "He was beatified on Oct. 31, 2020, so he is called Blessed Michael McGivney. His feast day is Aug. 13."],
    ["What problem did McGivney set out to address?", "Anti-Catholic prejudice, and families left penniless when a father died", "A shortage of priests", "The cost of parish buildings", "Immigration paperwork", "Factory work was dangerous, many families were poor, and groups offering mutual aid were often hostile to Catholics. A lay Catholic order with insurance answered both needs."]
  ];
  const BANK3 = [
    ["Which principle does the ceremony call the first and foremost of the Order?", "Charity", "Patriotism", "Thrift", "Obedience", "The lesson on Charity opens the ceremony’s three lessons and calls charity the first and foremost principle."],
    ["According to the lesson, charity is…", "More than a feeling or almsgiving: it is a sincere gift of self modeled on Christ", "Mainly a tax-deductible donation", "A courtesy that is optional", "A matter of feeling kind", "The ceremony teaches that charity is a duty, measured by Christ’s sacrifice, not just good works or feelings."],
    ["What does the fiber and cable demonstration illustrate?", "Unity: individual fibers are weak, bound together they are strong", "Fraternity: breaking ties with your old life", "Charity: giving away what you own", "Patriotism: loyalty to the flag", "Candidates stand, are handed a fiber and break it. The presenters then show a cable made of many fibers that does not break. Strength comes from union."],
    ["What does the lesson on Fraternity emphasize?", "Integrity, being a man for others, and bearing one another’s burdens as brothers", "Secret signs known only to members", "Winning competitions against other councils", "Holding political office", "Fraternity is about character and mutual support: prayer, counsel and practical help for brother Knights."],
    ["Which of the four principles belongs to the Fourth Degree?", "Patriotism", "Charity", "Unity", "Fraternity", "The ceremony you attend covers Charity, Unity and Fraternity. Patriotism is the principle of the optional Fourth Degree, the Exemplification of Patriotism."],
    ["What are the four categories of Faith in Action programs?", "Faith, Family, Community and Life", "Prayer, Work, Study and Rest", "Local, State, National and Global", "Youth, Adults, Seniors and Clergy", "The Order’s program pages group its recommended programs under Faith, Family, Community and Life."],
    ["Under which title is the Order entrusted to Mary?", "Our Lady of Guadalupe", "Our Lady of Lourdes", "Our Lady of Fatima", "Our Lady of the Rosary", "The ceremony’s talk on the rosary says the Order is entrusted to Mary under the title Our Lady of Guadalupe."],
    ["What does the fraternal greeting “Vivat Jesus!” mean?", "May Jesus live!", "Long live the Knights!", "Peace be with you", "Time flies", "The ceremony names “Vivat Jesus!” as the fraternal greeting by which brother Knights recognize one another."]
  ];
  const BANK4 = [
    ["What does the Order mean by a “practical Catholic”?", "One who accepts the Church’s teaching authority on faith and morals, aspires to live by her precepts, and is in good standing", "One who attends daily Mass and has never sinned", "One who holds a theology degree", "Anyone baptized Catholic, whether or not he practices", "That is the Order’s own guideline wording. It describes aspiration and good standing, not perfection."],
    ["Who votes on whether an applicant is accepted into a council?", "The members, by ballot at a council meeting, after the Admission Committee reports", "The Supreme Knight alone", "The parish pastor alone", "The Financial Secretary", "The Admission Committee interviews the applicant and reports; the council then ballots at a meeting. Your pastor is consulted if there are questions about practical Catholicity."],
    ["About how many men does the Grand Knight appoint to the council’s Admission Committee?", "Seven", "Two", "Twelve", "The whole council", "Council guidance calls for an Admission Committee of seven men appointed by the Grand Knight."],
    ["Which promise names Sunday Mass specifically?", "The promise to continue forming yourself in the faith as a practical Catholic", "The promise to obey the Order’s laws", "The promise to support your brother Knights", "No promise mentions it", "The practical Catholic promise includes living by the Church’s precepts and taking part in her sacramental life, especially through Sunday Mass."],
    ["How do you answer the promises?", "Stand, raise your right hand, and say “I do”", "Recite them from memory", "Sign each one separately", "Kneel and read aloud", "The presiding officer asks the questions; candidates and all brother Knights present answer together."],
    ["If you join online, which unit do you belong to at first?", "Your state’s division, not a local council", "Your parish council", "The Supreme Council office only, with no state unit", "A Fourth Degree assembly", "Online members join their state division. To join a local council they transfer: a Form 100, the admission process, and the Exemplification."],
    ["Is Knights of Columbus insurance required to join?", "No, it is optional; members have the right to buy it", "Yes, every member must buy it", "Only married members must buy it", "Only members over 40 must buy it", "Members may purchase insurance. A Field Agent will usually contact you. Whether to buy is your decision."],
    ["Which document do candidates sign before the ceremony?", "The Constitutional Roll", "The Rule of St. Benedict", "A secrecy oath", "A parish registry", "The Financial Secretary registers candidates, who review the promises and sign the Constitutional Roll before the ceremony begins."]
  ];
  const BANK5 = [
    ["Who greets candidates and has them sign the Constitutional Roll?", "The Financial Secretary, with the Field Agent assisting", "The Chaplain", "The Lecturer", "The Treasurer", "The Financial Secretary registers candidates; the Field Agent meets and greets them."],
    ["Who guides candidates to their seats and forward for the investiture?", "The Warden", "The Advocate", "The Trustee", "The Recorder", "The Warden escorts candidates and leads them back to their seats."],
    ["Who presides over council meetings and is the council’s chief executive?", "The Grand Knight", "The Chaplain", "The Treasurer", "The Warden", "The Grand Knight sets council goals, presides at meetings, appoints directors and committees, and is responsible for the council’s ceremonial team."],
    ["Who acts as the council’s parliamentarian?", "The Advocate", "The Warden", "The Lecturer", "The Recorder", "The Advocate should know Robert’s Rules of Order and the council’s by-laws."],
    ["Who is the council’s spiritual adviser?", "The Chaplain, a priest", "The Grand Knight", "The Field Agent", "The District Deputy", "The Chaplain serves the council and its families, usually giving a message at the start of meetings."],
    ["What is the “Good of the Order” part of a meeting?", "An educational, spiritual or entertaining segment, often led by the Lecturer", "A vote on new members only", "The dues-collection time", "A prayer for deceased members only", "The Lecturer provides brief programs or reflections during the business meeting for the Good of the Order. From July 2027 the Lecturer is optional."],
    ["Who normally presents the rosary and lapel pin?", "The Investing Officer, preferably the Grand Knight with the highest-ranking officer present", "The Chaplain only", "Your proposer", "The Field Agent", "The Order’s FAQ says the preferred investing officer is the Grand Knight accompanied by the highest-ranking officer present."],
    ["When do new members usually receive their membership card?", "After the ceremony, from the Financial Secretary, and it may take time", "It is mailed before the ceremony", "At the door, before signing the Roll", "Never; cards are not issued", "New members do not yet have a member number on the night, so cards take a little time. Ask your Financial Secretary."]
  ];
  const BANK6 = [
    ["What happens first on the evening?", "You are greeted, review the promises and sign the Constitutional Roll", "You kneel for the knighting", "You receive the rosary", "You give a speech", "Candidates are registered and sign the Roll before the ceremony begins, then the Warden escorts them to reserved seats."],
    ["When do you break the fiber?", "During the lesson on Unity", "During the promises", "During the lesson on Charity", "At the reception", "On cue, candidates stand, take a fiber, break it, sit, and watch the cable demonstration."],
    ["When do you receive the rosary and lapel pin?", "After the promises and the talk on the rosary, when the Warden brings you forward", "Before the opening prayer", "Before you sign the Roll", "At your first council meeting", "The investing officers present the rosary and pin, with a short charge to carry the rosary and wear the emblem with pride."],
    ["How do you take part in the closing prayer?", "Join in using the McGivney prayer card, and offer a silent personal intention", "Lead it yourself", "Leave quietly", "Recite the entire script", "Candidates and guests are given a prayer card so everyone can join the closing prayer."],
    ["What are you at the end of the ceremony?", "A Third Degree member", "A Fourth Degree Knight", "A candidate until your first meeting", "An associate with no council", "The presiding officer welcomes you as a Third Degree member."],
    ["What does the rosary talk say about the Order’s devotion?", "That the Order is entrusted to Mary as Our Lady of Guadalupe", "That every Knight must pray ten rosaries a day", "That the rosary is optional and should be set aside", "That rosaries are exchanged between candidates", "It invokes Mary’s protection for the Knights’ work, and you then receive a rosary of your own."]
  ];
  const BANK7 = [
    ["What attire does the Order suggest for candidates?", "A suit and tie, though a collared dress shirt with dress pants is also appropriate", "Jeans and a T-shirt", "A tuxedo", "Full Fourth Degree regalia", "The Order’s FAQ also says no candidate or guest should be scrutinized or turned away over attire."],
    ["You are nervous and forget what comes next. What do you do?", "Follow the Warden and the team: they lead each step", "Stop the ceremony and ask for a script", "Leave", "Recite from memory", "Candidates have nothing to recite. The Warden guides you and the presiding officer cues each action."],
    ["Who may attend with you?", "Family and friends, though you should confirm details with your council", "Only Knights", "No one", "Only your spouse, behind closed doors", "The ceremony was designed so that family and friends can witness it, often seated in the pews."],
    ["Who confirms the exact start time and place?", "Your council, through your proposer or the Grand Knight", "The Supreme Council website", "Your parish bulletin only", "No one: it is always 7:00 PM", "The time and place vary by council, so ask your proposer in advance."],
    ["Is the Fourth Degree required?", "No: it is an optional later step", "Yes, within 30 days", "Yes, to vote at meetings", "Yes, to buy insurance", "The Fourth Degree (Exemplification of Patriotism) requires being a Third Degree member in good standing, a citizen, and a practical Catholic, and it is applied for separately."],
    ["What should you do with your phone?", "Silence it and keep it away during the ceremony", "Record the ceremony for social media", "Take calls quietly", "Leave it on loud for emergencies", "Courtesy and decorum matter. Ask the team before photographing; some councils invite photos afterward."]
  ];
  const BANKS = [BANK1, BANK2, BANK3, BANK4, BANK5, BANK6, BANK7];

  const DAYS = [
    {
      n: 1, title: "The big picture", minutes: "20–25 min",
      goal: "Know what the Knights of Columbus are, what the Exemplification is, and exactly what is (and is not) asked of you.",
      takeaways: [
        "You must be a man 18 or older and a practical Catholic in union with the Holy See. Nothing else is required.",
        "The Exemplification of Charity, Unity and Fraternity is one ceremony of about 30 minutes that replaced the three older degrees.",
        "Nothing is secret, and the ceremony script gives candidates nothing to recite. You sign a roll, listen, break a fiber, say “I do” to four promises and receive a rosary and pin."
      ],
      reading: [
        { h: "What the Knights of Columbus are", p: [
          "The Knights of Columbus is a Catholic fraternal order founded in New Haven, Connecticut, in 1882 by Father Michael McGivney. Its stated mission is to help keep men Catholic and to protect their families.",
          "It has more than two million members worldwide. Members belong to local councils, usually tied to a parish, and choose service projects within their own community."] },
        { h: "What the Exemplification is", p: [
          "“Exemplification” is the Order’s word for the ceremony in which a candidate formally enters. The current one, the Exemplification of Charity, Unity and Fraternity, was introduced in 2020 after a resolution at the 2019 Supreme Convention. It combined the First, Second and Third Degree ceremonies into one.",
          "It is designed to be held in a parish church with family and friends in the pews, though a church hall or council chamber is also allowed. The Order said it removed the secrecy and the time commitment that kept many men from joining."] },
        { h: "What is asked of you, honestly", b: [
          "Arrive on time and dressed neatly.",
          "Review the promises and sign the Constitutional Roll before the ceremony.",
          "Sit where the Warden places you, listen to three short lessons, and stand when invited.",
          "Break a small fiber during the lesson on Unity.",
          "Raise your right hand and answer “I do” to four promises.",
          "Receive a rosary and a lapel pin, then join the closing prayer."] },
        { h: "What is not asked of you", p: [
          "The ceremony script gives candidates nothing to recite and sets no test. The script itself says team members may read it rather than present from memory. A Grand Knight describing the event informally calls it “no surprises, no ordeal, no tests.” Details can differ by council, so confirm yours with your proposer.",
          "The real preparation is understanding what you are promising, so that your “I do” is meant. That is what these seven days are for."] }
      ],
      practiceTitle: "Your reason and your logistics",
      practiceIntro: "Two short jobs: say why you are joining, and pin down the evening’s facts.",
      practice: [
        "Write two or three sentences below on why you are joining. Keep them honest and in your own words.",
        "Say them aloud once. This is your answer if someone asks at the reception.",
        "Open More → Ask your council and send your proposer the logistics questions: start time, place, arrival time, dress, guests, dues."],
      notes: [{ id: "why", label: "Why I am joining", ph: "In my own words…" }],
      checklist: ["Read the four readings", "Wrote my “why” in the notes box", "Sent my proposer the logistics questions", "Quiz finished"]
    },
    {
      n: 2, title: "Father McGivney and the founding", minutes: "20–25 min",
      goal: "Tell the founding story in about a minute: who, where, when and why.",
      takeaways: [
        "Father Michael McGivney, 29, gathered men in his New Haven parish in 1881 and the Order was incorporated on March 29, 1882.",
        "The problem: anti-Catholic prejudice and families left with nothing when a father died.",
        "He is Blessed Michael McGivney, beatified Oct. 31, 2020. The first principles were charity and unity."],
      reading: [
        { h: "A parish priest and a problem", p: [
          "In late-19th-century Connecticut, Catholics met deep mistrust, and factory work was dangerous. A father’s death often left his family with no income. Many societies that offered mutual aid were openly hostile to Catholics.",
          "Father McGivney, the son of immigrants who had to leave seminary for a time to help support his family, was an assistant priest at St. Mary’s Church in New Haven. He gathered men in the parish on Oct. 2, 1881, to form a lay-led group that would unite Catholic men and help the families of deceased members."] },
        { h: "Key dates", t: { cols: ["Date", "What happened"], rows: [
          ["Aug. 12, 1852", "Michael McGivney is born"],
          ["Dec. 22, 1877", "Ordained a priest"],
          ["Oct. 2, 1881", "Gathers the first men at his parish"],
          ["Feb. 6, 1882", "First members choose Columbus as patron"],
          ["Mar. 29, 1882", "Order incorporated: Founder’s Day"],
          ["Aug. 14, 1890", "McGivney dies, two days after turning 38"],
          ["Oct. 31, 2020", "Beatified; feast day is Aug. 13"]] } },
        { h: "Why “Columbus” and why “Knights”", p: [
          "Columbus was widely admired in 19th-century America, and McGivney offered him as a model of a Catholic layman. The ceremony explains that the founders chose “knights” to recall Christian knights who lived virtuously, defended the faith and served those in need.",
          "The Order was lay-led from the start, which anticipated by decades the Church’s later stress on the vocation of the laity."] },
        { h: "What carries forward", b: [
          "Faith: helping men remain strong Catholics.",
          "Family: financial protection through the Order’s insurance, still central to its mission.",
          "Service: charity in the community. Fraternity and patriotism were added to charity and unity later."] }
      ],
      practiceTitle: "Tell the story in 60 seconds",
      practiceIntro: "Out loud, standing up, with a timer. Four beats.",
      practice: [
        "Who: Father Michael McGivney, a 29-year-old assistant priest.",
        "Where and when: St. Mary’s parish, New Haven, Connecticut, 1881–1882.",
        "Why: to keep men Catholic and protect families left without a father’s income.",
        "Now: a worldwide brotherhood doing Faith, Family, Community and Life work."],
      timer: 60,
      notes: [{ id: "story", label: "My 60-second version (key words only)", ph: "Who · where/when · why · now" }],
      checklist: ["Read the readings and the dates table", "Told the story aloud in about a minute", "Quiz finished"]
    },
    {
      n: 3, title: "Charity, Unity, Fraternity", minutes: "25–30 min",
      goal: "Understand the three lessons you will hear, the fiber demonstration, and what Knights actually do.",
      takeaways: [
        "Charity comes first and is more than almsgiving: it is a gift of self modeled on Christ’s sacrifice.",
        "Unity: you break a single fiber, then see that many together form a strong cable.",
        "Fraternity: integrity, being a man for others, and carrying one another’s burdens. Patriotism is the fourth principle and belongs to the Fourth Degree."],
      reading: [
        { h: "Charity", p: ["The presenter on Charity raises a crucifix and teaches that charity is not merely a feeling or giving time and money. It is a heart that sees Christ in a neighbor. It is called a duty, not a courtesy, and the source of chivalry."] },
        { h: "Unity", p: [
          "The lesson says unity in purpose and in action comes from shared Catholic faith, begins at home in marriage and family, and is rooted in the unity of the Church.",
          "Then comes the one thing you do with your hands: the Warden gives each candidate a fiber (a piece of string). You break it. The Warden shows a thick cable made of many such fibers and pulls on it three times. There is no trick and nothing to prepare."] },
        { h: "Fraternity", p: [
          "A Knight is described as a man of integrity who takes responsibility and guards those under his care. Brother Knights help each other with prayer, counsel and practical support, and stand in solidarity with their priests.",
          "You will also hear the fraternal greeting “Vivat Jesus!” (May Jesus live!) and the watchword “Tempus Fugit. Memento Mori.” (Time flies. Remember death.), which ties to the duty to protect your family’s future."] },
        { h: "Patriotism, the fourth principle", p: ["Patriotism is the principle of the Fourth Degree, the Exemplification of Patriotism. It is a separate, optional step for Third Degree members who are citizens. It is not part of your ceremony."] },
        { h: "Faith in Action", p: ["The Order groups its recommended programs under Faith, Family, Community and Life. Many councils also run their own local projects."], b: [
          "Faith: Rosary Program, Holy Hour, support for vocations.",
          "Family: Food for Families, Keep Christ in Christmas, Family Prayer Night.",
          "Community: Coats for Kids, Helping Hands, Free Throw Championship.",
          "Life: Ultrasound Initiative, Aid and Support After Pregnancy, Special Olympics."] }
      ],
      practiceTitle: "Principles in your own life",
      practiceIntro: "Make each principle concrete so your promise has content.",
      practice: [
        "Charity: write one specific thing you could do for a neighbor this month.",
        "Unity: name one person in your family or parish you could support or reconnect with.",
        "Fraternity: write one thing you would hope a brother Knight could count on you for.",
        "Pick one Faith in Action program that interests you and add it to your council questions."],
      notes: [
        { id: "charity", label: "Charity: my concrete act", ph: "This month I will…" },
        { id: "unity", label: "Unity: who I will support", ph: "I will reach out to…" },
        { id: "fraternity", label: "Fraternity: what brothers can count on", ph: "They can count on me for…" }],
      checklist: ["Read the five readings", "Filled in all three principle notes", "Picked a program to ask my council about", "Quiz finished"]
    },
    {
      n: 4, title: "Eligibility, process and your promises", minutes: "25–30 min",
      goal: "Know who may join, how admission works, what it costs, and exactly what you promise.",
      takeaways: [
        "Admission: proposer, application, Admission Committee interview, council ballot, then the Exemplification.",
        "You make four promises, each answered “I do.” They are published and they are the heart of the evening.",
        "Insurance is optional. Dues and any initiation fee vary: ask your council for exact amounts."],
      reading: [
        { h: "Who may join", p: [
          "Section 101 of the Laws of the Order: only practical Catholics in union with the Holy See, at least 18 years old. Profession, education, nationality and finances do not matter.",
          "A practical Catholic accepts the Church’s teaching authority on faith and morals, aspires to live by her precepts, and is in good standing. The Order’s guidelines add that he keeps learning his faith and supports his parish and the Church’s works.",
          "The Order’s handbook says that marrying outside the Church, or remarrying after a civil divorce without an annulment, affects eligibility. If anything about your own situation raises a question, talk with your pastor or your proposer privately and early. Those are decisions for your pastor and council."] },
        { h: "The path in", b: [
          "A member invites you and becomes your proposer.",
          "You complete the application (Form 100 or the online join form).",
          "The council’s Admission Committee, seven men appointed by the Grand Knight, interviews you and reports.",
          "The council votes by ballot at a meeting.",
          "You attend the Exemplification and sign the Constitutional Roll.",
          "The Financial Secretary files your paperwork and issues your membership card."] },
        { h: "Online or council membership", p: [
          "Online membership is regularly $30 a year, though promotions or state codes may make the first year free (your council can confirm the current offer). Online members belong to their state division, not a local council. To join a council they transfer through a Form 100, the admission process and the Exemplification. The Order calls council membership the best way to experience the Knights.",
          "The Order’s FAQ page still mentions the “First Degree” in that process. The Exemplification of Charity, Unity and Fraternity is the current ceremony."] },
        { h: "Money", b: [
          "Dues vary by council, state and Supreme assessments. They can be paid before the ceremony or during onboarding.",
          "Councils may lower or eliminate an initiation fee. The Candidate Kit is the council’s cost.",
          "Insurance is optional. Members have the right to buy it, and a Field Agent will contact you."] },
        { h: "The four promises, in plain words", p: ["The presiding officer reads each question. Candidates and all brother Knights present stand, raise the right hand and answer “I do.” In substance you promise:"], ol: [
          "To conduct yourself as a Catholic gentleman, guided by Charity, Unity and Fraternity.",
          "As a practical Catholic, to keep forming yourself in the faith, live by the Church’s precepts and take part in her sacramental life, especially Sunday Mass.",
          "To promote the well-being of your brother Knights and support your council’s mission and activities.",
          "Having reviewed and signed the Constitutional Roll, to obey the laws, rules and lawful authority of the Order."] },
        { h: "The Fourth Degree, later and optional", p: ["After the Exemplification you may later apply to an assembly for the Fourth Degree, the Exemplification of Patriotism. It requires being over 18, a citizen, a Third Degree member in good standing and a practical Catholic. There is no deadline and no pressure to rush."] }
      ],
      practiceTitle: "Examine the promises",
      practiceIntro: "Say each promise to yourself and name one habit that backs it up.",
      practice: [
        "Read each promise once, slowly, then once aloud.",
        "For each, write one concrete habit you already have or will start.",
        "If a promise gives you pause, note the question to ask your pastor, proposer or Grand Knight before Tuesday."],
      notes: [
        { id: "p1", label: "Promise 1: Catholic gentleman, three principles", ph: "My habit…" },
        { id: "p2", label: "Promise 2: faith, precepts, Sunday Mass", ph: "My habit…" },
        { id: "p3", label: "Promise 3: brothers and council", ph: "My habit…" },
        { id: "p4", label: "Promise 4: laws of the Order", ph: "Question or note…" }],
      checklist: ["Read the six readings", "Filled in a habit for each promise", "Noted any question for my pastor or proposer", "Quiz finished"]
    },
    {
      n: 5, title: "The council and the people you will meet", minutes: "20–25 min",
      goal: "Know the council’s officers, who does what on the night, and what comes after.",
      takeaways: [
        "The Grand Knight leads the council. The Financial Secretary handles dues, records and your card. The Warden guides you.",
        "On the night you meet the Financial Secretary, Field Agent, Warden, presenters, a Chaplain or priest, and the Grand Knight.",
        "Afterwards: your card, your first meeting, a committee, and an optional talk about insurance."],
      reading: [
        { h: "How the Order is organized", p: ["Local councils form the base. Councils are grouped in districts, each with a District Deputy who mentors councils. Councils form state councils, and the Supreme Council leads the whole Order from New Haven. The ceremony’s detailed rules say no elements may be added or removed, and the District Deputy corrects deviations."] },
        { h: "Council officers", t: { cols: ["Officer", "Role"], rows: [
          ["Grand Knight", "Chief executive: presides, appoints directors and committees, oversees the ceremonial team"],
          ["Deputy Grand Knight", "Assists and presides if the Grand Knight is absent"],
          ["Chaplain", "A priest who advises spiritually and opens meetings with a message"],
          ["Financial Secretary", "Dues, records, reports and membership cards; has you sign the Constitutional Roll"],
          ["Recorder, Treasurer", "Minutes and correspondence; council funds"],
          ["Advocate", "Parliamentarian; seeks legal help when needed"],
          ["Warden", "Council property, sets up the chamber, guards the door, guides candidates"],
          ["Lecturer", "Good of the Order programs and reflections"],
          ["Trustees", "Oversee council finances and audits"],
          ["From July 2027", "For the 2027–2028 fraternal year, councils elect one Trustee, and the Lecturer is no longer a required office, though a council may still appoint one. The Membership, Program and Evangelization & Faith Formation Directors are appointed, and the Financial Secretary is elected each year."]] } },
        { h: "Who you will meet on the night", b: [
          "Financial Secretary and Field Agent: greet you, register you, assist with the Roll.",
          "Warden: escorts you to your seat and later forward.",
          "Presiding Officer: the master of ceremonies.",
          "Chaplain or another priest: leads the prayers (if none, the presiding officer does).",
          "Three presenters: the lessons on Charity, Unity and Fraternity.",
          "Investing Officer: preferably the Grand Knight, accompanied by the highest-ranking officer present, who presents the rosary and pin."] },
        { h: "Council meetings", p: ["Meetings are business meetings with a Chaplain’s message and a Good of the Order segment. The Warden checks membership cards at the door. Meetings are traditionally open to members, with guests only on approval. Schedules, places, and customs vary by council, so ask."] },
        { h: "After the ceremony", b: [
          "The Financial Secretary delivers your card. New members’ cards can take a little time because there is no member number yet.",
          "He submits your Form 100 to the Supreme Council and makes sure you receive council communications.",
          "The Field Agent will make an appointment with you about benefits. Buying insurance is optional.",
          "Your proposer is encouraged to accompany you to the Exemplification and your first meeting."] }
      ],
      practiceTitle: "Introduce yourself",
      practiceIntro: "You will be meeting many men in one evening. Have a 20-second introduction ready.",
      practice: [
        "Write your name, your parish and one fact about your family or work.",
        "Add who invited you and one thing you hope to do with the council.",
        "Say it aloud three times, then shake an imaginary hand."],
      timer: 20,
      notes: [{ id: "intro", label: "My 20-second introduction", ph: "I’m Eric… my parish is… I was invited by…" }],
      checklist: ["Read the readings and officers table", "Wrote and said my introduction aloud", "Looked back at the Faith in Action program I picked on Day 3", "Quiz finished"]
    },
    {
      n: 6, title: "Review and mock walkthrough", minutes: "30 min",
      goal: "Pull everything together and rehearse the whole evening step by step.",
      takeaways: [
        "Run the mock walkthrough aloud: standing, hand raised, answering “I do.”",
        "Have the Sign of the Cross, Our Father, Hail Mary and Glory Be ready.",
        "Take the 10-question mixed quiz and note your weakest topic for the next cycle."],
      reading: [
        { h: "Core facts at a glance", t: { cols: ["Topic", "Answer"], rows: [
          ["Founded", "New Haven, CT; incorporated Mar. 29, 1882"],
          ["Founder", "Father Michael McGivney, Blessed since 2020"],
          ["Join requirements", "Man 18+, practical Catholic"],
          ["Ceremony", "About 30 minutes, three lessons, four promises"],
          ["You sign", "The Constitutional Roll"],
          ["You say", "“I do” four times, right hand raised"],
          ["You receive", "Rosary, lapel pin, prayer card"],
          ["You become", "A Third Degree member"],
          ["Greeting", "Vivat Jesus! (May Jesus live!)"],
          ["Fourth principle", "Patriotism (Fourth Degree, later)"]] } },
        { h: "Prayers to have ready", prayers: true, p: ["You are not required to recite anything, but the evening begins and ends in prayer and you will be handed a rosary. Tap a prayer to open it."] },
        { h: "The rosary in one minute", ol: [
          "Sign of the Cross, then the Apostles’ Creed on the crucifix.",
          "One Our Father, three Hail Marys, one Glory Be.",
          "Five decades: announce the mystery, one Our Father, ten Hail Marys, one Glory Be.",
          "Close with the Hail Holy Queen. Your candidate kit includes a “How to Pray the Rosary” card."] }
      ],
      practiceTitle: "Mock walkthrough",
      practiceIntro: "Open the walkthrough and do each action physically: stand when it says stand, raise your hand, say the words aloud.",
      practice: [
        "Run the walkthrough from stage 1 to stage 15 in one sitting.",
        "Say “I do” four times aloud with your right hand up.",
        "Say the Sign of the Cross and one Hail Mary.",
        "Say your introduction aloud once more.",
        "Note the topic you missed most on the quiz."],
      mock: true,
      notes: [{ id: "weak", label: "My weakest topic this cycle", ph: "Next cycle I will review…" }],
      checklist: ["Read the facts table and prayers", "Completed the mock walkthrough start to finish", "Said “I do” four times with my hand raised", "Practiced the prayers aloud", "Wrote my weakest topic", "Quiz finished"]
    },
    {
      n: 7, title: "Exemplification day", minutes: "20 min, then the evening",
      goal: "Arrive calm and prepared, follow the evening, and know what to do afterwards.",
      takeaways: [
        "The script gives you nothing to recite: follow the Warden, answer “I do,” and enjoy it.",
        "Dress neatly, arrive early, silence your phone, bring what your council asked for.",
        "Afterwards: thank the team, ask about your card and first meeting, and stay for the reception."],
      reading: [
        { h: "Shape of the day", t: { cols: ["When", "What to do"], rows: [
          ["Morning", "Normal routine; a short prayer; skim the Night-of card once"],
          ["Afternoon", "Lay out your clothes and paperwork; confirm time, place and ride"],
          ["Before leaving", "Eat lightly, silence your phone, check the day checklist"],
          ["Arrival", "Suggested: 30–45 minutes early, or whatever your council told you"],
          ["Ceremony", "About 30 minutes; do exactly what the Warden and presiding officer indicate"],
          ["After", "Reception or meal with the council, brief congratulations"]] } },
        { h: "Before you go", b: [
          "Dress: suit and tie, or a collared dress shirt with dress pants, is what the Order suggests. No one is turned away over attire.",
          "Bring: your phone (silent), any paperwork or dues your council asked for, your proposer’s number, and guests if your council welcomes them.",
          "Know your time and place: fill them in on the Night-of tab.",
          "Think of one personal intention for the silent moment in the closing prayer."] },
        { h: "Arrival and check-in", p: ["The Financial Secretary and Field Agent greet you. You review the promises and sign the Constitutional Roll, with time to settle. Your family is seated in the chamber or pews. The Warden then escorts you to your reserved seat at the front."] },
        { h: "How to conduct yourself", b: [
          "Listen attentively and sit up. The team has rehearsed and wants you comfortable.",
          "Stand when invited. If in a church, bow or genuflect as you normally would.",
          "Raise your right hand and answer each promise clearly with “I do.”",
          "If you miss a cue, watch the Warden and the men beside you. The team leads every step.",
          "Phones stay away. Ask before photographing; many councils invite photos afterwards."] },
        { h: "Right after", b: [
          "Applause, closing remarks from the Grand Knight and the highest-ranking officer, and often a reception.",
          "Thank the team, your proposer and the Chaplain.",
          "Ask the Financial Secretary about your card, your Form 100 and when the next meeting is.",
          "Greet the Field Agent. He may follow up about optional insurance."] },
        { h: "In the days after", b: [
          "Attend your first council meeting and ask which committee needs help.",
          "Keep your rosary with you and pray it when you can.",
          "Keep your promise to Sunday Mass and make it a habit.",
          "Send your proposer a thank-you."] }
      ],
      practiceTitle: "Night-of rehearsal",
      practiceIntro: "On practice cycles treat today as a dress rehearsal. On Dec. 15, do these for real.",
      practice: [
        "Open the Night-of tab and fill in the start time, address, your proposer and your arrival time.",
        "Read the card aloud once, start to finish.",
        "Lay out clothes and anything your council asked you to bring.",
        "Write your silent intention below and say a quiet prayer."],
      notes: [{ id: "intention", label: "My silent intention for the closing prayer", ph: "A private note to myself" }],
      checklist: ["Read the day readings", "Filled in the Night-of card", "Laid out clothes and paperwork", "Phone silenced and ride confirmed", "Said a prayer and chose my intention", "Quiz finished"]
    }
  ];

  const PRAYERS = [
    ["Sign of the Cross", "In the name of the Father, and of the Son, and of the Holy Spirit. Amen."],
    ["Our Father", "Our Father, who art in heaven, hallowed be thy name; thy kingdom come; thy will be done on earth as it is in heaven. Give us this day our daily bread, and forgive us our trespasses, as we forgive those who trespass against us; and lead us not into temptation, but deliver us from evil. Amen."],
    ["Hail Mary", "Hail Mary, full of grace, the Lord is with thee; blessed art thou among women, and blessed is the fruit of thy womb, Jesus. Holy Mary, Mother of God, pray for us sinners, now and at the hour of our death. Amen."],
    ["Glory Be", "Glory be to the Father, and to the Son, and to the Holy Spirit, as it was in the beginning, is now, and ever shall be, world without end. Amen."],
    ["The closing prayer", "The closing prayer is the Order’s prayer for Blessed Michael McGivney, printed on the card you will be given. The leader reads it; you follow along, and there is a pause to offer a silent personal intention. Decide yours ahead of time."]
  ];

  const MOCK = [
    { t: "Arrive and greeting", h: "The Financial Secretary and Field Agent welcome you and your guests.", y: "Introduce yourself, shake hands, hand over any paperwork or dues.", pose: "walk" },
    { t: "Review the promises and sign the Roll", h: "Candidates review the promises with the team and examine the Constitutional Roll.", y: "Read the Roll, ask any question, then sign.", pose: "sign" },
    { t: "Taken to your seat", h: "The Warden escorts you to reserved seats at the front, facing the presenters.", y: "Follow the Warden. Family sits behind you.", pose: "walk" },
    { t: "Opening prayer", h: "The presiding officer welcomes everyone; the priest or a council member leads the opening prayer.", y: "Stand. Make the Sign of the Cross. Say Amen.", pose: "stand" },
    { t: "Welcome and the founding story", h: "A short history of the Order and Father McGivney. By being present you affirm what practical Catholic means.", y: "Sit and listen.", pose: "sit" },
    { t: "Lesson on Charity", h: "The presenter raises a crucifix and teaches that charity is a gift of self.", y: "Listen. Nothing to say.", pose: "sit" },
    { t: "Lesson on Unity and the fiber", h: "After the lesson, the Warden hands each candidate a fiber.", y: "Stand and turn as asked, break the fiber, sit, and watch the cable.", pose: "stand" },
    { t: "Lesson on Fraternity", h: "Integrity, brotherhood, and the fraternal greeting and watchword of the Order.", y: "Listen. Notice “Vivat Jesus!”", pose: "sit" },
    { t: "The promises", h: "The presiding officer reads four promises. All Knights present answer with you.", y: "Stand, raise your right hand, answer “I do” four times, then lower your hand and sit.", pose: "hand" },
    { t: "Talk on the rosary", h: "The presenter lifts a rosary and asks Mary’s protection for the Knights’ work.", y: "Listen quietly.", pose: "sit" },
    { t: "Investiture", h: "The Warden brings candidates forward. In a church the team bows to the altar. The investing officers give each a rosary and a lapel pin.", y: "Hands joined, turn to face the audience. Receive the rosary and pin.", pose: "stand" },
    { t: "Welcome as Third Degree members", h: "The presiding officer welcomes you with all the rights and privileges of the Order.", y: "Pocket the rosary and return to your seat with the Warden.", pose: "walk" },
    { t: "Closing prayer and blessing", h: "Prayer for Blessed Michael McGivney from the card; a priest gives a blessing if present.", y: "Stand, pray along, offer your silent intention.", pose: "stand" },
    { t: "Applause and closing remarks", h: "The Grand Knight and the highest-ranking officer congratulate you briefly.", y: "Smile and listen.", pose: "sit" },
    { t: "Reception and paperwork", h: "The council hosts everyone. The Financial Secretary follows up on your card.", y: "Thank people, ask your questions and take photos.", pose: "walk" }
  ];

  const GLOSSARY = [
    ["Admission Committee", "A council committee of seven men appointed by the Grand Knight. It interviews applicants and reports before the council votes."],
    ["Advocate", "The council officer who serves as parliamentarian."],
    ["Assembly", "The local unit of the Fourth Degree, led by a Faithful Navigator."],
    ["Baldric", "The ceremonial sash with the Order’s emblem, worn by team members at the Exemplification."],
    ["Blessed Michael McGivney", "The Order’s founder, beatified Oct. 31, 2020. Feast day Aug. 13."],
    ["Candidate Kit", "The pack for each new member: rosary, lapel pin, rosary card, McGivney prayer card, booklet and an award card."],
    ["Chaplain", "A priest who is the council’s spiritual adviser."],
    ["Charity", "The first principle of the Order. A sincere gift of self modeled on Christ."],
    ["Constitutional Roll", "The document candidates review and sign before the ceremony."],
    ["Council", "The local unit of the Knights of Columbus, usually based in a parish."],
    ["Deputy Grand Knight", "The council’s second officer, who assists the Grand Knight."],
    ["District Deputy", "The officer who mentors the councils in a district and helps ensure ceremonies follow the approved script."],
    ["Exemplification", "The Order’s word for a ceremony in which a candidate is formally admitted."],
    ["Faith in Action", "The Order’s program banner: Faith, Family, Community and Life."],
    ["Field Agent", "The Order’s local insurance and benefits representative. He meets and greets candidates."],
    ["Financial Secretary", "Collects dues, keeps records, files reports and issues membership cards."],
    ["Form 100", "The membership form for new members, transfers and data changes."],
    ["Fourth Degree", "The optional Exemplification of Patriotism. Members are called Sir Knights."],
    ["Fraternity", "The third principle: integrity, being a man for others and supporting brothers."],
    ["Founder’s Day", "March 29, recalling the Order’s 1882 incorporation."],
    ["Good of the Order", "The part of a council meeting devoted to education, reflection or fellowship."],
    ["Grand Knight", "The council’s chief officer who presides over meetings."],
    ["Investing Officer", "The officer, preferably the Grand Knight, who gives each candidate a rosary and pin."],
    ["Lecturer", "The officer who leads Good of the Order programs. From July 2027, an optional appointment."],
    ["Online Member", "A member who joined online and belongs to a state division until he transfers to a local council."],
    ["Patriotism", "The fourth principle, associated with the Fourth Degree."],
    ["Practical Catholic", "A Catholic who accepts the Church’s teaching authority, aspires to live by her precepts and is in good standing."],
    ["Presiding Officer", "The master of ceremonies of the Exemplification."],
    ["Proposer", "The member who invites you and supports your application."],
    ["Sir Knight", "The title for Fourth Degree members."],
    ["Supreme Council", "The governing body of the Order, based in New Haven."],
    ["Tempus Fugit. Memento Mori.", "Latin watchword: Time flies. Remember death."],
    ["Third Degree member", "What you become at the end of the Exemplification."],
    ["Unity", "The second principle. The fiber and cable demonstration teaches it."],
    ["Vivat Jesus!", "The fraternal greeting: May Jesus live!"],
    ["Warden", "The officer who guides candidates and checks cards at the door."]
  ];

  const ASK = [
    { h: "The evening", q: [
      "What time should I arrive, and what time does the ceremony start?",
      "What is the exact address, entrance and parking?",
      "Is it in the church, a hall or the council chamber?",
      "May my family or friends attend, and where do they sit?",
      "Is there a reception or meal afterwards, and is there a cost?",
      "What should I wear? (The Order suggests a suit and tie, or a collared shirt with dress pants.)"] },
    { h: "Paperwork and money", q: [
      "Has my application cleared the Admission Committee and the council vote?",
      "What are the dues and any initiation fee, and when and how do I pay?",
      "Is any form (Form 100) still outstanding on my side?",
      "When will I get my membership card?",
      "Who is my Field Agent, and is insurance something I may discuss later?"] },
    { h: "After you join", q: [
      "When and where is the next council meeting?",
      "Which committees or programs need help?",
      "Is there a mentor or my proposer to sit with me at the first meeting?",
      "Are there local customs I should know about?"] }
  ];

  const SOURCES = [
    ["Video: Exemplification of Charity, Unity and Fraternity (the Order’s own video, from kofc.org Fraternal Operations)", "kofc.org", "https://players.brightcove.net/802593642001/BF7mrlFFAd_default/index.html?videoId=6149067799001"],
    ["FAQ: Exemplification of Charity, Unity and Fraternity (Ceremonials Dept.)", "kofc.org", "https://files.kofc.org/download/assets/FAQ+Exemplification+Of+Charity+Unity+And+Fraternity+9-3-2020.pdf/93fd6682bbff11f0b320c26c190718e2"],
    ["Application process FAQ", "kofc.org", "https://www.kofc.org/who-we-are/frequently-asked-questions/"],
    ["Our Founder: Blessed Michael McGivney", "kofc.org", "https://www.kofc.org/who-we-are/our-founder/"],
    ["Our History", "kofc.org", "https://www.kofc.org/en/who-we-are/our-history/index.html"],
    ["Faith in Action programs", "kofc.org", "https://www.kofc.org/what-we-do/programs/"],
    ["Council officer roles and responsibilities", "kofc.org", "https://www.kofc.org/resources/college-councils/resources/council-officer-roles/"],
    ["Who’s who in your council", "kofc.org", "https://www.kofc.org/en/news-room/knightline/special-edition/week-of-july-27/whos-who-in-your-council.html"],
    ["Fraternal Excellence Guide (officer duties)", "kofc.org", "https://files.kofc.org/download/assets/Fraternal+Excellence+Guide+2025/0f957ba8932a11f0bf6e9a7a904fa67f"],
    ["Chaplain’s Handbook (qualifications for membership)", "kofc.org", "https://files.kofc.org/download/assets/Chaplains+Handbook/b8379d5aa61b11f0bf6ed6ae616db90f"],
    ["Laws and Rules Governing the Fourth Degree", "kofc.org", "https://files.kofc.org/download/assets/Laws+And+Rules+Governing+The+Fourth+Degree/9bfd6a90adf811f0a4d542598250f84a"],
    ["Exemplification script, item 10991 (North Carolina State Council copy)", "kofcnc.org", "https://www.kofcnc.org/Programs/Ceremonials/10991-exemplification-of-charity-unity-and-fraternity.pdf"],
    ["New combined exemplification (California State Council)", "californiaknights.org", "https://www.californiaknights.org/new-combined-exemplification/"],
    ["Growth Handbook 2025–2027: admission committee and proposer steps (Ohio State Council)", "kofcohio.org", "https://kofcohio.org/wp-content/uploads/2025/07/2025-2027_Growth_Handbook.pdf"],
    ["A Grand Knight’s informal description of the ceremony (Reddit; unofficial)", "reddit.com", "https://www.reddit.com/r/knightsofcolumbus/comments/1hunp6m/first_exemplification/"]
  ];

  // date in YYYY-MM-DD local
  const SCHEDULE = [
    ["2026-12-08", "Tue Dec 8", "Research and setup", "Message your proposer the council questions"],
    ["2026-12-09", "Wed Dec 9", "Cycle 1 · Days 1–4", "Go slow; read every card"],
    ["2026-12-10", "Thu Dec 10", "Cycle 1 · Days 5–7", "Day 7 is a rehearsal this time"],
    ["2026-12-11", "Fri Dec 11", "Cycle 2 · all 7 days", "Quizzes reshuffle; aim for 80% or better. Fill in the Night-of card"],
    ["2026-12-12", "Sat Dec 12", "Cycle 3 · quick pass", "Skim readings, retake every quiz"],
    ["2026-12-13", "Sun Dec 13", "Mass + mock walkthrough", "Run Day 6’s walkthrough aloud"],
    ["2026-12-14", "Mon Dec 14", "Night-of card aloud", "Lay out clothes; confirm time and place"],
    ["2026-12-15", "Tue Dec 15", "Exemplification", "Day 7 for real, in the evening"]
  ];

  const NIGHT_FIELDS = [
    { id: "n_time", label: "Arrive by / ceremony starts", ph: "e.g. arrive 6:15, start 7:00" },
    { id: "n_place", label: "Address, door and parking", ph: "Church or hall, entrance, parking" },
    { id: "n_prop", label: "Proposer and phone", ph: "Name and number" },
    { id: "n_other", label: "Other things my council asked me to bring or do", ph: "Forms, dues, guests…" }
  ];

  const CARD = [
    ["Wear", "Suit and tie, or a collared dress shirt with dress pants"],
    ["Bring", "Phone on silent, paperwork or dues your council asked for, your proposer’s number"],
    ["First", "Be greeted, review the promises, sign the Constitutional Roll"],
    ["Sit", "Where the Warden places you, at the front"],
    ["Stand", "For the prayers, the fiber, and the promises"],
    ["Hands", "Break one fiber during Unity; raise your right hand for the promises"],
    ["Say", "“I do” four times, clearly"],
    ["Receive", "A rosary and a lapel pin, hands joined, facing the audience"],
    ["Pray", "Join the closing prayer from the card, with a silent personal intention"],
    ["After", "Thank the team, ask about your card and first meeting, stay for the reception"]
  ];

  const PROMISES = [
    "Catholic gentleman, guided by Charity, Unity and Fraternity",
    "Practical Catholic: form your faith, live the precepts, sacraments, Sunday Mass",
    "Promote your brother Knights and support your council",
    "Obey the laws, rules and lawful authority of the Order"
  ];

  window.KOC = { BANKS, DAYS, PRAYERS, MOCK, GLOSSARY, ASK, SOURCES, SCHEDULE, NIGHT_FIELDS, CARD, PROMISES, CEREMONY: "2026-12-15" };
})();
