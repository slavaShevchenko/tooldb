import type { ToolContent } from '~/types/toolContent'

export const aiderContent: ToolContent = {
  overview: `For a small refactor, start from a clean branch and include the implementation, tests and a representative caller. Ask for the change in one reviewable step.

A passing test suite can still miss a breaking change to a public component. Read the resulting diff before accepting it.

## How Aider works

Language models have finite context windows, and a real codebase does not fit in one. Naive tools either stuff the whole project into the prompt and pay for the tokens, or rely on the user to attach files manually. The model therefore understands the shape of the project, the names and signatures it might need to call, and where things live, without reading every line.

Other modes ask for a whole updated file, or for a unified diff format, and the right choice depends on the model you are using and the size of the change. Aider validates that edits applied cleanly and reports when they did not. Every change is committed to Git automatically with a message that summarises what was done, which means you can review, revert or cherry-pick AI work with ordinary Git commands. A sensible workflow is a dedicated branch for AI-assisted changes, reviewed and squashed before merging.

Aider works with hosted APIs from OpenAI, Anthropic, Google, DeepSeek, Mistral, OpenRouter, Groq and others, and it also works with locally served open-weight models through Ollama, llama.cpp, or any OpenAI-compatible endpoint. You supply your own API key, so cost is whatever your provider charges for the tokens consumed, and there is no middleman markup. First, it lets you choose a model based on current quality and price rather than on what a vendor has bundled. Second, it allows fully offline operation for codebases that cannot leave the machine, which is a hard requirement in some regulated and defence-adjacent environments.

## Terminal Pair Programming

You can add and drop files from the conversation, run shell commands with the output fed back to the model, ask for an explanation before making a change, and use voice input to dictate requests. There is a browser-based UI available as an option, and Aider can integrate with editor workflows by watching files, but the terminal remains the primary surface. Watch mode and scripting support let you drive Aider from CI or from a file of instructions, which opens batch refactoring use cases.

You pay only for model inference, which can be nothing at all if you run a local model. Quality is entirely dependent on the model you connect; Aider does not improve a weak model, and cheap models produce edits that fail to apply or that misunderstand intent. Large multi-file refactors can still go wrong, and the automatic commit habit means you need branch discipline to avoid polluting history.

Aider fits experienced developers who live in a terminal, teams that want to control which model touches their code, organisations with restrictions on sending source to a specific vendor, and anyone doing scripted or batch refactoring across a repository. It fits solo engineers and small teams who want AI assistance without adding another subscription.`,
  sources: [
    { label: 'Aider website', url: 'https://aider.chat' },
  ],
}
