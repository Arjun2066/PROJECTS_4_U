# GitHub User Activity CLI

A simple command-line application built with **Node.js** that fetches and displays the recent public activity of any GitHub user using the GitHub Events API.

This project was built to practice JavaScript fundamentals, asynchronous programming, API integration, error handling, and modular application architecture.

# GitHub User Activity CLI
# GitHub User Activity CLI

**Repository:** https://github.com/backend-glitch/PROJECTS_4_U/tree/main/JS_JS/GITHUB_USER_ACTIVITY_CLI

**Project URL:** https://roadmap.sh/projects/github-user-activity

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

- **JavaScript (ES Modules)**
- **Node.js**
- **GitHub REST API**
- Built-in Fetch API

No external dependencies are required.

## Project Structure

```text
GITHUB_USER_ACTIVITY_CLI/
│
├── app.js                  # Application entry point
├── monoApp.js              # Original monolithic implementation
├── package.json
├── README.md
│
├── services/
│   └── githubAPI.js        # GitHub API requests and error handling
│
└── utils/
    └── formatter.js        # Formats GitHub events for display
```

## Installation

Clone the repository:

```bash
git clone https://github.com/backend-glitch/PROJECTS_4_U.git
```

Navigate into the project directory:

```bash
cd GITHUB_USER_ACTIVITY_CLI
```

## Usage

Run the application with a GitHub username:

```bash
npm start --backend-glitch
```

Replace `backend-glitch` with any GitHub username.

Example output:

```text
Github Username : backend-glitch

Pushed 0 commit(s) tobackend-glitch/at ...
Pull request opened backend-glitch/at ...
Issue opened in backend-glitch/at ...

```

## Architecture

The project initially started as a monolithic application, with all logic contained in one JavaScript file.

It was later refactored into a modular structure:

- **app.js:** Handles CLI input, application execution, and terminal output.
- **services/githubAPI.js:** Handles API requests, response validation, and error propagation.
- **utils/formatter.js:** Converts GitHub event objects into readable messages.

The original monolithic implementation is retained in `monoApp.js` for architectural comparison.

## Concepts Practiced

- JavaScript modules (`import` and `export`)
- Asynchronous programming (`async` / `await`)
- Promises and Fetch API
- HTTP status codes
- Error handling (`try` / `catch` / `throw`)
- Optional chaining and nullish coalescing
- Command-line arguments (`process.argv`)
- Separation of concerns

## Future Improvements

- Support more GitHub event types.
- Add command-line options for filtering events.
- Add automated tests.
- Improve output formatting.
- Add pagination for retrieving more activity.

---
