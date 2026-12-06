export type GuideSection = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  steps?: { title: string; detail: string }[];
  callout?: { title: string; text: string };
};

export type GuideArticle = {
  slug: string;
  title: string;
  description: string;
  category: string;
  readingTime: string;
  intro: string;
  sections: GuideSection[];
  sources?: { label: string; href: string }[];
};

export const articles: GuideArticle[] = [
  {
    slug: 'high-school-university-profile-grade-by-grade',
    title: 'How to Build a Strong University Application Profile in High School',
    description:
      'A practical, grade-by-grade guide for Canadian students: choose a direction, build meaningful experiences, and turn your progress into a clear university application story.',
    category: 'High school planning',
    readingTime: '9 min read',
    intro:
      'A strong university profile is not a contest to collect the most clubs, awards, and leadership titles. It is a record of how your interests developed, what you did with them, and what you learned along the way. You do not need your whole future figured out in Grade 9. You do need a way to make thoughtful decisions as you go.',
    sections: [
      {
        heading: 'Start with a direction, not a job title',
        paragraphs: [
          'Students often feel pressured to choose a career before they have had enough experience to know what they like. Start one level broader. What problems, subjects, or kinds of work hold your attention? A student who likes biology and explaining ideas might explore public health, science communication, or lab work before deciding on a specific career.',
          'Write down three lists: topics you return to voluntarily, skills you enjoy using, and problems you care about. Look for overlaps. Treat the result as a working hypothesis, not a permanent label. Your profile becomes more coherent when your next choices have a reason, even if that reason changes later.',
        ],
        callout: {
          title: 'A useful test',
          text: 'Can you explain why this activity, course, or project made sense as your next step? If you can, you are building a direction. You do not need to claim it was part of a perfect master plan.',
        },
      },
      {
        heading: 'A realistic plan for each grade',
        paragraphs: [
          'There is no single ideal timeline. A student who finds a focus in Grade 12 can still make strong choices; someone who starts early has more room to explore and revise. Use the grade-by-grade outline as a menu, not a checklist you must complete in full.',
        ],
        steps: [
          { title: 'Grades 9–10: explore and build reliable habits', detail: 'Try a few different settings: a school activity, a community commitment, a creative project, or a subject-specific challenge. Notice what you want to keep doing after the novelty wears off. Build a manageable weekly routine and learn to follow through on small commitments.' },
          { title: 'Grade 11: choose a few priorities and deepen them', detail: 'Keep the experiences that fit your interests, take on responsibility where you can contribute, and make room for one substantial project or initiative. Check prerequisites and explore possible programs, but leave space for your interests to develop.' },
          { title: 'Grade 12: connect your work to applications', detail: 'Research program requirements and deadlines from official sources. Identify experiences that help answer each application question, prepare accurate examples, and protect time for coursework and application writing. Focus on what is still actionable instead of trying to recreate earlier years.' },
        ],
      },
      {
        heading: 'Build depth with the “notice, choose, contribute, reflect” loop',
        paragraphs: [
          'Depth does not mean staying in one activity forever. It means learning from what you try and making a deliberate next move. After each term, notice what energized you and what you actually contributed. Choose one useful next step, contribute something others can point to, then reflect on what changed.',
          'For example, joining an environmental club is a start, not the whole story. You might discover that students want clearer recycling instructions, test a better signage system, track whether contamination falls, and explain what you would change next time. The value is in the action and learning, not in making an ordinary task sound grand.',
        ],
        bullets: [
          'What did I take responsibility for, specifically?',
          'Who benefited from the work, and how do I know?',
          'What skill or judgment did I develop through doing it?',
          'What would I improve if I continued for another term?',
        ],
      },
      {
        heading: 'Choose fewer commitments you can sustain',
        paragraphs: [
          'A crowded schedule can make it harder to do thoughtful work, keep grades steady, and recover from setbacks. Before adding an activity, write down its actual weekly hours, commute, busy periods, and responsibilities. Then compare the real cost with what you hope to learn or contribute.',
          'You do not have to be a club executive to show initiative. A dependable member who improves one process may have more to say than a title-holder who cannot describe their contribution. Keep a simple activity log with dates, hours, tasks, outcomes, and one lesson. This makes future applications more accurate and much less stressful.',
        ],
        callout: {
          title: 'The application story is a result of the work',
          text: 'Do the activity because it is useful or meaningful to you. Later, describe it clearly. Do not invent a “theme,” impact number, or leadership role to make the activity look more impressive.',
        },
      },
      {
        heading: 'A one-page profile review you can do this week',
        steps: [
          { title: 'List your current commitments', detail: 'Include courses, family responsibilities, paid work, caregiving, commuting, and activities. Your time context matters.' },
          { title: 'Mark what you want to continue', detail: 'For each activity, note whether you enjoy it, are learning, are contributing, or have a reason to finish.' },
          { title: 'Pick one next move', detail: 'Choose a small experiment for the next four weeks: talk to someone in a field, make a first prototype, attend a meeting, or research program prerequisites.' },
          { title: 'Set a review date', detail: 'At the end of the month, decide what to keep, change, or stop. A plan is useful when it can respond to evidence.' },
        ],
      },
    ],
  },
  {
    slug: 'how-to-find-research-opportunities-high-school',
    title: 'How High School Students Can Find Research Opportunities',
    description:
      'A step-by-step guide to exploring research in high school, finding realistic mentors, writing thoughtful outreach emails, and building an independent project if a lab role is not available.',
    category: 'Research and projects',
    readingTime: '10 min read',
    intro:
      'Research experience can be valuable, but a formal university lab placement is not the only meaningful route—and it is not available to every student. The strongest first step is to learn how a field asks questions, then find a safe, realistic way to contribute or investigate one yourself.',
    sections: [
      {
        heading: 'Understand what counts as research',
        paragraphs: [
          'Research is a structured attempt to answer a question using evidence. It can happen in a university lab, a community organization, a school project, a public dataset, or a careful literature review. The setting matters less than whether the question is clear, the method is appropriate, and the conclusions match the evidence.',
          'A student interested in urban heat, for example, might map shade and surface temperatures around their neighbourhood using a documented method. A student interested in public health could compare how local organizations communicate prevention information. These projects are not substitutes for specialist lab work, but they can teach research habits without requiring access to restricted equipment or private data.',
        ],
      },
      {
        heading: 'Find people whose work genuinely connects to your question',
        paragraphs: [
          'Begin with a question you can explain in one sentence. Then search university department pages, faculty profiles, research group websites, public talks, and community organizations. Read enough to understand what the person studies. Do not send the same generic message to dozens of people.',
        ],
        bullets: [
          'Look for a specific connection between your question and one part of their work.',
          'Check whether they publish student opportunities or have a contact process.',
          'Ask a teacher, librarian, counsellor, or program coordinator for a warm introduction when appropriate.',
          'Consider local nonprofits, science outreach programs, municipal projects, and university summer programs alongside individual professors.',
        ],
        callout: {
          title: 'Set expectations carefully',
          text: 'Many research settings cannot supervise minors or offer unpaid placements. A polite “no” or no reply is common and is not a judgment of your potential.',
        },
      },
      {
        heading: 'Write a short, specific outreach email',
        paragraphs: [
          'The purpose of a first email is to show that you did your homework and make one reasonable request. Keep it brief, accurate, and easy to answer. Never claim experience you do not have, attach a long essay, or imply that someone owes you a role.',
        ],
        steps: [
          { title: 'Subject', detail: 'High school student interested in your work on [specific topic]' },
          { title: 'Opening', detail: 'Introduce yourself, your grade, school region, and the question or field you are exploring.' },
          { title: 'Connection', detail: 'Name one paper, project, talk, or lab topic you read about and say what interested you.' },
          { title: 'Small ask', detail: 'Ask whether they could suggest a safe way to learn more, recommend a reading, or point you toward a student program. If asking about volunteering, state your availability and understand that supervision rules may prevent it.' },
          { title: 'Close', detail: 'Thank them, include your name, and keep any attachment to a one-page resume only if it is relevant.' },
        ],
      },
      {
        heading: 'A sample email you can adapt',
        paragraphs: [
          'Subject: High school student interested in your work on urban water quality',
          'Hello Dr. Lee, I am a Grade 10 student in Toronto exploring how road salt affects nearby streams. I read your department page about freshwater monitoring, especially the section on seasonal sampling. I am not looking for access to restricted lab space, but I would be grateful for one or two suggestions for a beginner-friendly resource or a public project where a student could learn more. Thank you for your time. Best, Maya',
          'Adapt the details so they are true for you. If you follow up, wait at least a week, send one polite reminder, and then move on. Avoid repeatedly messaging someone who has not responded.',
        ],
        callout: {
          title: 'Protect your safety and privacy',
          text: 'Involve a parent or trusted adult before meeting anyone, sharing personal information, or agreeing to a placement. Follow school and organization rules, and never enter a lab or collect sensitive data without appropriate supervision and permission.',
        },
      },
      {
        heading: 'If you cannot get a placement, build a small independent study',
        steps: [
          { title: 'Make the question narrow', detail: 'Replace “How does pollution affect people?” with a question you can investigate using available, ethical evidence.' },
          { title: 'Choose a method before collecting information', detail: 'Decide what you will compare, what data you need, and what would count as a limitation.' },
          { title: 'Use public, trustworthy sources', detail: 'Prefer government datasets, peer-reviewed summaries, and established research organizations. Cite what you use.' },
          { title: 'Show the process', detail: 'Keep a dated research log, record changes to your method, and present results with uncertainty rather than overstating conclusions.' },
          { title: 'Ask for feedback', detail: 'A teacher, librarian, or knowledgeable mentor can help you catch gaps in logic without doing the work for you.' },
        ],
      },
    ],
  },
  {
    slug: 'canadian-scholarship-planning-guide-high-school',
    title: 'A Practical Scholarship Planning Guide for Canadian High School Students',
    description:
      'Learn how to find scholarships in Canada, assess eligibility, build a manageable calendar, and prepare stronger applications without relying on one giant scholarship list.',
    category: 'Scholarships',
    readingTime: '9 min read',
    intro:
      'Scholarship planning is easier when you treat it as a steady search-and-prepare process, not a last-minute hunt for free money. Awards differ widely: some recognize academic achievement, some community contribution or a particular background, and others are tied to a school, program, employer, or local organization.',
    sections: [
      {
        heading: 'Search in layers instead of chasing every award',
        paragraphs: [
          'Start close to home and expand outward. Local awards may have smaller applicant pools and eligibility rules that fit your circumstances. A broad national search can still be useful, but a long list is only valuable if you can identify awards you are actually eligible for and prepare each application well.',
        ],
        steps: [
          { title: 'Your high school', detail: 'Ask guidance staff about school-nominated awards, community awards, and the timing of internal deadlines.' },
          { title: 'Your community', detail: 'Check libraries, municipalities, service clubs, cultural organizations, unions, faith communities, and employers where you or a parent works.' },
          { title: 'Your target institutions', detail: 'Use the official financial-aid and award pages for each university or college. Confirm whether awards require a separate application or are considered automatically.' },
          { title: 'Trusted scholarship databases', detail: 'Use databases as discovery tools, then verify every deadline and requirement on the sponsor’s official page.' },
        ],
      },
      {
        heading: 'Build a simple eligibility filter',
        paragraphs: [
          'Before drafting an essay, check the rules. Record the award amount, eligible grade or program, citizenship or residency requirements, academic conditions, community criteria, required documents, deadline, and how the award is paid. A scholarship that sounds relevant may still be limited to a specific region, school, or course of study.',
        ],
        bullets: [
          'Eligible now? Confirm your grade, school, region, and intended program fit the published rules.',
          'Can you meet every requirement by the deadline? Include transcripts, references, and nomination steps.',
          'Is the award legitimate? Do not pay an application fee or share sensitive financial details with an unverified organization.',
          'Is the effort proportionate? Prioritize applications where your real experience connects clearly to what the sponsor values.',
        ],
      },
      {
        heading: 'Create a scholarship calendar that prevents deadline surprises',
        paragraphs: [
          'Use one spreadsheet or calendar. Add the official deadline first, then set your own earlier dates for requesting references, gathering documents, drafting, and final review. If a deadline says “postmarked by” or uses a time zone, preserve that exact detail in your notes and re-check it on the sponsor’s site.',
        ],
        steps: [
          { title: 'At the beginning of each term', detail: 'Search for new awards and remove expired or ineligible entries.' },
          { title: 'Four to six weeks before a major deadline', detail: 'Confirm requirements and approach references with a concise request and adequate lead time.' },
          { title: 'Two weeks before', detail: 'Complete a full draft and check that every prompt has been answered directly.' },
          { title: 'Before submission', detail: 'Check file formats, word limits, names, dates, and confirmation emails. Save a copy of what you submitted.' },
        ],
      },
      {
        heading: 'Write essays that answer the award’s actual question',
        paragraphs: [
          'A strong scholarship essay is specific and honest. Identify what the sponsor is trying to recognize, choose one or two experiences that demonstrate it, and explain what you did and learned. Do not try to make every story sound life-changing. A small, sustained contribution described clearly is more credible than an inflated claim.',
          'For a leadership prompt, explain the situation, your responsibility, the decisions you made, and what changed. For a financial-need prompt, follow the sponsor’s instructions and share only the information requested through its secure process. For a future-goal prompt, connect the goal to steps you have already taken and a realistic next step.',
        ],
        callout: {
          title: 'A useful final edit',
          text: 'Underline the words in the prompt that tell you what to do: describe, explain, demonstrate, reflect, or outline. Then check that your draft does that task—not just that it mentions the topic.',
        },
      },
      {
        heading: 'Ask references in a way that helps them support you',
        paragraphs: [
          'Choose a person who has seen the qualities the award asks about. Give them the award description, deadline, submission instructions, and a short reminder of your work together. Ask whether they can provide a supportive reference, not merely whether they are willing to write something. Thank them and tell them the outcome when you hear back.',
          'Track applications after submission. Note confirmation, follow-up dates, award conditions, and whether the sponsor requires you to accept by a certain date. Never pay a fee to “unlock” a prize you were told you won, and independently verify any unexpected award notification.',
        ],
      },
    ],
    sources: [
      { label: 'Government of Canada: Student grants and loans', href: 'https://www.canada.ca/en/services/benefits/education/student-aid.html' },
    ],
  },
  {
    slug: 'extracurriculars-university-applications-depth-over-quantity',
    title: 'Extracurriculars for University Applications: Depth Over Quantity',
    description:
      'A practical framework for choosing extracurricular activities, showing real contribution, and describing your impact without collecting titles or exaggerating results.',
    category: 'Activities and profile building',
    readingTime: '8 min read',
    intro:
      'There is no magic number of extracurriculars that guarantees a strong application. Requirements vary by program, and many Canadian programs focus heavily on academic prerequisites and grades. Where activities are considered, the useful question is not “How many can I list?” but “What can I explain truthfully about how I used my time?”',
    sections: [
      {
        heading: 'Check what your target programs actually ask for',
        paragraphs: [
          'Some programs ask for supplementary applications, portfolios, interviews, or activity descriptions; others do not. Requirements can change by institution and year. Start with the official program admissions page and make a table of what each program evaluates. This keeps you from spending months optimizing for a requirement that does not exist.',
          'When an application asks about activities, follow its exact instructions and word limits. A short answer should not become a general autobiography. It should make it easy for a reader to understand your role, choices, and learning.',
        ],
      },
      {
        heading: 'Use the role, action, evidence, reflection framework',
        paragraphs: [
          'For each experience, capture four things while you still remember the details. This gives you material for activity lists, interviews, scholarship essays, and recommendation requests.',
        ],
        steps: [
          { title: 'Role', detail: 'What were you responsible for? Include the ordinary work, not just the title.' },
          { title: 'Action', detail: 'What did you personally do, decide, build, organize, teach, or improve?' },
          { title: 'Evidence', detail: 'What changed or was completed? Use numbers only when you tracked them and can explain how.' },
          { title: 'Reflection', detail: 'What did the experience teach you about the work, other people, or your next step?' },
        ],
        callout: {
          title: 'Example',
          text: 'Instead of “Led a successful tutoring initiative,” say what you actually did: “Scheduled weekly peer math sessions for eight students, gathered topics before each session, and adjusted review materials after noticing the same algebra errors.” Specificity is more convincing than a grand adjective.',
        },
      },
      {
        heading: 'Choose activities with a reason you can explain',
        paragraphs: [
          'A balanced profile does not mean joining one activity in every category. It means making choices that fit your interests, responsibilities, and available time. A student with a part-time job or family caregiving may have fewer formal clubs but still develop responsibility, communication, and persistence.',
        ],
        bullets: [
          'Keep activities where you are learning, contributing, or building a relationship with a community.',
          'Try a new activity when it answers a real question about your interests—not just because it sounds prestigious.',
          'Take on more responsibility when you can do it well and have a genuine contribution to make.',
          'Stop or reduce commitments that no longer fit, especially when they crowd out health, schoolwork, or meaningful work elsewhere.',
        ],
      },
      {
        heading: 'Turn an interest into a project without overengineering it',
        paragraphs: [
          'A project can begin with a small problem you can observe. Ask who experiences it, what has already been tried, what you can safely test, and how you will know whether it helped. Set a modest first version, get feedback, and improve it. A project does not need a nonprofit registration, a large social media following, or a dramatic impact claim to be worth doing.',
          'If your project involves other people, private information, health, finances, or minors, get appropriate adult guidance and permission before collecting information or publishing results. Respect people’s privacy and be clear about what your project can and cannot show.',
        ],
      },
      {
        heading: 'Keep an activity record as you go',
        paragraphs: [
          'Once a month, spend ten minutes recording your activities. Include dates, time commitment, tasks, collaborators, outcomes, and one challenge. Save examples of work when you have permission. This is not busywork: it helps you write accurately later and makes reflection easier.',
        ],
        bullets: [
          'One concrete task I completed this month was…',
          'Someone who benefited from this work was…',
          'A decision I had to make was…',
          'Next month I want to improve…',
        ],
      },
    ],
  },
  {
    slug: 'ontario-university-application-timeline-grade-12',
    title: 'Ontario University Application Timeline for Grade 12 Students',
    description:
      'A clear planning timeline for Ontario Grade 12 applicants, from program research and OUAC setup to supplementary applications, offers, and final conditions. Always verify dates with official sources.',
    category: 'Applications and timelines',
    readingTime: '10 min read',
    intro:
      'An application timeline is a planning tool, not a substitute for official deadlines. Dates, requirements, and offer conditions can differ by program and change from year to year. Use this guide to organize the work, then confirm every date and instruction on OUAC and each university’s own admissions pages.',
    sections: [
      {
        heading: 'Before applications open: decide what you are comparing',
        paragraphs: [
          'Start by comparing programs, not just university names. For each option, record prerequisites, grade expectations where published, location, cost, learning environment, co-op or placement options, and whether the program asks for additional materials. Keep a reach, match, and safer range only as a planning aid; no category is a promise of admission.',
          'Check course prerequisites with your guidance counsellor and the official program page. If a required course is missing, ask early whether an equivalent, summer course, or alternate route is accepted. Do not assume that two similarly named programs have the same requirements.',
        ],
      },
      {
        heading: 'When the application cycle opens: complete the core application carefully',
        paragraphs: [
          'Create your OUAC account using the current cycle’s instructions. Enter personal information, academic history, and program choices carefully. Review the application before submitting and keep a copy of confirmation details. Your school is generally responsible for sending academic information through the appropriate process, but you should confirm that records are accurate and follow up with your guidance office if something looks wrong.',
          'Do not wait until the final evening to submit. A technical issue, forgotten password, payment problem, or incorrect program selection is easier to fix when there is time. Save a private checklist of what you submitted and what still needs action.',
        ],
      },
      {
        heading: 'After submission: track each program’s separate requirements',
        paragraphs: [
          'Some programs require supplementary forms, portfolios, auditions, interviews, or other materials. The university may send account setup instructions after receiving your application. Check your email and junk folder, then use each institution’s applicant portal and official admissions page to track the next steps.',
        ],
        bullets: [
          'Record the exact deadline, time zone, and submission method for every item.',
          'Break essays into prompt analysis, story selection, drafting, feedback, editing, and final upload.',
          'Ask referees or teachers early if a program needs a reference or school form.',
          'Keep confirmation receipts and copies of uploaded files.',
        ],
        callout: {
          title: 'Avoid deadline folklore',
          text: 'Do not rely on last year’s date, a social media post, or a friend’s program. Confirm the current deadline directly with OUAC or the institution responsible for that requirement.',
        },
      },
      {
        heading: 'During the school year: protect grades while applications are active',
        paragraphs: [
          'Application season and school deadlines often overlap. Put tests, projects, application tasks, and family or work commitments into one calendar. Set personal deadlines several days before official ones. If a task feels too large, define the next physical action: “choose two examples for prompt one” is easier to start than “finish applications.”',
          'When offers arrive, read the conditions and response instructions carefully. An offer may depend on final grades, required courses, or other conditions. Compare programs against your original criteria and ask the institution if any condition is unclear. Keep your contact information current in every portal.',
        ],
      },
      {
        heading: 'A weekly application-season routine',
        steps: [
          { title: 'One 20-minute admin check', detail: 'Review applicant portals, new messages, school updates, and upcoming deadlines.' },
          { title: 'Two focused writing blocks', detail: 'Work on one application task at a time. Keep a version history and get feedback before polishing.' },
          { title: 'One academic planning check', detail: 'Look at upcoming assessments and ask for help before you are behind.' },
          { title: 'A short reset', detail: 'At week’s end, mark completed tasks, move unfinished items, and choose the next three priorities.' },
        ],
      },
    ],
    sources: [
      { label: 'OUAC: Undergraduate application information', href: 'https://www.ouac.on.ca/guide/undergrad-guide/' },
      { label: 'OUAC: Important dates', href: 'https://www.ouac.on.ca/guide/undergrad-dates/' },
    ],
  },
  {
    slug: 'how-to-answer-university-supplementary-application-questions',
    title: 'How to Answer University Supplementary Application Questions',
    description:
      'A practical method for interpreting university supplementary prompts, choosing strong examples, structuring concise answers, and revising without losing your own voice.',
    category: 'Applications and writing',
    readingTime: '9 min read',
    intro:
      'Supplementary questions are not invitations to sound impressive at any cost. They help a program understand how you think, what you have done, and how you might contribute. Your best answers are specific, responsive to the prompt, and recognizably yours.',
    sections: [
      {
        heading: 'Decode the prompt before you draft',
        paragraphs: [
          'Read the question once for meaning and again for its task words. “Describe” asks what happened. “Explain” asks why or how. “Reflect” asks what you learned or how your view changed. “Give an example” requires a concrete moment, not a list of qualities. Circle the audience, topic, and any word or time limit.',
          'Then rewrite the prompt as a plain-language question you can answer. If the prompt asks how you handled a challenge, your answer needs to show a challenge and your response; a general statement about resilience will not do the whole job.',
        ],
      },
      {
        heading: 'Choose an example with enough detail to show your thinking',
        paragraphs: [
          'The most dramatic story is not automatically the strongest. Choose an experience you can describe accurately and reflect on honestly. It can come from school, work, family responsibilities, a community, a personal project, or an activity. Consider which example gives you room to show a decision you made, a challenge you faced, or a change you helped create.',
        ],
        bullets: [
          'What was happening, and what was your responsibility?',
          'What did you personally do or decide?',
          'What happened as a result? What evidence can you support?',
          'What did you learn, and how does that connect to the question?',
        ],
      },
      {
        heading: 'Use a flexible structure for concise answers',
        paragraphs: [
          'A short response often works well as context, action, result, reflection. Give only enough context for the reader to understand the situation. Spend most of the space on your actions and judgment. End by answering the “so what”: what changed, what you learned, or how you would act next time.',
          'For a “why this program?” prompt, do not stop at reputation or a list of courses. Connect a real interest to specific parts of the curriculum, learning environment, or opportunities you have verified on the institution’s own website. Explain what you hope to explore and what you would bring, without implying that you already know everything about the field.',
        ],
        callout: {
          title: 'A quick outline',
          text: 'One sentence of context → two or three sentences about your actions → one sentence about the outcome → one or two sentences of reflection or program fit. Adjust to the prompt and word limit; it is a structure, not a formula to force onto every answer.',
        },
      },
      {
        heading: 'Make the answer specific without making it sound manufactured',
        paragraphs: [
          'Replace broad claims with a moment the reader can picture. “I am a natural leader” is hard to evaluate. “When two volunteers had different plans, I asked each to explain the constraint, then changed the schedule so both could contribute” gives the reader evidence. Use ordinary language and keep details that matter to the story.',
          'Do not overstate your role, invent impact figures, or turn a group result into an individual accomplishment. If other people contributed, say so. If the result was mixed, explain what you would change. Honest nuance can show judgment better than a flawless story.',
        ],
      },
      {
        heading: 'Revise in passes instead of polishing every sentence immediately',
        steps: [
          { title: 'Pass one: answer the prompt', detail: 'Write a direct one-sentence answer. If you cannot, keep thinking before drafting.' },
          { title: 'Pass two: add evidence', detail: 'Choose the concrete actions and details that prove your point. Remove background that does not help.' },
          { title: 'Pass three: check reflection', detail: 'Explain what changed in your understanding or what you would do next.' },
          { title: 'Pass four: edit for clarity', detail: 'Read aloud, cut repeated ideas, check the word count, and verify names and facts.' },
          { title: 'Pass five: get focused feedback', detail: 'Ask a reader whether the answer is clear and responsive. Keep ownership of the choices and final wording.' },
        ],
      },
    ],
  },
];
