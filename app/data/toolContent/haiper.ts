import type { ToolContent } from '~/types/toolContent'

export const haiperContent: ToolContent = {
  overview: `Haiper’s documentation describes short video generation from text or an image. In a text prompt the creator specifies both the scene and the movement. An image supplies a starting composition, leaving the prompt to describe how the shot changes. A public example can illustrate that difference even when current account access is uncertain.

## What Haiper’s video examples demonstrate

For a product demonstration, a short clip of a cup on a table is more revealing than a busy landscape. A handle that changes sides or a logo that drifts between frames can make an otherwise attractive result unusable. Review the shot at normal speed and pause on the frame where it will meet the next cut.

Use an original reference image with a recognizable object and ask for one simple camera movement. Look for changes to proportions and textures between the first and last frame.

The public guide describes the workflow. Verify that generation and export are currently available to your account before promising a delivery date.

## How to judge a usable clip

Decide which parts of the scene may change. In a shot meant to show camera movement, the cup should keep its shape while the background shifts. If the task is to show a pouring action, watch how the liquid and the container interact. Separate those two tests so you can tell which instruction caused a problem.

Save a local copy of any approved result along with the source image, prompt and export settings. A production schedule should include time to test the delivered file in the actual editor. A playable preview alone does not establish that the account can deliver the required resolution or format.`,
  sources: [
    { label: 'Haiper website', url: 'https://book.haiper.ai/haiper-video-generator' },
  ],
}
