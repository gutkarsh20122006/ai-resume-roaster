export function getMockRoast() {
  return {
    score: 62,
    feedback: [
      {
        category: 'Content',
        title: 'Vague experience bullets',
        body: 'Your experience section lists responsibilities but lacks measurable outcomes. Replace generic duties with accomplishments that include metrics, scale, or impact.',
      },
      {
        category: 'Formatting',
        title: 'Inconsistent spacing',
        body: 'The spacing between sections is uneven, which makes the resume harder to scan. Use consistent margins and section headers throughout.',
      },
      {
        category: 'Impact',
        title: 'Missing achievements',
        body: 'Recruiters look for results. Add 2-3 strong bullet points that show how you moved the needle for previous teams or products.',
      },
      {
        category: 'Keywords',
        title: 'Weak keyword density',
        body: 'The skills section is thin. Mirror the language from target job descriptions to improve ATS matching without keyword stuffing.',
      },
      {
        category: 'Structure',
        title: 'Summary is forgettable',
        body: 'Your summary reads like everyone else’s. Lead with your specialty, years of experience, and the value you bring to a specific role.',
      },
    ],
  }
}
