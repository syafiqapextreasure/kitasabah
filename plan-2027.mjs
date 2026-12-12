// A proposed 2027 curriculum. A publisher can edit, confirm or withdraw each
// record after the one-time import into the staff office.
const women = "women-empowerment",
  children = "children-technology",
  youth = "youth-career-development",
  research = "community-research-solutions",
  innovation = "community-innovation-development";
const mothers = "Single mothers and women",
  pupils = "School students",
  jobseekers = "Youth and jobseekers",
  business = "Small entrepreneurs",
  rural = "Rural and underserved communities",
  families = "Low-income families",
  residents = "Community members",
  adults = "Adult learners";
const sessions = [
  [
    "01-09",
    women,
    mothers,
    "From skills to a first sale",
    "Choose a product or service you can test from home.",
    "Map the skills and tools you already have, interview a potential customer and draft a one-page plan for your first sale.",
  ],
  [
    "01-23",
    research,
    rural,
    "Village listening circles",
    "Practise gathering priorities from neighbours who seldom attend public meetings.",
    "Try open questions in pairs and group anonymous observations into a community priority map. Each group leaves with a short listening guide.",
  ],
  [
    "02-13",
    children,
    pupils,
    "Make a digital story",
    "Turn a local story into a short illustrated digital book.",
    "Plan a sequence of scenes, record a narration and credit the images used. Pupils share their story in a supervised group.",
  ],
  [
    "02-20",
    youth,
    jobseekers,
    "Build your first CV",
    "Translate school, volunteer and informal work into a clear CV.",
    "Read a sample vacancy and write evidence-based skills statements. Participants leave with an editable CV and a checklist for the next application.",
  ],
  [
    "02-27",
    innovation,
    families,
    "Repair and reuse studio",
    "Design a low-cost repair or reuse idea using everyday materials.",
    "Compare repair costs, sketch a household prototype and document the steps so another family can repeat it.",
  ],
  [
    "03-13",
    women,
    business,
    "Pricing for a small business",
    "Work out a selling price that accounts for materials, time and overheads.",
    "Use a sample Sabah market stall to practise costing. Build a pricing sheet for one product and test how it changes with different order sizes.",
  ],
  [
    "03-27",
    children,
    pupils,
    "Internet detectives",
    "Learn to check a claim before sharing it online.",
    "Compare headlines, trace an image to its source and make a classroom checklist for checking information with a trusted adult.",
  ],
  [
    "04-10",
    youth,
    jobseekers,
    "Interview practice lab",
    "Build confidence answering entry-level interview questions.",
    "Take part in paired mock interviews, request feedback and practise a short introduction using an example from your own experience.",
  ],
  [
    "04-17",
    research,
    residents,
    "Map access to community services",
    "Identify practical barriers to reaching learning and employment services.",
    "Build a paper map of public facilities, travel times and information gaps. Agree on one question to investigate without collecting personal details.",
  ],
  [
    "04-24",
    innovation,
    adults,
    "Ideas into prototypes",
    "Test a small community improvement before seeking funding.",
    "Create a paper prototype, invite three users to try it and record what would make the next version more useful.",
  ],
  [
    "05-08",
    women,
    mothers,
    "A household cash-flow calendar",
    "Plan for irregular income and predictable household costs.",
    "Use a fictional household example to map bills and income by week, then create a blank calendar to take home.",
  ],
  [
    "05-22",
    children,
    pupils,
    "Code a Sabah nature quiz",
    "Use block-based coding to make an interactive quiz.",
    "Create a question bank about local plants and landscapes, program feedback and test the quiz with a classmate.",
  ],
  [
    "06-05",
    youth,
    jobseekers,
    "Explore vocational pathways",
    "Compare practical training routes and entry requirements.",
    "Work through example course descriptions and build a personal shortlist of skills, questions and next steps.",
  ],
  [
    "06-19",
    research,
    families,
    "Design a community needs survey",
    "Turn a broad concern into a short, respectful survey.",
    "Draft five neutral questions about access to learning, pilot them in pairs and revise the questionnaire using feedback.",
  ],
  [
    "06-26",
    innovation,
    rural,
    "Community garden design lab",
    "Plan a shared growing space around local water and maintenance needs.",
    "Sketch a small plot, compare simple watering options and agree how neighbours could share upkeep in a pilot.",
  ],
  [
    "07-10",
    women,
    business,
    "Product photos with a phone",
    "Create clear product images using daylight and a phone.",
    "Build a simple backdrop, photograph a product from three angles and write a concise, accurate catalogue description.",
  ],
  [
    "07-24",
    children,
    pupils,
    "Understand AI together",
    "Explore what an AI tool can get right and where it can make mistakes.",
    "Compare generated answers with trusted examples and draw a poster about protecting personal information. A facilitator guides the activities.",
  ],
  [
    "08-07",
    youth,
    jobseekers,
    "Workplace communication practice",
    "Practise the messages and conversations used in a first job.",
    "Draft a professional email, role-play asking for clarification and give a short team update.",
  ],
  [
    "08-14",
    research,
    rural,
    "Community evidence notebook",
    "Record local observations in a format community groups can reuse.",
    "Use a shared template to distinguish observations from assumptions and summarise findings without naming individual residents.",
  ],
  [
    "08-28",
    innovation,
    business,
    "Social enterprise canvas",
    "Connect a small business idea to a measurable community benefit.",
    "Identify users, costs and partners, then choose one simple measure for a small pilot.",
  ],
  [
    "09-11",
    women,
    mothers,
    "Plan a community market stall",
    "Build the practical plan for a first trading day.",
    "Estimate stock, organise a price list and practise handling a customer enquiry. Prepare a checklist for the next local market opportunity.",
  ],
  [
    "09-25",
    children,
    pupils,
    "Build a simple sensor",
    "Connect a basic classroom sensor and read its output.",
    "In a supervised activity, assemble a low-voltage educational kit, compare readings and explain what the sensor can measure.",
  ],
  [
    "10-09",
    youth,
    jobseekers,
    "Create a skills portfolio",
    "Show your abilities through a short collection of work samples.",
    "Choose three examples, explain your role in each and assemble a portfolio you can share with a prospective employer.",
  ],
  [
    "10-16",
    research,
    residents,
    "Community findings forum",
    "Turn local observations into practical recommendations.",
    "Present a short evidence summary, listen to different interpretations and rank possible actions by feasibility and community benefit.",
  ],
  [
    "10-23",
    innovation,
    adults,
    "Digital tools for local groups",
    "Organise community activities with a simple shared workflow.",
    "Build a mock sign-up list and task board using fictional data. Agree who should be able to view or edit each item.",
  ],
  [
    "11-06",
    women,
    mothers,
    "Women in enterprise peer clinic",
    "Improve a small enterprise idea through structured peer feedback.",
    "Bring a product sketch, price sheet or service description. Test it against participant questions and leave with three practical improvements.",
  ],
  [
    "11-20",
    children,
    pupils,
    "Young creators showcase",
    "Present a digital story, quiz or original classroom project.",
    "Practise a short demonstration, explain a design decision and give supportive feedback to another young creator.",
  ],
  [
    "12-04",
    youth,
    jobseekers,
    "Your next 90 days",
    "Build a realistic plan for training, job search or a first role.",
    "Set a weekly action schedule, choose people to ask for feedback and prepare the first application step.",
  ],
  [
    "12-11",
    research,
    rural,
    "Review the community action plan",
    "Review the year’s priorities and choose a manageable next step.",
    "Compare example actions with the original needs map and draft a community-owned plan with responsibilities and review dates.",
  ],
  [
    "12-18",
    innovation,
    residents,
    "Community solutions exchange",
    "Share what worked in a local prototype and what to change next.",
    "Present a practical idea in a small group, compare lessons and write a short plan for passing the idea to another community.",
  ],
];
export const originalPlan2027 = sessions.map(
  ([day, pillar, audience, title, summary, description]) => {
    const calendarDate = "2027-" + day;
    const slug =
      title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/-$/, "") + "-2027";
    return {
      type: "programme",
      id: "programme:" + slug,
      slug,
      title,
      summary,
      description,
      pillar,
      audience,
      calendarDate,
      eligibility:
        audience +
        ". Beginners are welcome. " +
        (pillar === children
          ? "A parent, guardian or teacher can enquire on behalf of a child."
          : "Ask about participation and access arrangements before making travel plans."),
      status: "Proposed",
      location: "Sabah · venue to be confirmed",
      language: "To be confirmed",
      cost: "To be confirmed",
      dates: "",
      deadline: "",
      registration: "",
      results: "",
    };
  },
);

const curriculumByDay = {
  "01-09": {
    overview: "A first sale can start with something you already know how to do, such as altering a garment or preparing a small batch of food. Work from your available time, equipment and transport to choose an offer you can test with one customer before buying stock.",
    activities: [
      "List three skills you use at home or in the community. Pair each with a possible customer and a problem that customer wants solved.",
      "Interview a partner as a potential customer. Ask when they last bought something similar, what mattered to them and how they collected it.",
      "Sketch a one-order trial. Set the quantity, materials budget, collection arrangement and one question to ask after delivery.",
    ],
    takeaways: ["A one-page first-sale plan with a specific offer, customer and spending limit.", "A short conversation guide and a decision rule for repeating, changing or stopping the trial."],
  },
  "01-23": {
    overview: "A meeting dominated by familiar voices can overlook people who work shifts, care for relatives or have difficulty travelling. Practise facilitating a small listening circle so that quieter perspectives can influence which local priority gets discussed next.",
    activities: [
      "Map who is usually present at a village meeting and who is missing. Suggest invitation methods and meeting arrangements that could reach two missing groups.",
      "Take turns as facilitator, participant and observer. Practise an open question, a neutral follow-up and an invitation to pass.",
      "Group anonymous comments by theme, keep dissenting views visible, and read the summary back to check whether the group recognises what it said.",
    ],
    takeaways: ["A listening-circle guide with opening words, questions and a closing check.", "An anonymous priority map that distinguishes shared concerns from issues needing another conversation."],
  },
  "02-13": {
    overview: "Tell a short story about a familiar landscape, celebration or imaginary journey. Students explore how the picture, caption and spoken voice can each add a different part of the story. A facilitator supports planning and playback in a supervised group.",
    activities: [
      "Draw a beginning, a turning point and an ending on a storyboard, then tell it aloud to a partner to spot any missing scene.",
      "Build the pages with original drawings or permitted images. Add a short caption and credit the source of any borrowed artwork.",
      "Record a narration and listen back without looking at the screen. Adjust pacing or wording wherever the listener loses the story.",
    ],
    takeaways: ["A short illustrated digital book with captions, narration and credits.", "A reusable storyboard and a simple check for clear audio and safe sharing."],
  },
  "02-20": {
    overview: "A first CV can show useful experience gained at school, in a family business or through volunteering. Start with a sample entry-level vacancy and turn everyday responsibilities into specific examples an employer can understand.",
    activities: [
      "Underline the tasks in a vacancy and match two requirements to things you have actually done.",
      "Rewrite a vague statement such as ‘helped at events’ to explain your task, how you carried it out and the result.",
      "Arrange the strongest examples on one page and ask a partner to find evidence for the vacancy’s requirements in a quick read.",
    ],
    takeaways: ["An editable first CV organised around one vacancy.", "A checklist for tailoring the next application, checking contact details and choosing a clear file name."],
  },
  "02-27": {
    overview: "Explore how a worn household item can be repaired or repurposed with inexpensive materials. A torn fabric bag or a damaged storage box provides a manageable example for comparing the effort of repair, reuse and replacement.",
    activities: [
      "Examine an example item and identify which parts still work. Compare the materials, tools and time each repair or reuse option needs.",
      "Sketch a modification and build a small version using fabric, card or other everyday craft materials.",
      "Test the modified item against its intended job and record one weakness. Revise the design and photograph or draw the steps in order.",
    ],
    takeaways: ["A tested repair or reuse prototype and a short materials list.", "An illustrated instruction sheet another household can try and adapt."],
  },
  "03-13": {
    overview: "Work through the economics of a small market order, including costs that disappear from a quick mental estimate. Use an example batch and then apply the method to a product of your choice, keeping the difference between revenue and what remains after costs visible.",
    activities: [
      "Separate batch costs such as ingredients and packaging from shared expenses such as stall rental. Assign a value to preparation time.",
      "Divide the batch cost by saleable units and compare the amount left at two possible selling prices.",
      "Change one assumption at a time, including a smaller order, unsold units or a rise in packaging costs. Identify which change has the greatest effect.",
    ],
    takeaways: ["A reusable costing sheet with quantities, time, shared costs and saleable yield.", "Two price scenarios and a note explaining when the price or batch size needs reviewing."],
  },
  "03-27": {
    overview: "Investigate a surprising headline or photograph using prepared classroom examples. Students practise finding the original source, checking dates and deciding what can reasonably be said when the evidence is incomplete.",
    activities: [
      "Compare two versions of a headline and underline the exact claim each makes. Separate the claim from words designed to attract attention.",
      "Follow the image credit and caption in the example materials. Check who first published the image, where it was taken and whether the date fits.",
      "Use a second source to support or question the claim, then explain your sharing decision to a classmate or trusted adult.",
    ],
    takeaways: ["A classroom fact-check card covering source, date, context and corroboration.", "A worked example showing how to explain uncertainty before sharing a post."],
  },
  "04-10": {
    overview: "Use a sample entry-level role to practise speaking about an experience clearly under interview conditions. Participants work in pairs, try an answer twice and use specific listener feedback to improve the second attempt.",
    activities: [
      "Choose a task from school, work or volunteering and arrange the example into situation, action and result.",
      "Take turns interviewing and answering. Practise a short introduction, a question about teamwork and a follow-up asking for more detail.",
      "Review what the interviewer understood, repeat the least clear answer and prepare one question about the role or working arrangements.",
    ],
    takeaways: ["Two interview examples in your own words and a concise opening introduction.", "A personal practice note identifying one change to make before the next interview."],
  },
  "04-17": {
    overview: "A training centre can be close on a map and still be difficult to reach. Trace a fictional resident’s journey from hearing about an opportunity to arriving at the service, paying attention to cost, opening times, transport connections and missing information.",
    activities: [
      "Mark services and public landmarks on a paper map. Draw two possible routes and estimate the stages of each journey.",
      "Walk through a scenario such as reaching a class after work. Flag where waiting, cost, timing or unclear directions could prevent attendance.",
      "Distinguish assumptions from observations and agree on one question to check with a service provider or community group.",
    ],
    takeaways: ["An annotated access map using public landmarks and approximate routes.", "A prioritised barrier and a follow-up question that can be checked without recording personal addresses."],
  },
  "04-24": {
    overview: "Turn a small community improvement into something a neighbour can try before the group commits money or materials. A new sign, noticeboard layout or activity sign-up process provides a concrete way to test whether the idea makes someone’s task easier.",
    activities: [
      "Describe one user, one task and what a successful attempt would look like. Sketch two ways of helping that user.",
      "Build a paper version and invite three people to try the task without coaching. Note where they pause, ask a question or take an unexpected step.",
      "Change the most troublesome part and repeat the task. Compare the second attempt with the first before deciding what to build next.",
    ],
    takeaways: ["A paper prototype revised after observation.", "A test log recording the task, the main difficulty, the change and the next question."],
  },
  "05-08": {
    overview: "Practise planning a month when household income arrives at different times and bills still have fixed due dates. A fictional household lets everyone work through the same example without sharing private financial information.",
    activities: [
      "Mark expected income and due dates on a weekly calendar, distinguishing known amounts from estimates.",
      "Carry a running balance from one week to the next. Mark the first week when available cash would fall short of planned expenses.",
      "Try changes to the timing of flexible purchases and compare a normal week with a late-payment scenario.",
    ],
    takeaways: ["A worked cash-flow calendar showing the effect of timing across a month.", "A blank weekly template with space to update estimates when actual amounts arrive."],
  },
  "05-22": {
    overview: "Build a short nature quiz that responds to a player’s choices. Students use familiar Sabah plants or landscapes as subject matter while learning how events, conditions and variables work together in a block-based program.",
    activities: [
      "Write three questions with checked answers and feedback that explains what the player can learn from each answer.",
      "Connect the start event, answer choices and score variable. Add a branch for each answer and a clear end screen.",
      "Swap quizzes and test a correct answer, a wrong answer and a fresh start. Trace any unexpected score back to the responsible block.",
    ],
    takeaways: ["A playable nature quiz with explanatory feedback and a score that resets.", "A small test sheet for checking branches and fixing mistakes in the next coding project."],
  },
  "06-05": {
    overview: "Learn to read vocational course information closely enough to decide which details need verification before applying. Compare example routes by the practical work involved, entry requirements, assessment, travel and possible progression.",
    activities: [
      "Choose a type of work you would like to try and identify the practical skills that role uses.",
      "Compare two sample course descriptions in a table. Separate stated requirements from details the provider would need to confirm.",
      "Draft a short enquiry asking about a missing requirement, equipment, accessibility, fees or travel, then decide which route to investigate first.",
    ],
    takeaways: ["A shortlist of training routes linked to your interests and circumstances.", "A comparison sheet and a ready-to-adapt enquiry for a training provider."],
  },
  "06-19": {
    overview: "Design a short survey that can help a community group make one decision about access to learning. Work backwards from that decision so every question has a clear use and participants can answer without disclosing unnecessary personal details.",
    activities: [
      "Write the decision the survey will inform. Remove questions whose answers would not change that decision.",
      "Draft five neutral questions and test the answer choices for gaps, overlap and wording that assumes everyone has the same experience.",
      "Pilot the survey in pairs, note questions that need explanation and revise the introduction, choices and optional responses.",
    ],
    takeaways: ["A five-question pilot survey with a plain-language introduction.", "A revision record and a plan for summarising responses without identifying households."],
  },
  "06-26": {
    overview: "Plan a small shared garden around the realities of a community site. Consider water access, paths, shade, maintenance time and the people who will use the plot before deciding how much to plant in the first trial.",
    activities: [
      "Mark water points, walking routes and shaded areas on a site sketch. Set aside space for access and shared tools.",
      "Compare two watering arrangements by distance, materials and upkeep. Use the comparison to choose a manageable pilot area.",
      "Build a care rota and decide what to do when a volunteer is unavailable. Agree what the group will record during its first review.",
    ],
    takeaways: ["A labelled garden pilot plan and a low-cost materials estimate.", "A shared care rota with responsibilities and a review question for the group."],
  },
  "07-10": {
    overview: "Create a small set of product photographs that helps a buyer understand size, colour, finish and condition. Practise with daylight, a simple background and a phone, then pair the images with an accurate catalogue description.",
    activities: [
      "Compare an item near a window with the same item in direct light. Move the background and camera until the product edge and colour are clear.",
      "Take a main view, a detail view and a scale view. Check the three photographs together for consistency and distracting objects.",
      "Crop and label the selected images, then write a caption stating materials, size and what is included. Ask a partner which purchasing question remains unanswered.",
    ],
    takeaways: ["Three complementary product photographs and one catalogue caption.", "A repeatable shooting checklist for the next item in a small catalogue."],
  },
  "07-24": {
    overview: "Explore why an AI-generated answer can sound confident even when a detail is wrong. Students use facilitator-prepared examples and familiar reference material to investigate a claim without entering personal information or creating individual accounts.",
    activities: [
      "Read two prepared answers about a familiar topic. Highlight a claim that can be checked and a phrase that expresses uncertainty.",
      "Compare the claims with a trusted classroom reference. Mark what is supported, what is inaccurate and what still needs help from an adult.",
      "Rewrite an example question to remove identifying details and draw a poster showing when to check an answer or ask a trusted adult.",
    ],
    takeaways: ["An annotated comparison of an AI answer and a reference source.", "A class poster with practical habits for checking information and protecting privacy."],
  },
  "08-07": {
    overview: "Practise the short exchanges that keep a first job running smoothly. Use a fictional team assignment to move between an email, a spoken clarification and a handover without losing the task, owner or deadline.",
    activities: [
      "Turn a vague request into a short email with a subject line, purpose, action and completion time.",
      "Role-play receiving two competing instructions. Ask a specific clarification question and repeat the agreed priority back.",
      "Deliver a one-minute handover covering work completed, a blocker and the next action. Ask the listener to restate what happens next.",
    ],
    takeaways: ["An editable workplace email and a short handover outline.", "A set of clarification phrases that help confirm responsibility and timing."],
  },
  "08-14": {
    overview: "Build an evidence notebook a community group can use across several visits. Practise recording a specific observation and its limits so another reader can understand what was seen, where the information came from and what remains uncertain.",
    activities: [
      "Rewrite sample notes to separate a direct observation, a reported experience and an interpretation.",
      "Complete a notebook entry with date, general setting, source type and confidence. Remove identifying details that are unnecessary for the question.",
      "Compare two entries that appear to disagree. Record an alternative explanation and decide what further observation could resolve it.",
    ],
    takeaways: ["A reusable evidence-entry template and two worked examples.", "A short factual summary with a clearly stated limitation and follow-up question."],
  },
  "08-28": {
    overview: "Develop a small enterprise idea that can earn income while delivering a defined community benefit. Distinguish the person paying for the service from the person benefiting, then test whether the pilot can keep its financial and social promises.",
    activities: [
      "Map the customer, beneficiary and partner for an example service. Write one benefit each group has reason to value.",
      "Sketch the pilot’s activities, resources, income and costs. Identify the assumption most likely to make the idea unworkable.",
      "Choose a simple measure of benefit, decide how to collect it with consent and set a review point before expanding.",
    ],
    takeaways: ["A one-page social enterprise canvas for a small pilot.", "A pilot budget, one benefit measure and a question to test with a potential customer or partner."],
  },
  "09-11": {
    overview: "Prepare for a first trading day by connecting stock, display, prices and customer conversations. Work with a sample market space and a limited budget to practise decisions that must be made before opening and checked at the end of the day.",
    activities: [
      "Estimate how many units to bring under two sales scenarios and list the items needed for packing, display and taking orders.",
      "Lay out a mock stall with prices and product information visible. Role-play answering a question about an item or an unavailable size.",
      "Record a short set of sample sales and reconcile remaining stock with the opening count. Identify what you would change for a second market.",
    ],
    takeaways: ["A trading-day checklist, stock list and stall layout.", "A simple sales-and-stock record for reviewing demand after the market."],
  },
  "09-25": {
    overview: "Investigate how a classroom sensor turns a change in its surroundings into a reading. Students work with a facilitator and a low-voltage educational kit, compare repeated measurements and explain what the numbers can and cannot show.",
    activities: [
      "Identify the sensor, display and power parts on the kit’s guide. Follow the facilitator’s assembly check before taking a first reading.",
      "Predict what will happen when one classroom condition changes. Record a starting reading and repeat measurements while keeping the other conditions similar.",
      "Compare the readings with another group, describe any variation and suggest a fairer second test.",
    ],
    takeaways: ["A labelled kit diagram and a table of repeated readings.", "A short explanation connecting the sensor response to the tested change and one limit of the measurement."],
  },
  "10-09": {
    overview: "Select work samples that demonstrate a skill rather than simply listing it. A school project, practical task or volunteer contribution can become a useful portfolio item when the reader can see the challenge, your contribution and the result.",
    activities: [
      "Choose three examples for a particular role. For each example, name the skill it demonstrates and what evidence a reader can inspect.",
      "Write brief captions explaining the task, your role and the outcome. Check permission and remove personal or confidential details before sharing.",
      "Arrange the samples in an easy-to-open file or folder, then ask a peer to find evidence for one named skill without guidance.",
    ],
    takeaways: ["A small portfolio with three captioned work samples.", "A sharing checklist for access permissions, clear file names and tailoring the collection to a role."],
  },
  "10-16": {
    overview: "Practise presenting community findings in a way that invites disagreement and leads to a concrete decision. Use an example evidence set to distinguish the group’s observations from its interpretation and the action it recommends.",
    activities: [
      "Prepare a short account of the question, evidence and limits. Select one example that illustrates the finding without identifying a resident.",
      "Present the summary to a small group and invite an alternative interpretation. Note where participants agree and where more information is needed.",
      "Rank possible actions by likely benefit, effort and who can carry them out. Record the reason for the group’s preferred next step.",
    ],
    takeaways: ["A concise findings brief with its evidence and limitations.", "A ranked action list and a decision note that retains differing views."],
  },
  "10-23": {
    overview: "Set up a simple digital workflow for a local group planning an activity. Use fictional participants to explore how sign-ups, task assignments and progress updates fit together while keeping contact details visible only to people who need them.",
    activities: [
      "Map the steps from invitation to attendance, then decide which information is necessary at each step.",
      "Build a mock sign-up sheet and task board with owners, due dates and status. Use a fictional change to practise keeping the two records consistent.",
      "Compare what a coordinator, volunteer and participant should see. Test a sample handover and draft a short instruction for the next organiser.",
    ],
    takeaways: ["A sample sign-up sheet and reusable task-board layout.", "A role-based access checklist and a handover note for a community activity."],
  },
  "11-06": {
    overview: "Bring a specific enterprise decision to a peer discussion, such as changing packaging, explaining a service or adjusting an order size. Participants practise asking questions that reveal a buyer’s difficulty and weighing suggestions against their own time and budget.",
    activities: [
      "Present a sketch, price sheet or short service description and ask peers one focused question about it.",
      "Rotate through customer, presenter and observer roles. Record questions and observations separately from proposed solutions.",
      "Group the feedback, select three improvements and design one small test that could show whether the most important change helps.",
    ],
    takeaways: ["An annotated offer or price sheet with prioritised feedback.", "A three-change action list and a low-cost test with a review point."],
  },
  "11-20": {
    overview: "Prepare a short demonstration of an original digital story, quiz or classroom project. Students practise showing how something works, explaining one creative decision and acknowledging help or source material in a supportive, supervised setting.",
    activities: [
      "Choose a feature to demonstrate and write a short opening explaining who the project is for and what it does.",
      "Rehearse the demonstration with a partner and prepare a drawing or screenshot in case the live demonstration is unavailable.",
      "Show the work, answer one audience question and give another creator feedback about a specific feature and a possible next experiment.",
    ],
    takeaways: ["A demonstration outline and a backup visual for the project.", "A creator reflection naming a design choice, useful feedback and one idea for the next version."],
  },
  "12-04": {
    overview: "Turn a broad aim such as finding training or applying for work into actions you can take over the next 90 days. Build a plan around your available hours, travel and support, with room to change direction when an opportunity closes or new information appears.",
    activities: [
      "Choose one target and identify the evidence, documents or information needed for the first step.",
      "Work backwards from the target into three monthly milestones, then schedule a realistic first week with a specific action and completion check.",
      "Review the plan with a peer, mark one likely obstacle and write a fallback action. Draft the first enquiry or application task before finishing.",
    ],
    takeaways: ["A 90-day plan with weekly actions, milestones and review dates.", "A prepared first step and a recovery option for a missed or delayed opportunity."],
  },
  "12-11": {
    overview: "Review a community action plan against the priority it was meant to address. Use example records to assess progress, identify what changed for residents and decide which work to continue, revise or pause.",
    activities: [
      "Match each action to the original needs map and look for evidence of progress, including perspectives missing from the record.",
      "Compare planned responsibilities and dates with what happened. Discuss whether a delay came from timing, resources or an assumption that needs revisiting.",
      "Choose one manageable next action, identify who should be consulted and assign an owner, review date and sign of progress.",
    ],
    takeaways: ["A review sheet linking actions to community priorities and evidence.", "An updated action plan with a named responsibility, consultation step and review date."],
  },
  "12-18": {
    overview: "Help another community understand what it would take to adapt a local prototype. Share the conditions that made an idea useful, the parts that failed and the resources a new group would need before trying its own small version.",
    activities: [
      "Prepare a short case example covering the original problem, the prototype, the test and the evidence for what changed.",
      "Exchange examples with another group. Ask what would differ in its setting, including available people, materials, time and access.",
      "Write a handover note separating essential steps from adaptable ones. Agree on the first test and the information the receiving group could report back.",
    ],
    takeaways: ["A one-page prototype case note with evidence, costs and limitations.", "An adaptation checklist and a first-test plan for another community."],
  },
};

export const plan2027 = originalPlan2027.map((record) => {
  const curriculum = curriculumByDay[record.calendarDate.slice(5)];
  return {
    ...record,
    description: curriculum.overview,
    activities: curriculum.activities.join("\n"),
    takeaways: curriculum.takeaways.join("\n"),
  };
});
