# n8n Code-node snippets

These files are individual Code-node source snippets, not complete n8n workflow exports. They must be placed into the matching node in a separately configured workflow and tested with representative synthetic inputs.

## FINAL report HTML generator

- [final-report-html-generator.js](final-report-html-generator.js) — corrected report-rendering Code-node source from the supplied JASMINE SOC FINAL report work.
- The snippet reads the report context, builds the FINAL HTML report, and returns the rendered content as binary output for the downstream PDF-conversion path.
- It expects upstream fields such as incident context, investigation report, AI analysis, guardrail/evidence-verification results, analyst approval, audit history, and response-execution status.
- It is not a replacement for the full FINAL workflow: it does not retrieve Data Table rows, invoke Gotenberg, upload to S3, or persist report metadata.

## Validation and limits

- JavaScript syntax was parsed as an async Code-node body before publication.
- No production workflow was modified.
- No production credentials or live incident identifiers are included.
- Validate the input contract and binary output in a non-production n8n instance before use.
