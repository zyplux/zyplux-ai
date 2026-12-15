# m1. [Compiling MDX documents into section elements](m1-sections.test.ts)

## m1.1 grouping content under level-two headings

### m1.1.1 wraps each level-two heading and its body in a section element

### m1.1.2 centers a lone intro paragraph inside its section

### m1.1.3 exports the frontmatter fields alongside the content

### m1.1.4 leaves a document without the sections flag untouched

## m1.2 reading layout attributes from headings

### m1.2.1 reads an id and layout tokens from the heading suffix

### m1.2.2 rejects an unknown section attribute

### m1.2.3 supports centered and slim section attributes

### m1.2.4 rejects formatted section headings

## m1.3 preserving section body content

### m1.3.1 preserves lists and code after the introduction

### m1.3.2 rejects module exports inside a section

### m1.3.3 supports quotes and sections without introductions

### m1.3.4 preserves multiple introductory paragraphs

## m1.4 updating insight metadata

### m1.4.1 reloads metadata changes while preserving body-only updates
