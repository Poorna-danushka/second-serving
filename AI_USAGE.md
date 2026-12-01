# AI usage in Part 1

ChatGPT/Codex prepared the React Native starter, implemented account requests, session handling and screens, wrote the unit tests and drafted the setup guide. The native platform scaffold comes from the React Native Community template.

During development, TypeScript rejected the initial test mocks because they referenced an undeclared global identifier. The generated tests were corrected to use globalThis.fetch and the type check was rerun.

Student review: record any changes you personally make and why as the project develops. Before submission, describe a real correction you made and explain the implementation in your own words.
