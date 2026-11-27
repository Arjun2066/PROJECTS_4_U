# GitHub User Activity CLI

A simple command-line application built with **Node.js** that fetches and displays the recent public activity of any GitHub user using the GitHub Events API.

This is a solution to the [GitHub User Activity](https://roadmap.sh/projects/github-user-activity) challenge from [roadmap.sh](https://roadmap.sh/).

## Features

- Fetches recent public GitHub activity for any username.
- Displays repository names and event timestamps.
- Supports multiple event types:
  - Push Events
  - Pull Request Events
  - Issues Events
  - Other GitHub events
- Handles common errors:
  - Invalid GitHub username
  - API rate limits and access restrictions
  - GitHub server errors
  - Network connection failures
  - Users with no recent public activity

## Tech Stack

- JavaScript (ES Modules)
- Node.js
- GitHub REST API
- Built-in Fetch API

No external dependencies are required.

## Project Structure

```text
GITHUB_USER_ACTIVITY_CLI/
│
├── app.js
├── monoApp.js
├── package.json
├── README.md
│
├── services/
│   └── githubAPI.js
│
└── utils/
    └── formatter.js
```

## Installation

Clone the repository:

```bash
git clone https://github.com/backend-glitch/PROJECTS_4_U.git
```

Navigate to the project directory:

```bash
cd PROJECTS_4_U/JS_JS/GITHUB_USER_ACTIVITY_CLI
```

## How to Run

Provide a GitHub username as a command-line argument:

```bash
npm start -- backend-glitch
```

Replace `backend-glitch` with any GitHub username.

## Example Output

```text
Github Username : backend-glitch

Pushed 0 commit(s) to backend-glitch/repository at ...
Pull request opened in backend-glitch/repository at ...
Issue opened in backend-glitch/repository at ...
```

*Output depends on the user's recent public GitHub activity.*

## Architecture

The project was initially implemented using a monolithic architecture, with all application logic contained in a single JavaScript file.

It was later refactored into a modular architecture to improve code organization and separation of concerns.

- **app.js:** Handles CLI input, application execution, and terminal output.
- **services/githubAPI.js:** Handles GitHub API requests, response validation, and error propagation.
- **utils/formatter.js:** Formats GitHub event objects into readable messages.
- **monoApp.js:** Original monolithic implementation, retained for architectural comparison.

## Concepts Practiced

- ES Modules (`import` and `export`)
- Asynchronous programming (`async` / `await`)
- Promises and Fetch API
- HTTP status codes
- Error handling (`try` / `catch` / `throw`)
- Optional chaining and nullish coalescing
- Command-line arguments (`process.argv`)
- Separation of concerns
- Modular application architecture

## Future Improvements

- Support additional GitHub event types.
- Add command-line options for filtering events.
- Implement automated tests.
- Improve terminal output formatting.
- Add pagination support.

---

**Challenge:** [roadmap.sh/projects/github-user-activity](https://roadmap.sh/projects/github-user-activity)

**Repository:** [GitHub User Activity CLI](https://github.com/backend-glitch/PROJECTS_4_U/tree/main/JS_JS/GITHUB_USER_ACTIVITY_CLI)