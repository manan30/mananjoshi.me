# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- Hiring managers and recruiters evaluating Manan for engineering opportunities.
- Engineering leaders and founders looking for a product-minded engineer who can own meaningful work across the stack.
- Technical peers exploring Manan's projects, writing, open-source work, and professional experience.

Visitors should leave with a concrete understanding of what Manan does, the range and quality of work he has shipped, and how to contact him when there is a relevant opportunity or reason to connect.

## Product Purpose

`mananjoshi.me` is Manan Joshi's canonical professional presence. It brings his profile, career journey, selected projects, technical writing, resume, and public engineering footprint into one place.

The site succeeds when it communicates Manan's capabilities without requiring visitors to reconstruct them from disconnected profiles, gives each audience credible evidence at the depth they need, and makes relevant outreach straightforward.

## Positioning

Manan is a product-minded software engineer and builder with experience spanning frontend engineering, web architecture, full-stack product development, APIs, AI tooling, open-source packages, and technical education. He works on large user-facing platforms at Hearst Autos, has held senior engineering responsibility, and independently takes ideas through implementation into clear, useful shipped products.

The differentiator is not a single framework or job title. It is the combination of product judgment, frontend depth, system-level thinking, and demonstrated ability to build across layers while caring about the quality of the final user experience.

## Operating Context

Visitors commonly arrive with limited time and different levels of technical depth. They can scan the home page, inspect selected work and its live demonstrations or source, review the chronological career journey, read technical articles, open the resume, and continue to public profiles or email.

The site is a public, statically generated web experience. Content is managed through Contentful, while project links and GitHub metadata connect claims to public evidence.

## Capabilities and Constraints

- Core routes cover the home page, projects, career journey, article index, and individual articles.
- Contentful is the operational source for profile, project, journey, and article content.
- `public/resume.pdf` is the canonical downloadable resume within this repository.
- Public demos, repositories, npm packages, articles, employment history, and profile links should remain connected to the claims they support.
- Some projects are explicitly sunsetted; their status must not be hidden or misrepresented.
- There is no first-party contact form. Outreach currently continues through email or linked public profiles.
- Future work must not invent employers, responsibilities, testimonials, customers, adoption figures, performance claims, project status, or other proof.
- Private or confidential employer and project information must not be introduced without explicit approval.

## Brand Commitments

- Use the name **Manan Joshi**.
- Present Manan as a builder at heart and a product-minded engineer without underselling the breadth, seniority, or ownership demonstrated by the evidence.
- Preserve the public profile image, resume, professional history, project record, writing, and social/profile links as core identity assets.
- Personal details already confirmed in the profile—an interest in space and space travel, long drives, and cricket—may be used to show personality when relevant, but should not displace the professional story.
- Keep claims confident, specific, and evidence-backed rather than inflated or generic.

## Evidence on Hand

- Current professional profile and biography in Contentful, including frontend engineering and web architecture work at Hearst Autos.
- A chronological Contentful career record that includes senior software engineering experience, research and teaching experience, internships, and formal computer science and computer engineering education.
- Curated shipped work in `src/services/contentful/projectsData.ts`, including AI products, interactive web applications, developer tools, open-source packages, and a publishing platform.
- Public demos, GitHub repositories, npm packages, and live GitHub metadata linked from project entries where available.
- Technical articles in Contentful covering React Native authentication, monorepos and npm packages, Vite migration, Svelte, React, and Three.js.
- The downloadable resume at `public/resume.pdf` and the profile image at `public/profile-image.jpg`.
- Public GitHub, LinkedIn, Stack Overflow, Medium, social, and email links in the site source.

No testimonials, customer logos, verified audience metrics, or formal case studies are currently present. Future work must not fabricate them.

## Product Principles

1. **Show the range without diluting the story.** Connect broad technical scope to a clear identity as a product-minded engineer who ships complete experiences.
2. **Lead with proof.** Support important claims with real work, career history, writing, source code, packages, or live demonstrations.
3. **Serve multiple depths of evaluation.** Make the core story fast to understand while giving technical and professional visitors paths to inspect details.
4. **Be ambitious and exact.** Communicate seniority, ownership, and impact confidently, but never outrun the available evidence.
5. **Make connection easy.** Keep a clear path to the resume, relevant profiles, and direct outreach.

## Accessibility & Inclusion

Public-facing work should target WCAG 2.2 AA. Preserve keyboard access, visible focus states, reduced-motion support, semantic structure, readable contrast, and responsive access across mobile and desktop.
