import type { BlogPostData } from '~/types/blog'

export const bestToolsForTeachers: BlogPostData = {
  slug: 'best-tools-for-teachers',
  image: '/images/blog-image/best-tools-for-teachers.webp',
  title: 'Teaching tools for a lesson students can revisit',
  description: 'Build one lesson that works live and as a replay. Check whether a student on a phone can follow the demonstration and submit the exercise.',
  published: true,
  publishedAt: '2026-10-04',
  updatedAt: '2027-01-01',
  content: [
    'A student joins halfway through a spreadsheet lesson. They can see the finished chart, but the instructor has already explained how to select the data. A recording helps only if the student can find that step and repeat it.',
    'Think of the lesson as three things students need at different times. They need a demonstration while the idea is new, a task when they are ready to try it, and feedback when their result differs from the example. A single hour-long video asks the student to search for all three.',
    '**Plan around the exercise.** Give learners a small file with a date column, a sales column and one empty row. Ask them to produce a chart and explain what happened to the gap. This tells you more about their understanding than a playback counter.',
    '**Give the gap a meaning.** On Monday the shop sold six books. Tuesday has no entry because the register failed. Wednesday has a recorded zero because the shop was closed. Ask the class which day they can safely describe as having no sales. A chart that makes both days look identical opens a useful discussion about missing data.',
    'For a live class in [Livestorm](/tools/livestorm), pause before making the chart and invite learners to predict the result. Write down the time when you select the data. Use that time in the replay instructions.',
    'Save a second copy of the workbook at the point just before you insert the chart. A late arrival can start there and take part in the discussion. Later, the student can return to the original file and practice selecting the range independently. Give the files names that distinguish the starting point from the partially completed exercise.',
    'For hosted video in [Wistia](/tools/wistia), play a short sample on a phone. Check that the selected cells are visible and that spoken instructions make sense without relying on pointer movement. Use the [transcript editor](https://support.wistia.com/en/articles/8274062-transcripts-and-captions) to correct technical terms in the captions.',
    'Wistia’s documentation points out a detail that matters if you distribute a permanent video file. Correcting a transcript won’t change captions already burned into a saved video. Review the vocabulary before exporting that version. A corrected transcript on the course page won’t help a student watching the older file offline.',
    '**Reconstruct the lesson** in [Thinkific](/tools/thinkific) or [LearnWorlds](/tools/learnworlds). Put the starter file above the video and the expected result below the exercise. Ask a colleague to submit a deliberately incorrect chart using a learner account. Find out how they will see your feedback.',
    'A useful reply could be “Tuesday’s register failed. Your chart shows zero sales. How would you make the missing information visible?” A mark alone tells the learner to try again without identifying the misunderstanding. Look at where the comment appears when the learner comes back and whether they can submit a revised chart beside it.',
    'When comparing [teaching platforms](/categories/education), give extra weight to the step students need to repeat on their own. In this example, a clearly labeled file and a minute marker can be more useful than another recording feature.',
  ],
}
