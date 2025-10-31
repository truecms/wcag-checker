objective
Create a TypeScript CLI named wcag-ai-checker that audits web pages or component HTML against WCAG 2.2 at Level A, AA, or AAA. Use Playwright and axe-core for automated checks, then emit AI task files per success criterion with links to the W3C spec.

deliverables
1) package.json with scripts: build, audit:url, audit:component, codex:prep, codex:run.
2) tsconfig.json using ES2022 modules.
3) src/ with cli.ts, runner.ts, collectors/page.ts, collectors/component.ts, analyzers/{colour,focus,targets}.ts, reporters/{json,markdown}.ts.
4) checklists/wcag22.yaml including at least these success criteria: 1.1.1, 1.3.1, 1.4.3, 1.4.11, 2.1.1, 2.4.7, 2.4.11, 2.4.12, 2.5.7, 2.5.8, 3.2.6, 3.3.7, 3.3.8, 3.3.9.
5) prompts/system.md, prompts/criterion.md, prompts/onefile-superprompt.md, prompts/codex-scaffold.md.
6) scripts/run-codex-on-prompts.sh.
7) examples/component.html and styles.css for a demo.

acceptance criteria
- Running `pnpm audit:url https://example.com --level AA` generates `.wcag-ai/prompts/*.md`.
- axe results are embedded as JSON along with at least one screenshot.
- 2.5.8 checks compare pointer targets to 24x24 CSS px or apply the spacing exception.
- Focus related prompts include data to assess 2.4.11, 2.4.12, and 2.4.13.
- Reports produce Markdown and JSON stubs prior to AI runs.
- Every success criterion entry has the W3C normative URL.

references
- WCAG 2.2 specification and Quick Reference.
