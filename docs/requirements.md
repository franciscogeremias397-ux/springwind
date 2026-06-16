# Requirements

## Goal

Build the MVP for the WeChat mini program "可问春风" with a soft cultural visual style, local divination/report generation, record saving, and share-ready brand assets.

## Functional Requirements

- Provide a home page for entering a question, category, and optional birthday.
- Generate a local spring-wind style report without requiring a backend service.
- Show the result with a concise interpretation, wind image details, zodiac reference, reality analysis, and practical advice.
- Save reports locally and display saved records.
- Support WeChat share cards with a cover image.
- Generate a brand share poster with fixed main copy, rotating poetic copy, and a mini program code area.

## Non-Functional Requirements

- Do not commit secrets, environment files, private keys, or access tokens.
- Keep the first version lightweight and suitable for WeChat DevTools preview/upload.
- Avoid backend dependencies in the MVP.
- Keep prediction language non-absolute and include safety boundaries for sensitive scenarios.

