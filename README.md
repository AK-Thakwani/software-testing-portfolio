# Software Testing Portfolio

Coursework by Akshay Kumar covering manual test design, browser automation, and performance testing.

| Project | What it covers |
| --- | --- |
| [Manual testing](manual-testing/Manual_Test_Cases_and_Execution.docx) | SauceDemo and Adactin Hotel test cases, test cycles, and execution evidence in Jira AIO Tests. |
| [Playwright automation](playwright-automation/) | JavaScript tests for Adactin Hotel with page objects and a shared fixture. Exercises login, hotel search, booking, and itinerary flows. |
| [JMeter performance testing](jmeter-performance-testing/JMeter_Performance_Test_Report.pdf) | Apache JMeter exercises covering HTTP requests, timers, and response-time analysis. |

## Run the Playwright tests

Use a registered Adactin demo account. Set the environment variables listed in [`.env.example`](playwright-automation/.env.example) in your shell. The example file lists variable names and is not loaded automatically. The booking test additionally requires the demo app's test card number.

```sh
cd playwright-automation
npm ci
npx playwright install chromium
npm test
```

The archived assignment's saved run reported a failed end-to-end booking case. The suite has not been re-verified against the live demo with test credentials. The JMeter deliverable is a report.


The public manual-testing report masks credentials and private test inputs in its screenshots.
