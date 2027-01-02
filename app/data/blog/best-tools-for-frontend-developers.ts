import type { BlogPostData } from '~/types/blog'

export const bestToolsForFrontendDevelopers: BlogPostData = {
  slug: 'best-tools-for-frontend-developers',
  image: '/images/blog-image/best-tools-for-frontend-developers.webp',
  title: 'Frontend review tools for a bug you can reproduce',
  description: 'Use a deploy preview, a pinned comment and a regression check to turn a vague mobile layout complaint into a verifiable fix.',
  published: true,
  publishedAt: '2026-10-18',
  updatedAt: '2027-01-01',
  content: [
    '“The button disappeared” can mean a missing element, a sticky footer covering it or an input that pushed the action below the keyboard. Asking for a screenshot is a start. You also need the exact build, viewport and interaction that produced it.',
    'The order of events often distinguishes a CSS problem from a state problem. A button can exist on the first render, disappear while the app validates an address and come back outside the visible part of the page. A cropped screenshot taken at the end can make all three states look identical.',
    '**Give the reviewer a build.** With [Netlify](/tools/netlify), [Deploy Previews](https://docs.netlify.com/deploy/deploy-types/deploy-previews/) let a reviewer open a version associated with a pull or merge request. Record the commit alongside the link so later changes to the branch don’t erase the context.',
    'Include the route and the data needed to reach it. A checkout with two short product names may fit on screen, while a three-line product name pushes the order summary over the action. Keep a small test fixture with the same line lengths and no customer details. It gives the next developer a stable starting point even after the catalog changes.',
    'Use [BugHerd](/tools/bugherd) for annotations on the page. A report worth copying into an issue might read “iPhone Safari, portrait, 390 CSS pixels wide. Add two items, open checkout and focus the postcode. With the keyboard open the Continue button sits behind the order summary.”',
    '**Find out which box moved.** Inspect whether the button is still in the document after the postcode field receives focus. If it is, compare its bounding rectangle with the visible viewport and the rectangle of the sticky summary. Scroll the nearest container by hand. Seeing the button briefly appear under an overlay is a useful clue about where the space needs to be reserved.',
    '**Check what a screenshot misses.** Try reaching the action with a keyboard. Increase text size, switch to a long translation and return to the page after a failed submission. Save the smallest sequence that reproduces the problem as a regression test.',
    'A browser test that checks only that a button exists will happily pass while another element covers it. Have the test reach the form through the same interactions as the reviewer, activate the button and assert that the next step appears. A narrow desktop viewport is useful for catching layout regressions, but it won’t reproduce every interaction with a mobile keyboard.',
    'An interactive demo in [Storylane](/tools/storylane) can illustrate the intended flow for stakeholders. A page monitor such as [Browse AI](/tools/browseai) can flag a change to public content. For this particular bug, close the issue only after someone repeats the failing steps on a real device.',
    'Leave a short verification note on the issue with the device, browser, fixed build and result. Mention whether the test also covered a failed postcode lookup. Someone looking into the next checkout problem can then tell whether they have rediscovered the original bug or found a new path to a similar symptom.',
    'When comparing [web development tools](/categories/web-development), ask which one preserves the evidence you currently lose between feedback and verification.',
  ],
}
