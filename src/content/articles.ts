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
  publishedAt: string;
  intro: string;
  sections: GuideSection[];
  sources?: { label: string; href: string }[];
};

export const articles: GuideArticle[] = [
  {
    slug: 'high-school-university-profile-grade-by-grade',
    title: 'Build a Strong University Application Profile in High School',
    description:
      'A grade-by-grade guide for Canadian students on choosing priorities, building meaningful experience, and shaping a clear university application profile.',
    category: 'High school planning',
    readingTime: '9 min read',
    publishedAt: '2026-12-06',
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
    title: 'Find High School Research Opportunities: A Student Guide',
    description:
      'Learn how to find research opportunities, write thoughtful outreach emails, and build an independent project if a high school lab placement is unavailable.',
    category: 'Research and projects',
    readingTime: '10 min read',
    publishedAt: '2026-12-06',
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
    title: 'Scholarships in Canada: A High School Planning Guide',
    description:
      'Find scholarships in Canada, check eligibility, manage deadlines, and prepare stronger applications with a practical plan for high school students.',
    category: 'Scholarships',
    readingTime: '9 min read',
    publishedAt: '2026-12-06',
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
      { label: 'Government of Canada: Scholarships', href: 'https://www.canada.ca/en/services/benefits/education/student-aid/scholarships.html' },
    ],
  },
  {
    slug: 'extracurriculars-university-applications-depth-over-quantity',
    title: 'Extracurriculars for University: Depth Over Quantity',
    description:
      'Learn to choose extracurriculars, show meaningful contribution, and describe your activities honestly in university applications.',
    category: 'Activities and profile building',
    readingTime: '8 min read',
    publishedAt: '2026-12-06',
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
    title: 'Ontario University Applications: Grade 12 Timeline',
    description:
      'Plan Ontario Grade 12 applications with a timeline for OUAC, supplementary applications, deadlines, offers, and official program requirements.',
    category: 'Applications and timelines',
    readingTime: '10 min read',
    publishedAt: '2026-12-06',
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
    title: 'Answer University Supplementary Application Prompts',
    description:
      'A step-by-step guide to interpreting supplementary prompts, choosing strong examples, drafting concise answers, and revising in your own voice.',
    category: 'Applications and writing',
    readingTime: '9 min read',
    publishedAt: '2026-12-06',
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
  {
    slug: 'how-to-start-a-passion-project-in-high-school',
    title: 'How to Start a Passion Project in High School',
    description:
      'Turn an interest into a manageable high school project: choose a real problem, plan a small first version, get feedback, and show what you learned.',
    category: 'Projects and initiative',
    readingTime: '8 min read',
    publishedAt: '2026-12-06',
    intro:
      'A passion project does not need a nonprofit, a large audience, or a polished brand. It needs a question or problem you care about, a first step small enough to finish, and a way to learn whether your work is useful. Starting modestly makes it easier to improve the idea instead of getting stuck planning an impressive launch.',
    sections: [
      {
        heading: 'Start with a problem you can observe',
        paragraphs: [
          'Begin with something specific that you have noticed in a class, neighbourhood, community, or subject you enjoy. “I want to help people” is a good value but too broad for a first project. “New students at my school have trouble finding reliable information about clubs” gives you somewhere to investigate.',
          'Before building a solution, ask a few people affected by the problem what they currently do and what gets in the way. Listen for needs you had not considered. You are looking for a project that responds to reality, not just an idea that sounds impressive on an application.',
        ],
        callout: {
          title: 'A project question should fit in one sentence',
          text: 'For example: “Can a simple weekly study-planning sheet help students in my class start assignments earlier?” Keep the first version narrow enough to try within a month.',
        },
      },
      {
        heading: 'Use a four-part project brief',
        steps: [
          { title: 'Need', detail: 'Who experiences the problem, and what have you observed or heard that supports your understanding?' },
          { title: 'First version', detail: 'What is the smallest useful thing you can make, organize, teach, test, or share?' },
          { title: 'Feedback', detail: 'Who can review it safely and honestly? What question will you ask them?' },
          { title: 'Evidence', detail: 'What will you record to understand whether the project helped? Choose a measure you can actually collect.' },
        ],
      },
      {
        heading: 'Build a first version before you build an organization',
        paragraphs: [
          'If students need club information, start with a one-page guide and ask a small group whether it answers their questions. If you care about local biodiversity, document a carefully chosen area using an established identification guide and share observations with an appropriate local group. If you enjoy coding, make one tool that solves a problem you personally understand before creating a platform for everyone.',
          'A pilot teaches you what to change. It also limits the time and money you risk before you know whether the idea works. Set a short test period, decide in advance what feedback you need, and let the result guide your next version.',
        ],
        bullets: [
          'Set a four-week first milestone, not a vague promise to work on it all year.',
          'Write down the tasks, who is responsible, and what resources you need.',
          'Ask permission before using school space, logos, equipment, or another organization’s name.',
          'Credit collaborators and describe your own role precisely.',
        ],
      },
      {
        heading: 'Protect participants, privacy, and your own time',
        paragraphs: [
          'If a project involves other people, especially minors, get guidance from a teacher, parent, or responsible organization before collecting information, taking photographs, or publishing anyone’s words. Do not gather sensitive health, financial, or personal information for a casual school project. Use public or appropriately approved data and explain how it will be used.',
          'Choose a weekly time limit that works alongside school, work, family responsibilities, and rest. A project that continues at a sustainable pace is usually more useful than an ambitious launch followed by burnout. It is okay to pause or stop when the evidence shows that the idea is not helping.',
        ],
      },
      {
        heading: 'Keep a project log so the learning is visible',
        paragraphs: [
          'Once a week, note what you intended to do, what happened, what you heard, and what you will change. Save drafts and dated versions. If you track outcomes, record how you measured them and what the number does not tell you. Do not claim causation when you only observed a change alongside other factors.',
        ],
        bullets: [
          'What did I make or do this week?',
          'What did a user, participant, or mentor tell me?',
          'What did not work as expected?',
          'What is the next test or decision?',
        ],
        callout: {
          title: 'How to describe it later',
          text: 'Explain the need, your actions, what changed, and what you learned. A modest result described honestly is more credible than a huge impact claim you cannot support.',
        },
      },
    ],
  },
  {
    slug: 'how-to-ask-for-a-scholarship-reference',
    title: 'How to Ask for a Scholarship Reference',
    description:
      'Choose the right scholarship referee, make a clear and timely request, share useful context, and follow up respectfully without writing the letter for them.',
    category: 'Scholarships',
    readingTime: '7 min read',
    publishedAt: '2026-12-06',
    intro:
      'A strong reference helps a scholarship committee understand qualities it cannot see from grades or an activity list. The best person is usually someone who has directly observed the work or character the award asks about—not simply the person with the most impressive title.',
    sections: [
      {
        heading: 'Read the award instructions before choosing a referee',
        paragraphs: [
          'First check who is allowed to provide the reference. Some awards request a teacher, coach, employer, community leader, or someone who can speak to a particular type of contribution. Others may exclude relatives or require a specific form. The award’s current instructions decide what is acceptable.',
          'Then identify what the committee wants to understand. A scholarship focused on community service needs a referee who has seen your contribution. An academic award may call for a teacher who can speak to your learning habits and growth. One person may not be the best reference for every scholarship.',
        ],
      },
      {
        heading: 'Ask early and make it easy to say no',
        paragraphs: [
          'Ask in person or by a clear email several weeks before the deadline whenever possible. Tell the person which award you are applying for, why you thought of them, what the reference involves, and the exact submission deadline. Ask whether they feel they can provide a supportive reference; do not assume their agreement.',
          'If the deadline is close, be transparent rather than pressuring them. A referee may be busy or may not know your work well enough to write a useful letter. Thank them either way and ask someone else if needed.',
        ],
      },
      {
        heading: 'Share a concise reference packet',
        paragraphs: [
          'Once the referee agrees, send the materials in one organized message. This saves time and helps them write accurately. Do not send a long autobiography or attempt to dictate what they should say.',
        ],
        bullets: [
          'The award name, purpose, eligibility criteria, and exact deadline.',
          'Submission instructions and any form or link they must use.',
          'A current resume or short activity summary, if useful.',
          'Two or three experiences they personally witnessed that relate to the award.',
          'A short note about what you hope the reference can speak to, without asking them to make unsupported claims.',
        ],
      },
      {
        heading: 'A sample request you can adapt',
        paragraphs: [
          'Subject: Could you be a reference for the [award name] application?',
          'Hello Ms. Chen, I am applying for the [award name], which recognizes students who have contributed to their community. Would you feel comfortable providing a supportive reference based on our work together on the library reading program? The reference is due on [date] and is submitted through [method]. I have attached the award criteria and a short summary of the tasks I handled. I completely understand if your schedule does not allow it. Thank you for considering it. Best, Jordan',
          'Make the example your own and include only details that are accurate. Ask the referee what materials would help them most.',
        ],
      },
      {
        heading: 'Follow up with care and close the loop',
        paragraphs: [
          'Send one courteous reminder several days before the deadline if the instructions allow it, especially if the reference portal may send automated email. Check that the referee received the link, not whether they have written a particular thing. If the process requires a confidential reference, respect that boundary.',
          'After submission, thank the referee. Let them know the result when you hear back, whether or not you win. Keep a private record of who supported which application so you can plan future requests without asking the same person at the last minute.',
        ],
        callout: {
          title: 'Do not write the reference for them',
          text: 'You can provide context and remind a referee of experiences they observed. The evaluation and wording must remain theirs, and your application should follow the award’s rules about references.',
        },
      },
    ],
  },
  {
    slug: 'how-to-choose-a-university-program-in-canada',
    title: 'How to Choose a University Program in Canada',
    description:
      'Compare Canadian university programs by curriculum, prerequisites, learning environment, cost, and future options—not rankings alone—with a practical decision worksheet.',
    category: 'University planning',
    readingTime: '9 min read',
    publishedAt: '2026-12-06',
    intro:
      'Choosing a university program is easier when you compare the actual learning experience rather than relying on a school’s overall reputation. The right fit depends on what you want to study, what the program requires, how you learn, and what trade-offs work for your circumstances.',
    sections: [
      {
        heading: 'Separate the university name from the program experience',
        paragraphs: [
          'A university can offer many very different programs. Start with the curriculum: required courses, electives, concentrations, labs, studios, placements, co-op options, and opportunities to explore another subject. Read the current calendar and program pages rather than guessing from a program title.',
          'Ask what you would be doing in a typical week. Would you spend more time in lectures, tutorials, labs, group projects, field work, independent reading, or placements? The answer can tell you more about fit than a broad ranking.',
        ],
      },
      {
        heading: 'Use five comparison categories',
        steps: [
          { title: 'Academic fit', detail: 'Do the subjects and teaching methods interest you? Are there options to specialize, combine interests, or change direction later?' },
          { title: 'Admission requirements', detail: 'Check prerequisites, supplementary applications, portfolios, interviews, and selection criteria on the official program page.' },
          { title: 'Learning environment', detail: 'Consider class formats, campus or commuter experience, support services, accessibility, and the community around the program.' },
          { title: 'Cost and logistics', detail: 'Compare tuition, housing, transportation, equipment, and the financial support you may qualify for. Include the cost of relocating if relevant.' },
          { title: 'Future flexibility', detail: 'Explore experiential learning, co-op, research, graduate study routes, and the skills students develop. Treat career outcomes as possibilities, not guarantees.' },
        ],
      },
      {
        heading: 'Verify details from primary sources',
        paragraphs: [
          'Use each university’s official program page, academic calendar, admissions office, financial aid site, and student services pages. If a detail affects your decision and is unclear, ask the institution directly. Requirements and program structures can change, so save the page or note the year you checked it.',
          'Talk to current students or alumni when you can, but treat one person’s experience as one perspective. Ask what surprised them, what support they used, what a normal week looks like, and what they would investigate before enrolling. Avoid assuming their preferences will match yours.',
        ],
        callout: {
          title: 'A useful question for every program',
          text: '“What would I actually study and do in the first two years, and what choices become available after that?” This can reveal whether a program’s real structure matches the name that attracted you.',
        },
      },
      {
        heading: 'Make a weighted decision table',
        paragraphs: [
          'List three to five priorities that genuinely matter to you. Give each one a weight from 1 to 3, then rate every program against the evidence you collected. Do not let the total score make the decision automatically; use it to expose trade-offs and questions you still need answered.',
        ],
        bullets: [
          'What is a must-have, and what is merely a preference?',
          'Which differences can you live with for four years?',
          'What would make you choose the less familiar option?',
          'Which assumption should you verify before ranking choices?',
        ],
      },
      {
        heading: 'Turn your shortlist into an application plan',
        paragraphs: [
          'For each serious option, record the prerequisites, application route, extra materials, current deadlines, cost information, and one reason the program fits you. This becomes a practical checklist for applications and helps you write specific “why this program?” responses later.',
          'Keep a reasonable range of choices, but do not apply to a program solely because it is labelled a safe option. You should be able to picture yourself studying there. Admissions are uncertain, and a well-researched shortlist is a decision tool, not a guarantee.',
        ],
      },
    ],
  },
  {
    slug: 'how-to-prepare-for-a-university-admissions-interview',
    title: 'How to Prepare for a University Admissions Interview',
    description:
      'Prepare for a university interview with a clear understanding of the format, a bank of authentic examples, thoughtful practice, and a plan for interview day.',
    category: 'Interviews and admissions',
    readingTime: '8 min read',
    publishedAt: '2026-12-06',
    intro:
      'A university admissions interview is a conversation, not a performance where every answer needs to sound perfect. Preparation helps you explain your experiences clearly, think through unfamiliar questions, and show how you approach the program’s subject matter.',
    sections: [
      {
        heading: 'Find out what kind of interview to expect',
        paragraphs: [
          'Start with the current instructions from the university or program. Confirm whether the interview is individual, panel, group, asynchronous video, or scenario-based; how long it lasts; what technology is required; and whether you may bring notes. Do not rely on another applicant’s description from a different year or program.',
          'Review what the program says it is looking for. An interview for a professional program may assess communication and judgment; a creative program may ask you to discuss a portfolio; a scholarship interview may focus on goals and contribution. Prepare for the stated format rather than generic interview tricks.',
        ],
      },
      {
        heading: 'Build a bank of real examples',
        paragraphs: [
          'Think of six to eight experiences that show different sides of you: collaboration, initiative, a challenge, learning from feedback, a responsibility outside school, or a change in your thinking. Examples do not need to be extraordinary. They need to be true and detailed enough to answer follow-up questions.',
        ],
        steps: [
          { title: 'Set the scene', detail: 'Give the interviewer enough context to understand the situation.' },
          { title: 'Explain your role', detail: 'Say what you were responsible for and where your authority ended.' },
          { title: 'Describe your choices', detail: 'Focus on what you did, how you decided, and who else contributed.' },
          { title: 'Reflect', detail: 'Share what happened, what you learned, or what you would change next time.' },
        ],
      },
      {
        heading: 'Practice thinking out loud, not memorizing scripts',
        paragraphs: [
          'Ask a friend, teacher, or family member to give you a few questions without telling you the order. Practice answering in a clear beginning, middle, and end. If you need a moment, pause, take a breath, or ask for the question to be repeated. A thoughtful pause is better than racing into an answer you do not understand.',
          'Record one practice answer if that helps you notice pace, filler words, or unclear examples. Do not rehearse until every response sounds identical. Memorized scripts can become brittle when the question changes, and they may make it harder to listen to the person interviewing you.',
        ],
        bullets: [
          'Why are you interested in this program, specifically?',
          'Tell me about a time you changed your approach after feedback.',
          'What is something you are still learning about?',
          'How would you respond if a group member disagreed with your plan?',
          'What would you like to ask us about the program?',
        ],
      },
      {
        heading: 'For scenario questions, show a sensible process',
        paragraphs: [
          'You may be given a situation without one perfect answer. Clarify the key facts, identify who could be affected, explain the values or constraints you would consider, and describe a reasonable next step. If you do not know something, say what information you would seek rather than pretending certainty.',
          'Use examples from your own experience when relevant, but avoid treating a complicated real-world problem as if you can solve it in one sentence. Good judgment includes recognizing limits and knowing when to ask for advice.',
        ],
      },
      {
        heading: 'Prepare the practical details',
        paragraphs: [
          'Confirm the date, time zone, location or video link, expected duration, and any identification or materials required. For a remote interview, test your camera, microphone, connection, and quiet space in advance. Choose clothing that lets you feel comfortable and attentive. Arrive or log in early enough to settle without waiting so long that you become more anxious.',
          'After the interview, make a private note of what you learned and any follow-up you owe. Send a brief thank-you only if appropriate for the program’s process. Avoid trying to decode every facial expression or comparing answers with other applicants; focus on what you can learn for next time.',
        ],
        callout: {
          title: 'The goal',
          text: 'Show how you think, listen, learn, and communicate. You are not expected to have a finished answer to every question about your future.',
        },
      },
    ],
  },
  {
    slug: 'summer-before-grade-12-university-application-plan',
    title: 'Summer Before Grade 12: A University Application Plan',
    description:
      'Use the summer before Grade 12 to research programs, organize application materials, strengthen one meaningful priority, and prepare for a calmer fall.',
    category: 'Grade 12 planning',
    readingTime: '8 min read',
    publishedAt: '2026-12-06',
    intro:
      'The summer before Grade 12 can create breathing room for application season, but it does not need to become a second school year. Use it to clarify choices, organize information, and make steady progress on one or two priorities. Rest is part of a good plan too.',
    sections: [
      {
        heading: 'Start by checking what your programs require',
        paragraphs: [
          'Create a shortlist of programs you may apply to and use their official admissions pages to check prerequisites, supplementary applications, portfolios, interviews, and deadlines. Requirements vary by institution and can change. Note the date you checked each page and plan to verify it again when the current application cycle opens.',
          'If you are unsure about course prerequisites or your course schedule, contact your guidance counsellor or the institution’s admissions office. It is better to resolve a course question early than discover a gap during application season.',
        ],
      },
      {
        heading: 'Do a small amount of organized program research',
        steps: [
          { title: 'Compare the actual programs', detail: 'Review first-year courses, learning formats, specializations, co-op or placement options, and support resources.' },
          { title: 'Track application requirements', detail: 'Make a table of prerequisites, extra materials, current deadlines, and where each item is submitted.' },
          { title: 'Write down your questions', detail: 'Ask a current student, attend an official information session, or contact the program when details are unclear.' },
          { title: 'Keep a flexible shortlist', detail: 'Include options you would genuinely consider, not choices selected only for their perceived prestige or safety.' },
        ],
      },
      {
        heading: 'Prepare your application material without trying to pre-write everything',
        paragraphs: [
          'Keep a private record of activities, work, caregiving, projects, and responsibilities from Grades 9–11. Note dates, time commitments, what you did, and what you learned. Save examples of work if you have permission. This will help you remember details when application questions arrive.',
          'If a program is known to ask recurring questions, you can reflect on possible examples and values, but wait for the current prompt before drafting a final response. Programs may change questions or word limits. Your preparation should make you ready to think, not lock you into an answer that does not fit.',
        ],
      },
      {
        heading: 'Choose one meaningful summer priority',
        paragraphs: [
          'If you have time and energy, choose one project, job, course, responsibility, or skill to develop. Give it a clear scope and a finish line. A completed, thoughtful piece of work is often more satisfying than beginning several commitments you cannot sustain.',
          'If your summer includes paid work, family responsibilities, travel, or recovery from a demanding year, those are real parts of your life. Do not force a new extracurricular into every available hour. You can still prepare by organizing information and making a realistic first-month plan for September.',
        ],
      },
      {
        heading: 'Set up a calm September launch',
        bullets: [
          'Create one calendar for school deadlines, application tasks, work, and personal commitments.',
          'Block a short weekly admin check for email, applicant portals, and new deadlines.',
          'List the first three tasks to do when application systems open, but verify instructions in the current cycle.',
          'Plan a routine that protects sleep, coursework, and time to ask for help.',
        ],
        callout: {
          title: 'A good summer plan has room in it',
          text: 'Set a small weekly target, then leave unscheduled time. A plan you can follow through on is more useful than an ideal schedule that collapses after the first week.',
        },
      },
    ],
  },
  {
    slug: 'what-to-do-when-your-high-school-grades-drop',
    title: 'What to Do When Your High School Grades Drop',
    description:
      'A practical recovery plan for students facing a grade drop: identify the cause, talk to the right people, focus on high-impact next steps, and protect your wellbeing.',
    category: 'Academic planning',
    readingTime: '8 min read',
    publishedAt: '2026-12-06',
    intro:
      'A drop in grades can feel alarming, especially when university plans are on your mind. It is a signal to understand what is happening and respond early—not proof that your future is decided. The right next step depends on the cause, the course, and the time remaining in the term.',
    sections: [
      {
        heading: 'Separate the evidence from the story you are telling yourself',
        paragraphs: [
          'Write down what changed: which courses, which assessments, and when the drop began. Then note the facts you know and the questions you still have. “I failed one test” is evidence; “I can never get into university” is a conclusion that does not follow from one result.',
          'Look for a pattern. Is the difficulty limited to one subject, linked to missing assignments, a change in course level, a health issue, a family responsibility, a workload problem, or a study method that is not working? Understanding the cause helps you choose a response instead of trying random fixes.',
        ],
      },
      {
        heading: 'Talk to someone who can help you act',
        paragraphs: [
          'Contact the teacher, guidance counsellor, or appropriate school support early. Bring a specific question: “I am behind on these two units; what should I prioritize before the next assessment?” Ask about available help, missed work, reassessment rules, course changes, and how current grades are calculated. Policies vary by school and course, so confirm directly.',
          'If stress, health, accessibility, or family circumstances are affecting school, consider speaking with a trusted adult or qualified support person. You do not need to disclose private details to everyone, but you should not have to solve a serious barrier alone.',
        ],
      },
      {
        heading: 'Make a two-week recovery plan',
        steps: [
          { title: 'List the unfinished work', detail: 'Separate overdue tasks, upcoming assessments, and concepts you do not understand.' },
          { title: 'Confirm what matters most', detail: 'Ask your teacher which skills or assignments are the highest priority and what can still be completed.' },
          { title: 'Schedule short, specific study blocks', detail: 'Use a clear task such as “complete five practice questions and mark errors,” not “study chemistry all night.”' },
          { title: 'Get feedback quickly', detail: 'Bring one attempt or question to a teacher, peer tutor, or school support service so you can correct misunderstandings before they repeat.' },
          { title: 'Review after two weeks', detail: 'Check what improved, what is still blocked, and whether the plan needs a different kind of support.' },
        ],
      },
      {
        heading: 'Use study methods that reveal what you can do',
        paragraphs: [
          'Rereading notes can feel productive without showing whether you can use the ideas. Try retrieving information from memory, solving practice questions, explaining a concept without looking, and checking your errors. Space shorter sessions across the week and revisit the problems you missed.',
          'When you get a question wrong, label the reason: misunderstood concept, missed instruction, calculation error, time pressure, or careless transcription. Each type calls for a different adjustment. Keep a small error log and look for repeated patterns.',
        ],
      },
      {
        heading: 'Revisit university plans with accurate information',
        paragraphs: [
          'Admission requirements differ by program and institution. Check current prerequisites and published admissions information on official sites, then talk with your guidance counsellor about your course path. One disappointing mark does not tell you every option available, and no general article can predict an individual admissions decision.',
          'If your plans need to change, that is a planning decision—not a verdict on your ability. Explore alternate programs, entry routes, transfer options, or a different timeline using official sources. Focus first on your next useful action and get help understanding the choices.',
        ],
        callout: {
          title: 'If this feels overwhelming',
          text: 'Tell a trusted adult what is happening and ask them to help you take one next step. Academic planning matters, but your health and safety come first.',
        },
      },
    ],
  },
];
