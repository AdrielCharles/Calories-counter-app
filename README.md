# Calorie Counter

This project is a modern JavaScript/TypeScript calorie counter and fitness application. It serves as a showcase for integrating powerful testing frameworks like Playwright for robust end-to-end browser automation and Vitest for fast unit and integration testing. A key focus of this project is the exploration and utilization of AI agents for automated test generation and management, leveraging Playwright's experimental Multi-Client Protocol (MCP) features. It also incorporates `@testing-library/dom` to promote user-centric testing practices for UI components.

## Features
 
*   **Calorie & Fitness Tracking**: A web-based application to help users track their daily calorie intake and fitness activities.
*   **End-to-End Testing**: Utilizes Playwright for reliable and fast browser automation across Chromium, Firefox, and WebKit.
*   **Unit & Integration Testing**: Employs Vitest for a rapid and feature-rich testing experience for smaller code units and integrations.
*   **AI-Powered Test Generation**: Integrates with various AI agents (e.g., Claude, Copilot, Opencode, VSCode) through Playwright's MCP to assist in generating and managing test suites.
*   **Comprehensive Reporting**: Includes Playwright's HTML reporter for detailed test results visualization and various Vitest reporters for flexible output formats.
*   **Test Seed Management**: Supports Playwright seed files for setting up initial test environments for AI-driven test generation.
*   **User-Centric UI Testing**: Incorporates `@testing-library/dom` to write tests that resemble how users interact with the application.

## Installation
 
To set up the project locally, follow these steps:

1.  **Clone the repository**:
   ```bash
   git clone https://github.com/AdrielCharles/project.git
   cd project
   ```
2.  **Install dependencies**:
   ```bash
   npm install
   # or
   yarn install
   ```

## Usage

*   **Run Playwright Tests**:
   ```bash
   npx playwright test
   ```
*   **Open Playwright HTML Report**:
   ```bash
   npx playwright show-report
   ```
*   **Run Vitest Tests**:
   ```bash
   npx vitest
   ```
*   **Generate Playwright Agent Configurations**:
   This project includes tools to generate configurations for various AI agents to interact with Playwright's MCP. Refer to the `node_modules/playwright/lib/agents/generateAgents.js` file for details on how these agents are configured.

## License

This project is licensed under the MIT License. See the LICENSE.md file for details.
