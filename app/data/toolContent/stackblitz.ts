import type { ToolContent } from '~/types/toolContent'

export const stackblitzContent: ToolContent = {
  overview: `An interactive documentation example can let readers change a component and see the result without installing the project locally. Keep dependencies small so the first edit arrives quickly.

A package that expects a native binary or a particular operating system deserves a separate compatibility check.

## How StackBlitz works

Startup is fast because there is no VM to provision, no container to pull and no dependency cache to warm on a remote host; the whole thing boots in the page. It is private because your files stay local to the browser session until you choose to save or share them.

WebContainers runs JavaScript and WebAssembly, so anything requiring a native binary, a system library, a compiled toolchain or a non-JavaScript runtime will not work. Python, Ruby, Go, Rust, Java, Postgres, Redis and Docker are all out of scope. Ecosystem tooling that shells out to native binaries, which includes a meaningful fraction of packages that use node-gyp, esbuild native fallbacks or Puppeteer with a bundled Chromium, may fail or behave oddly. Teams whose work is exclusively JavaScript and TypeScript on the frontend or on Node will barely notice; teams that need a polyglot environment will hit a wall quickly.

Within its supported scope, StackBlitz is excellent for several specific jobs. The second is teaching and workshops, where an instructor shares a link and every student has an identical working environment in seconds with no installation instructions to debug. The third is rapid prototyping, for frontend work: the platform ships starters for React, Vue, Angular, Svelte, Solid, Next.js, Nuxt, Astro, Vite and plain TypeScript, plus full-stack templates that run a Node server alongside the client. The fourth is reviewing and interviewing, where a shared live editor is more useful than a static code snippet.

The editor is built on Code OSS, the open-source core of VS Code, so the interface, keybindings and many extensions are familiar. Dev server output appears in an embedded preview pane with hot module replacement, and the URL of a running project can be shared so others see the live app rather than the code. Projects can be connected to GitHub repositories for saving and sharing.

CodeSandbox moved toward real cloud VMs using Firecracker microVMs, which lets it run almost anything including native builds and long-lived servers, at the cost of a cold start, compute billing and source code living on someone else's infrastructure. GitHub Codespaces and Gitpod are full remote development machines with the same trade-offs plus deeper Git integration and the ability to run any language. Replit is broader and more community-oriented, with built-in hosting and database add-ons aimed at shipping small apps. CodePen remains the lightweight choice for HTML, CSS and JavaScript snippets without a build step.

Browser resources constrain project size: a very large dependency tree can exhaust available memory in the tab, and performance depends on the user's own machine rather than on a datacentre. Long-running background processes and persistent databases are not part of the model. There is no self-hosted option comparable to what Gitpod offers, so organisations with strict code custody requirements still have to accept that project files are stored on the vendor's service even though execution is local.

StackBlitz fits documentation teams that want runnable embedded examples, framework and library maintainers who need instant bug reproductions, educators running coding workshops, frontend engineers prototyping ideas, and anyone who wants to try a framework without installing a toolchain. It does not fit backend teams working outside Node, data or machine learning projects, mobile app development, or any workflow that depends on containers, databases or native binaries.`,
  sources: [
    { label: 'StackBlitz website', url: 'https://webcontainers.io/' },
  ],
}
