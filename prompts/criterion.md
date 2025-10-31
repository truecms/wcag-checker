success criterion: {{SC_ID}} {{SC_NAME}} (Level {{LEVEL}})
normative link: {{NORMATIVE}}

context
- mode: page or component
- html: embedded
- automated evidence: axe and analyser outputs, screenshots if referenced
- target: conformance at Level {{LEVEL}}

artefacts
- AXE: {{AXE}}
- FOCUS: {{FOCUS}}
- TARGETS: {{TARGETS}}
- COLOUR: {{COLOUR}}

html-under-test
```html
{{HTML}}
```

task
1) State pass, fail, needs_review, or not_applicable for {{SC_ID}}.
2) List evidence with selectors and explain why it passes or fails, referencing the normative link.
3) Provide concrete remediation as CSS, HTML, or ARIA changes.
4) For needs_review, list exactly what a human must inspect.

output
```json
{
  "sc": "{{SC_ID}}",
  "level": "{{LEVEL}}",
  "status": "<pass|fail|needs_review|not_applicable>",
  "evidence": [],
  "remediation": [],
  "notes": []
}
```

then provide a short bullet summary.
