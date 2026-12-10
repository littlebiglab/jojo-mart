# JoJo Mart development rules

**Request → Implement → Basic testing → Approval → Commit and Push**

- Keep the existing HTML, CSS, and JavaScript, Google Sheets catalog, and GitHub Pages hosting.
- Prioritize iPad landscape, bilingual play, and the child's experience. Follow the [product specification](docs/product-spec.md) and [historical design decisions](docs/design-decisions.md).
- Make the smallest change that satisfies the request. Preserve existing behavior, catalog contracts, image paths, and production browser storage unless an approved change requires otherwise.
- Run a few functional checks for the feature and nearby flows. Use the local fixture server and a separate browser profile when testing would affect catalog data or preferences.
- Use Git for recovery. Routine changes can use the current branch without a pull request. Get owner approval before committing and pushing the reviewed change or editing the production catalog or Pages settings.
- Update relevant notes and the changelog briefly. Revisit frameworks, databases, security, automated suites, and deployment process if the project becomes commercial.
