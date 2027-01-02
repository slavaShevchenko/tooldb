import type { ToolContent } from '~/types/toolContent'

export const logrocketContent: ToolContent = {
  overview: `A customer says their basket emptied after they went back a page. Start with the sequence of actions around that moment and check which error appeared first. Reproduce the issue with test data before writing a fix. A recording alone may hide timing or network conditions that triggered the failure.

## How LogRocket works

The developer-focused approach distinguishes LogRocket from general session replay tools. LogRocket captures all this context alongside session replay, providing complete debugging information. Every console.log, console.error, and console.warn appears alongside session replay with timestamps correlating to user actions. When a user encounters an error, developers see the exact console output leading to the problem.

Network request monitoring reveals API and resource issues. LogRocket captures all HTTP requests — API calls, resource loads, WebSocket connections — with headers, payloads, responses, and timing information. For React applications using Redux, LogRocket captures state changes alongside user actions. Developers see how application state evolved during sessions, what data was present when errors occurred, and how state changes correlate with user behavior.

Error tracking automatically captures JavaScript errors with context. When errors occur, LogRocket records stack traces, user actions leading to errors, browser information, and session context. Page load times, time to interactive, API response times, and custom performance metrics reveal how applications perform for real users. Teams identify performance regressions, understand which users experience slow performance, and correlate performance with user behavior and conversion.

## Performance Monitoring

LogRocket integrates with React, Redux, Vue, Angular, and other frameworks, capturing framework-specific data like component render times, state changes, and routing events. Support teams receive bug reports and watch sessions showing exact reproduction steps. Developers see the issue occurring with complete technical context.

Teams identify sessions by user ID, email, or custom attributes, enabling investigation of specific user issues. LogRocket records iOS and Android app sessions with native interaction capture, crash reporting, and performance monitoring. Mobile teams debug issues and optimize mobile experiences with the same developer-focused capabilities.

Teams configure what data gets captured and retained, balancing debugging needs with privacy requirements.`,
  sources: [
    { label: 'LogRocket website', url: 'https://logrocket.com' },
  ],
}
