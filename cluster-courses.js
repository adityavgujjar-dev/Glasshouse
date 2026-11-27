const makeQuizQuestion = (prompt, answer, distractors, explanation) => ({ prompt, answer, distractors, explanation })

function buildQuiz(clusterName, dayIndex, title, detail) {
  const stems = [
    [`In ${title}, which action best demonstrates understanding of the topic?`, 'Explain the concept, apply it to the case facts, and identify a practical next step', ['Give a memorized definition without application', 'Ignore the case facts', 'Choose a solution before identifying the need'], 'A strong DECA answer connects an accurate concept to the case and a defensible action.'],
    [`A case about ${title.toLowerCase()} provides incomplete information. What should a competitor do first?`, 'Ask or identify the missing fact that directly affects the decision', ['Invent the missing detail', 'Use a one-size-fits-all answer', 'Ignore the evidence gap'], 'Clarifying or documenting missing information prevents unsupported assumptions.'],
    [`Which statement best reflects responsible ${clusterName} practice?`, 'Use accurate evidence and explain benefits, risks, and trade-offs', ['Make an unsupported guarantee', 'Hide a material limitation', 'Choose speed without checking facts'], 'Evidence and trade-offs support ethical, client-centered decisions.'],
    [`What is the best way to analyze a ${title.toLowerCase()} scenario?`, 'Classify the issue, evaluate evidence, and match a concept to the desired outcome', ['Rely only on intuition', 'Memorize an unrelated example', 'Start by choosing an answer without reading the prompt'], 'A structured analysis identifies the real issue before selecting an action.'],
    [`How should ${title.toLowerCase()} terminology be used in a role-play?`, 'Use only terms that clarify the recommendation and explain them in plain language', ['Use every possible term regardless of relevance', 'Avoid explaining unfamiliar terms', 'Change the answer to fit a favorite term'], 'Relevant, understandable language improves clarity and credibility.']
  ]
  const quiz = []
  for (let i = 0; i < 15; i += 1) {
    const [promptTemplate, answer, distractors, explanation] = stems[i % stems.length]
    if (i < 5) {
      quiz.push(makeQuizQuestion(promptTemplate, answer, distractors, explanation))
    } else if (i < 10) {
      quiz.push(makeQuizQuestion(`Which study or application step best strengthens knowledge of ${title.toLowerCase()}?`,
        i % 2 === 0 ? 'Create a changed-example problem and explain the reasoning' : 'Retrieve the concept from memory, check it, and retry later',
        i % 2 === 0 ? ['Copy the answer repeatedly', 'Skip the explanation', 'Only reread the title'] : ['Memorize the answer letter', 'Review only the correct option', 'Retake without analysis'],
        'Active retrieval and varied examples build transferable understanding.'))
    } else {
      quiz.push(makeQuizQuestion(`Day ${dayIndex + 1} application: which next step is most useful after completing ${detail.toLowerCase()}?`,
        'Identify one missed idea, correct it with evidence, and schedule a focused retry',
        ['Move to a new topic without review', 'Memorize only one correct response', 'Assume the skill is mastered'],
        'Targeted correction prevents repeated mistakes and supports steady progress.'))
    }
  }
  return quiz
}

function buildBriefing(clusterName, title, detail) {
  return [
    `${title} is a major knowledge area for the ${clusterName} exam. A strong answer begins by identifying the situation, the decision-maker, and the desired result. Separate what is known from what must be inferred; a fact in the prompt should be used as evidence, not merely repeated. The result is a defensible explanation that connects the concept to a practical outcome.`,
    `Build a mental model before attempting questions or a role-play. Define the central concept in one sentence, list the factors that can change the result, and identify the evidence a leader or customer would use. For ${title.toLowerCase()}, use examples to distinguish a correct application from a definition that happens to sound relevant but does not solve the case.`,
    `Use a process: classify the issue, retrieve the relevant knowledge, evaluate alternatives, select a response, and explain why it is appropriate. ${detail} This sequence prevents a strong vocabulary answer from becoming disconnected from the prompt. It also helps you compare choices that may all contain accurate information but have different purposes.`,
    `The most common error is applying the right concept at the wrong level. A broad strategy is not useful unless it explains a specific action; a single example is not proof of a general rule; and a high-level definition does not answer how a decision affects a stakeholder. State the connection explicitly: concept, fact, consequence, and next step.`,
    `Practice visual analysis alongside text. Group terms into purpose, people, process, evidence, risk, and outcome. Sketch a small chart or decision sequence before answering. This creates an accessible structure under time pressure and reveals missing information earlier.`,
    `Transfer the idea to a changed scenario. Replace one fact, stakeholder, or constraint and ask whether the recommendation would still fit. If it changes, explain why. If it does not change, identify which principle is stable. This type of variation is a stronger preparation method than repeating the exact answer to the same question.`,
    `Role-play communication should be concise, respectful, and evidence-based. Present the concept in plain language, explain its benefit and limitation, and connect it to the client or organization. If data is missing, say what must be verified and how it would affect the decision instead of manufacturing precision.`,
    `Finish each study block with recall and a short correction. Close the notes, explain the central idea, solve a new example, and write one sentence describing when the concept should and should not be used. This ensures ${title.toLowerElseCase ? title.toLowerCase() : title.toLowerCase()} moves from recognition to practical recall.`
  ]
}

const clusterSpecs = {
  core: {
    name: 'Business Administration Core',
    detail: 'Universal business knowledge for DECA members.',
    topics: ['Business foundations', 'Economics and markets', 'Communication', 'Decision making', 'Career and work readiness', 'Business law and ethics', 'Operations and customer service', 'Human resources', 'Technology and data', 'Financial literacy', 'Marketing foundations', 'Global and risk management', 'Integrated practice', 'Exam tune-up'],
  },
  bma: {
    name: 'Business Management & Administration',
    detail: 'Leadership, operations, HR, and organizational strategy.',
    topics: ['Management fundamentals', 'Leadership styles', 'Organizational structure', 'Human resources', 'Project management', 'Operations planning', 'Business communication', 'Decision analysis', 'Information management', 'Business law and ethics', 'Change management', 'Strategic planning', 'Management case practice', 'Final role-play and exam prep'],
  },
  entrepreneurship: {
    name: 'Entrepreneurship',
    detail: 'Opportunity, business models, funding, risk, and growth.',
    topics: ['Entrepreneurial mindset', 'Opportunity recognition', 'Customer discovery', 'Market research', 'Value proposition', 'Business models', 'Pricing and unit economics', 'Marketing launch', 'Operations and suppliers', 'Funding and finance', 'Legal structure and risk', 'Scaling and innovation', 'Pitch and case practice', 'Final pitch and exam prep'],
  },
  hospitality: {
    name: 'Hospitality & Tourism',
    detail: 'Guest experience, lodging, food service, travel, and operations.',
    topics: ['Hospitality industry fundamentals', 'Customer experience', 'Service quality', 'Lodging operations', 'Food and beverage service', 'Travel and tourism', 'Revenue management', 'Sales and marketing', 'Human resources', 'Safety and risk', 'Sustainability and accessibility', 'Technology and guest data', 'Hospitality case practice', 'Final role-play and exam prep'],
  },
  marketing: {
    name: 'Marketing',
    detail: 'Consumers, brands, promotion, channels, research, and campaigns.',
    topics: ['Marketing fundamentals', 'Marketing environments', 'Consumer behavior', 'Market research', 'Segmentation and targeting', 'Brand strategy', 'Product and service planning', 'Pricing strategy', 'Promotion and advertising', 'Channels and distribution', 'Digital and social marketing', 'Campaign measurement and ethics', 'Marketing case practice', 'Final role-play and exam prep'],
  }
}

function makeCourse(spec, clusterKey) {
  return spec.topics.map((title, dayIndex) => {
    const detail = `${title}: concepts, evidence, application, and a 15-question check.`
    const graphs = [
      [{ label: 'Learn', value: 25 }, { label: 'Practice', value: 25 }, { label: 'Review', value: 10 }],
      [{ label: 'Core concept', value: 35 }, { label: 'Case evidence', value: 30 }, { label: 'Recommendation', value: 35 }],
      [{ label: 'Recall', value: 40 }, { label: 'Application', value: 35 }, { label: 'Communication', value: 25 }],
      [{ label: 'Know', value: 30 }, { label: 'Analyze', value: 45 }, { label: 'Explain', value: 25 }]
    ]
    return {
      title,
      detail,
      roadmap: [`Review the ${title.toLowerCase()} vocabulary`, `Work through a real ${spec.name} example`, `Compare correct and incorrect applications`, `Complete the 15-question check`],
      briefing: buildBriefing(spec.name, title, detail),
      chartTitle: `Day ${dayIndex + 1} learning balance`,
      chartNote: 'Illustrative study mix; adjust time toward your weakest skill.',
      unit: 'min',
      graph: graphs[dayIndex % graphs.length],
      quiz: buildQuiz(spec.name, dayIndex, title, detail),
      conclusion: `By the end of this lesson, explain ${title.toLowerCase()} accurately, apply it to a changed example, and defend a practical next step.`,
      visualAids: [
        { title: 'TOPIC MODEL', type: 'flow', items: ['Issue', 'Evidence', 'Concept', 'Action', 'Outcome'] },
        { title: 'DECISION CHECK', type: 'grid', items: ['Need', 'Risk', 'Resource', 'Result'] },
        { title: 'RESPONSE ROUTINE', type: 'compare', items: ['Clarify', 'Explain', 'Recommend', 'Confirm'] }
      ]
    }
  })
}

window.decaClusterCourses = {
  finance: { name: 'Finance', detail: 'Financial statements, credit, investing, banking, and planning.', key: 'finance', days: window.decaDailyContent },
  core: { name: 'Business Administration Core', detail: 'Universal business knowledge and communication.', key: 'core', days: makeCourse(clusterSpecs.core, 'core') },
  bma: { name: 'Business Management & Administration', detail: 'Leadership, operations, HR, and strategy.', key: 'bma', days: makeCourse(clusterSpecs.bma, 'bma') },
  entrepreneurship: { name: 'Entrepreneurship', detail: 'Opportunity, business models, funding, and growth.', key: 'entrepreneurship', days: makeCourse(clusterSpecs.entrepreneurship, 'entrepreneurship') },
  hospitality: { name: 'Hospitality & Tourism', detail: 'Guest experience, lodging, travel, and operations.', key: 'hospitality', days: makeCourse(clusterSpecs.hospitality, 'hospitality') },
  marketing: { name: 'Marketing', detail: 'Consumers, brands, promotion, channels, and campaigns.', key: 'marketing', days: makeCourse(clusterSpecs.marketing, 'marketing') }
}
