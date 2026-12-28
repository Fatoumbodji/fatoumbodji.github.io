/* Checklist content (English). Edit the text here, not the code. */
window.MISSION_CHECKLIST={
 "ui": {
  "stage": "Stage: ",
  "point": "item",
  "sur": "of",
  "when": "Done when: ",
  "lab": {
   "done": "Done",
   "todo": "To do",
   "unsure": "Not sure"
  },
  "more": "Details",
  "act": "To do: ",
  "hint": "If in doubt, do the action: it will let you check.",
  "tool1": "Related tool (coming soon): ",
  "toolN": "Related tools (coming soon): ",
  "toolL": "Related tool: ",
  "start": "Start here",
  "next": "Next action",
  "goto": "Go to item ",
  "doneT": "Everything is in place",
  "doneX": "Follow up on changes and prepare acceptance testing. In an agile project, go through the list again for the next batch.",
  "pt": "item",
  "pts": "items",
  "faits": "done",
  "reset": "Reset all",
  "saved": "Your progress is not saved: it is lost when you close the page.",
  "printT": "Printable version",
  "cols": [
   "Stage",
   "Item to check",
   "Done when",
   "If not done",
   "Done"
  ],
  "printNote": "To save as PDF, use your browser’s Print function, then “Save as PDF”."
 },
 "S": [
  {
   "e": "Scope",
   "t": "Mission scoped: objective, scope, feasibility",
   "a": "Scope the mission",
   "d": "Write down the problem, the objective, what the mission covers and what it does not, and check that it can be done.",
   "l": [
    "Why: describe the problem or opportunity and the expected result, without naming the solution. If an idea is already on the table (for example “a paid plan”), note it separately as an assumption to test. Who is asking, and why now?",
    "Business objective, owned by the client: result, figure to track (measured when and how?), and who judges. The analyst gets it confirmed but does not guarantee it.",
    "My success: requirements that are validated, feasible, testable and linked to the objective. Who will judge my work?",
    "In / out / decide later. “In” means the mission, not the system. One line per user journey, with a sentence saying why.",
    "Feasible? Objectives, technology, existing systems, deadlines and budget. Assumptions (to be confirmed by the client) and main risks. Framework: linear or iterative? Fixed contract or exploration?"
   ],
   "f": "Scoping the mission (in French)",
   "k": {
    "Scoping the mission (in French)": "../../../fr/learning/toolbox/mission-scoping/"
   }
  },
  {
   "e": "Scope",
   "t": "People concerned are known",
   "a": "List the stakeholders",
   "d": "Name, role, expectations, interests (including opposition); user types; decision-makers.",
   "l": [
    "A stakeholder is not always an actor of the system.",
    "One contact person per user type."
   ],
   "f": "Stakeholders (in French)",
   "k": {
    "Stakeholders (in French)": "../../../fr/learning/toolbox/stakeholders/"
   }
  },
  {
   "e": "Scope",
   "t": "Other sources identified",
   "a": "List the requirement sources",
   "d": "What nobody says out loud: laws, standards, documents, the existing system, old requirements, how the field works today. Note whether each one is up to date.",
   "l": [],
   "f": "Requirement sources (in French)",
   "k": {
    "Requirement sources (in French)": "../../../fr/learning/toolbox/requirement-sources/"
   }
  },
  {
   "e": "Scope",
   "t": "System, actors and context defined",
   "a": "Define the system and its context",
   "d": "Treat the system as a black box: draw its boundary, not its inside.",
   "l": [
    "Actors: people or systems that interact with it",
    "Three zones on a context diagram: the system (what you build or change), its context (what it exchanges with), and the rest of the world"
   ],
   "f": "Define the system context"
  },
  {
   "e": "Elicit",
   "t": "Needs gathered from each person and each source",
   "a": "Choose an elicitation technique",
   "d": "Pick the technique that fits the situation, then have your notes reviewed.",
   "l": [
    "Choose by situation (see the decision tree) and combine several, not just the usual one",
    "Look for what is left unsaid and for error cases (observation, study of the existing system, usage scenarios)",
    "Ask about four types of requirements: functional (including data), quality, constraints, transition (training, data migration, service continuity)",
    "Have interviewees review the notes before you analyse them"
   ],
   "f": "Which elicitation technique? · Quality requirements and constraints"
  },
  {
   "e": "Analyse",
   "t": "Requirements compared, gaps handled",
   "a": "Compare the requirements and negotiate if needed",
   "d": "Compare requirements with each other and with the documents. If you find a contradiction or a gap, negotiate, then record it (see the box).",
   "l": [],
   "f": "Handling a conflict"
  },
  {
   "e": "Analyse",
   "t": "Priorities set",
   "a": "Prioritise the requirements",
   "d": "Prioritise requirements that have the same level of detail.",
   "l": [
    "1. Set the goal and constraints of the prioritisation",
    "2. Set the criteria: business value, urgency, effort or cost, dependencies, risk. Importance and urgency are different things",
    "3. Choose who takes part",
    "4. Choose the technique (P1 to P4, MoSCoW, impact and cost score). Scores help the discussion; they are not exact measures"
   ],
   "f": "Prioritising requirements"
  },
  {
   "e": "Specify",
   "t": "Requirements written, business terms defined",
   "a": "Write the requirements and define business terms",
   "d": "One shared template: ID, description, origin, objective, importance, urgency, version. A glossary with one definition per term.",
   "l": [
    "Clear, short, checkable (SMART); say what, not how",
    "Put figures on qualities (“easy to use” becomes a training time and an accepted number of errors)",
    "Glossary: include units, formats and abbreviations"
   ],
   "f": "A good requirement · Glossary"
  },
  {
   "e": "Validate",
   "t": "Requirements well written (verification)",
   "a": "Review with the verification checklist",
   "d": "Check the form before asking others for their opinion.",
   "l": [
    "Complete, consistent, no duplicates, error cases covered",
    "No orphan requirement: each one traces to a need, and each need is covered",
    "No imposed solution; each requirement can be checked and measured",
    "Data: who creates, reads, updates and deletes each item? (mind legal retention periods)",
    "For user stories: independent, negotiable, valuable, estimable, small, testable (INVEST)"
   ],
   "f": "Verify and validate"
  },
  {
   "e": "Validate",
   "t": "Requirements confirmed by those concerned (validation)",
   "a": "Validate by review or prototype",
   "d": "Get each person’s agreement and record it: who, when, which version.",
   "l": [
    "Client: they meet the need and should bring the expected effect; assumptions about the context are reasonable",
    "Developers: feasible and can be estimated within deadline and budget",
    "Testers: checkable, and the test work is agreed",
    "Each requirement has an acceptance criterion (given, when, then)",
    "How formal the sign-off is depends on the framework: a message is enough in agile; a regulated sector needs a formal procedure"
   ],
   "f": "Verify and validate"
  },
  {
   "e": "Manage",
   "t": "Traceability and versions in place",
   "a": "Link and version",
   "d": "Link each requirement to its origin and its tests; keep a baseline (document or backlog).",
   "l": [
    "Links: original need, general and detailed requirements, dependent requirements, design and code, tests",
    "Analyse a change before accepting it; its links stay “to recheck” until checked",
    "Keep requirements up to date after delivery"
   ],
   "f": "Traceability matrix · Change request"
  }
 ],
 "W": [
  "the problem and business objective (figure, judge) are written, the three lists filled in, feasibility checked, assumptions noted, and the sponsor has confirmed in writing (a message is enough)",
  "stakeholder table (role, expectations, interests), decision-makers identified",
  "list of non-human sources, with how up to date each one is",
  "list of actors and context diagram drawn",
  "every stakeholder and source consulted, needs noted (including quality and error cases); notes reviewed by the people interviewed",
  "contradictions settled and recorded",
  "requirements ranked against known criteria, with the people concerned",
  "each requirement follows the template; qualities have figures; terms, units and formats are defined",
  "form checklist passed: complete, consistent, no orphans, no imposed solution, checkable",
  "client, developers and testers have agreed (date and version noted); each requirement has its acceptance criterion",
  "each requirement linked to its origin and tests, a baseline kept, a change process defined"
 ],
 "boxes": [
  [
   "If two requirements contradict each other (at any stage):",
   "identify the type of conflict (subject, interest, value, structure), negotiate, decide, then record the origin, parties, views, alternatives, decision and reason."
  ],
  [
   "If a requirement changes:",
   "measure the impact (documents, code, tests), get a decision, update, trace and inform. Also check whether a new actor appears, and explain the reason for the change to those concerned. Reread the scoping sheet too if the objective, scope or budget changes."
  ]
 ],
 "printBox": [
  [
   "If two requirements contradict each other:",
   "identify the type of conflict, negotiate, decide, record the decision and its reason."
  ],
  [
   "If a requirement changes:",
   "measure the impact (documents, code, tests), get a decision, update, trace and inform. Also check whether a new actor appears, and explain the reason for the change to those concerned. Reread the scoping sheet too if the objective, scope or budget changes."
  ]
 ]
};
