# SOFTWARE REQUIREMENTS SPECIFICATION (SRS)
## Personal Portfolio Website — Version 1.0

**Document Status:** Baseline requirements  
**Project Type:** Personal software engineering portfolio  
**Primary Audience:** Recruiters, internship coordinators, employers, freelance clients, and other developers  
**Frontend Technology:** React + Vite  
**Styling:** CSS  
**Initial Data Source:** Static local JavaScript data  
**Deployment:** After implementation, testing, and review  
**Version:** 1.0

---

# 1. Introduction

## 1.1 Purpose

This document defines the functional requirements, non-functional requirements, content standards, technical constraints, implementation approach, testing criteria, and maintenance expectations for a personal portfolio website.

The website will present the owner's background, software development skills, projects, engineering interests, and professional contact information.

The portfolio must serve as a credible professional identity for internship and software engineering job applications while remaining easy to understand, update, extend, and maintain.

## 1.2 Project Vision

Build a modern, dark-themed, responsive personal portfolio that communicates:

- Who the owner is.
- What the owner is learning and building.
- Which technologies the owner can genuinely use.
- What problems the owner's projects aim to solve.
- Which projects are complete and which are still in progress.
- How employers, recruiters, and collaborators can make contact.

The website should demonstrate attention to frontend quality, component organization, accessibility, honest project presentation, and professional communication.

## 1.3 Project Objectives

The system shall:

1. Establish a professional online presence.
2. Support applications for internships and software engineering positions.
3. Showcase practical software projects with accurate descriptions.
4. Make skills and technical interests easy to understand.
5. Provide direct access to GitHub, LinkedIn, and professional email.
6. Work on desktop, tablet, and mobile devices.
7. Be straightforward to maintain as skills, projects, and contact information change.
8. Provide a foundation for future enhancements without introducing unnecessary complexity in Version 1.

## 1.4 Intended Users

### Primary audience

- Recruiters and hiring managers.
- Internship coordinators.
- Software engineering employers.
- Potential freelance clients.
- Developers and collaborators.

### Website owner

The owner needs to update text, project descriptions, technology lists, images, and professional links by editing organized project files.

## 1.5 Definitions

- **Portfolio:** A public website presenting the owner's background and work.
- **SPA:** Single-page application.
- **Component:** A reusable part of a React interface.
- **Responsive design:** A layout that adapts to different screen sizes.
- **Static data:** Information stored in project files rather than retrieved from a backend.
- **V1:** The first intentionally limited release.
- **Placeholder:** Temporary content that must be replaced before publication.
- **Project status:** An honest description of whether a project is completed, in progress, or otherwise available.

---

# 2. Scope

## 2.1 Included in Version 1

The portfolio shall include:

1. A responsive navigation bar.
2. A Home/Hero section.
3. An About section.
4. A Skills section.
5. A Projects section.
6. A Contact section.
7. A footer.
8. The owner's profile photograph.
9. Project descriptions, technology information, and genuine project screenshots.
10. Professional contact and profile links.
11. Mobile-friendly navigation and appropriate interaction behavior.
12. Basic search-engine metadata and social-sharing metadata.
13. Accessible, maintainable frontend code.
14. Testing and deployment preparation.
15. Documentation describing how to run and maintain the project.

## 2.2 Explicitly Excluded from Version 1

The following features shall not be implemented in the initial release:

- Backend API or server-side application.
- Database.
- Admin dashboard or content management system.
- User authentication or authorization.
- Contact form requiring backend processing.
- Email-sending service or message inbox.
- Online CV upload management.
- Blog or article management system.
- Page builder.
- Complex animation framework.
- Unnecessary UI libraries or backend infrastructure.

The public website shall use local static content. The owner will update content through source files and redeploy when necessary.

These exclusions are intentional scope decisions, not missing requirements.

## 2.3 Future Enhancements

The architecture should not prevent future improvements such as:

- A downloadable CV when it is ready.
- Individual project detail pages.
- Engineering case studies.
- A backend-powered contact form.
- A protected content management dashboard.
- A database-driven portfolio.
- Additional languages.
- Analytics or other carefully selected integrations.

These are future possibilities, not V1 commitments. They must not delay the initial portfolio.

---

# 3. Stakeholders and Content Governance

## 3.1 Stakeholders

| Stakeholder | Interest |
|---|---|
| Portfolio owner | Accurate presentation and easy maintenance |
| Recruiters and employers | Clear skills, project evidence, and contact information |
| Freelance clients | Evidence of practical work and professional communication |
| Website visitors | Usability, accessibility, and reliable links |

## 3.2 Content Accuracy

All public content must be truthful, understandable, and supported by the owner's actual experience.

The implementation must not invent:

- Employment history.
- Certifications.
- Awards.
- Academic results.
- Completed project features.
- Production deployments.
- User counts or business results.
- Professional experience.
- Contact information.
- Social profile URLs.

Where information is unavailable, Gemini shall use a clearly identified placeholder and ask the owner to supply the missing information.

## 3.3 Profile Identity

The site shall use the following identity:

**Name:** Abaynew Dessie

**Location:** Bahir Dar, Ethiopia

**Primary headline selected for the design:**

"Software Engineering Student and Full-Stack Developer"

The owner must verify that this headline accurately reflects their current abilities before publication. If a more conservative description is preferred, "Software Engineering Student and Aspiring Full-Stack Developer" is an approved alternative.

Do not change the headline silently.

---

# 4. Functional Requirements

## FR-01: Navigation

The website shall provide navigation links to:

- Home
- About
- Skills
- Projects
- Contact

Requirements:

1. Navigation links shall point to the corresponding section IDs.
2. Clicking a navigation link shall take the visitor to the intended section.
3. The active navigation state, if implemented, shall accurately reflect the visitor's location.
4. The navigation shall remain usable on mobile devices.
5. If a mobile menu is implemented, it shall open and close reliably.
6. The mobile menu shall close after a section link is selected.
7. Keyboard users shall be able to operate the navigation.
8. The navigation shall not obscure important content when jumping to sections.

## FR-02: Home/Hero Section

The Hero section shall introduce the owner immediately.

It shall include:

- The owner's name.
- The selected professional headline.
- A concise introduction.
- The owner's profile photograph.
- A primary button linking to Projects.
- A secondary button linking to Contact.
- A brief location or internship-interest statement, where accurate.

### Initial content draft

"Hi, I'm Abaynew Dessie.

Software Engineering Student and Full-Stack Developer

I build web applications to solve real problems, combining thoughtful frontend experiences with structured backend logic. I'm continuously developing my skills in software engineering, application architecture, and database design.

Explore My Projects · Get in Touch

Bahir Dar, Ethiopia · Open to internship opportunities"

The owner must review the statements about experience and internship availability before publication.

Requirements:

1. The headline and introduction shall be readable without excessive scrolling.
2. Calls to action shall navigate to their intended sections.
3. The profile photograph shall have appropriate alternative text.
4. Text and photograph shall adapt to smaller screens.
5. Decorative effects shall not reduce readability or performance.

## FR-03: About Section

The About section shall communicate the owner's education, interests, learning direction, and professional goals.

### Initial content draft

"I'm a Software Engineering student at Bahir Dar University with a growing interest in full-stack web development and software architecture.

I enjoy turning ideas into practical applications, understanding how systems work behind the scenes, and learning how to design software that is organized, reliable, and maintainable.

Through my projects, I'm developing my skills in frontend development, backend programming, database design, API development, and software testing.

My goal is to become a capable software engineer who builds useful solutions to real-world problems and continuously improves through hands-on experience."

Requirements:

1. Content shall use short, readable paragraphs.
2. The section shall be visually consistent with the overall site.
3. Statements shall reflect the owner's real background and current goals.
4. The section shall not invent work experience or achievements.

## FR-04: Skills Section

The Skills section shall present the technologies and technical areas the owner can discuss honestly.

Potential skills to verify before publication:

- **Languages:** JavaScript, PHP, HTML, CSS.
- **Frontend:** React, Vite, responsive CSS.
- **Backend:** Laravel, REST API development.
- **Database:** MySQL, relational database design.
- **Tools:** Git, GitHub, Visual Studio Code.

These are proposed categories and content, not a requirement to claim proficiency in every listed technology.

Requirements:

1. The owner shall be able to confirm every published skill.
2. Skills shall be grouped into meaningful categories.
3. Skills shall not use arbitrary percentage-based proficiency bars.
4. The interface shall not claim that a technology is mastered merely because it was used in a tutorial.
5. New skills shall be addable without restructuring the entire interface.
6. The section shall use text labels and, if appropriate, simple technology icons.
7. Icons shall not be the only means of identifying a technology.

## FR-05: Projects Section

The Projects section shall showcase practical work through reusable project cards.

Each project card shall support:

- Project name.
- Short description.
- Relevant technologies.
- Project screenshot or thumbnail.
- Current status.
- GitHub repository link, if available.
- Live demonstration link, if available.

Requirements:

1. Projects shall be rendered from a centralized local data source.
2. Adding a project shall not require duplicating the card component.
3. Missing optional links shall not break the layout.
4. A link shall only be displayed when a real, verified destination exists.
5. Project status shall be visible and understandable.
6. Screenshots shall represent the actual application.
7. Project descriptions shall distinguish intended functionality from implemented functionality.
8. The layout shall support a growing collection of projects.
9. Project cards shall remain readable on narrow screens.

### Project A: Smart School System

**Description:**

"A school management web application designed to organize student registration and administrative review workflows."

**Status:** In progress.

**Implementation note:** The frontend has been developed using sample or mock data. Backend development and API integration are still in progress.

Only features that have actually been implemented and verified may be presented as completed.

**Technology list:** Confirm the actual technologies used before publishing.

### Project B: Cultural Clothing E-commerce

**Description:**

"An e-commerce application concept for showcasing cultural clothing and supporting product discovery and seller workflows."

**Status:** In progress.

**Implementation note:** The frontend has been developed using sample or mock data. Backend development and API integration are still in progress.

Do not claim that live purchasing, payments, delivery processing, or production seller workflows are available unless they have been implemented and verified.

**Technology list:** Confirm the actual technologies used before publishing.

### Project Evidence

For each project, the owner should provide:

- Genuine screenshots.
- The correct repository URL, if public.
- The live URL, if deployed.
- An accurate technology list.
- A clear description of completed work.
- A clear explanation of work still in progress.

If a screenshot or URL has not been supplied, Gemini must leave a clearly named placeholder instead of fabricating one.

## FR-06: Contact Section

The Contact section shall allow visitors to contact the owner through existing professional channels.

It shall display:

- Professional email address.
- GitHub profile link.
- LinkedIn profile link.
- A short professional invitation.

### Initial content draft

"## Let's Connect

I'm interested in internship opportunities, software engineering roles, and opportunities to learn by building useful software.

If you're working on an interesting project or looking for someone motivated to grow as a developer, I'd be glad to connect."

The owner must supply the actual email address and profile URLs.

Requirements:

1. Email links shall use the appropriate `mailto:` destination.
2. GitHub and LinkedIn links shall use verified URLs.
3. External links shall behave consistently and securely.
4. The section shall remain usable without JavaScript-based form processing.
5. No nonfunctional contact form shall be displayed.
6. The site shall not imply that a message has been sent when no messaging service exists.

## FR-07: Footer

The footer shall include:

- The owner's name or a concise identity label.
- A copyright notice using an appropriate current year.
- Optional links to the main sections or professional profiles.

Requirements:

1. The footer shall be visually consistent with the page.
2. Links shall work correctly.
3. The copyright year shall not become permanently outdated.

## FR-08: Profile Photograph and Media

The portfolio shall use the owner's actual profile photograph.

Requirements:

1. The owner must provide the photograph.
2. Images shall have sensible dimensions and appropriate formats.
3. Images shall be optimized for web delivery.
4. Important images shall have meaningful alternative text.
5. Decorative images shall not create unnecessary screen-reader noise.
6. Project images shall not be replaced with unrelated stock imagery presented as genuine project evidence.
7. Images shall be stored in a clearly organized location.

## FR-09: Search and Social Metadata

The website shall provide basic metadata, including:

- Page title.
- Meta description.
- Responsive viewport configuration.
- Appropriate theme color.
- Social-sharing metadata where practical.
- A favicon or simple site identity icon.

Requirements:

1. Metadata shall accurately describe the website.
2. The page title shall identify the portfolio owner and professional purpose.
3. The metadata shall not contain invented claims.
4. A social preview image shall only use an appropriate, available asset.

---

# 5. User Experience and Visual Design

## 5.1 Design Direction

The approved direction is:

- Dark and modern.
- Professional rather than overly decorative.
- Single scrolling page.
- Clear section hierarchy.
- Consistent spacing and typography.
- Responsive layouts.
- Subtle interaction and animation.
- Strong readability and accessible contrast.

The site should feel polished without sacrificing speed, clarity, or maintainability.

## 5.2 Design System

Before constructing every section, establish reusable design tokens for:

- Background colors.
- Surface and card colors.
- Primary and secondary text colors.
- Accent color.
- Border colors.
- Typography.
- Spacing.
- Border radius.
- Shadows.
- Content width.
- Responsive breakpoints.
- Transition duration.

Use CSS custom properties where appropriate so that future visual changes can be made centrally.

Do not introduce many competing colors, fonts, gradients, or animation styles without a clear design reason.

## 5.3 Responsive Behavior

The site shall support:

- Desktop screens.
- Tablets.
- Mobile phones.

Requirements:

1. No horizontal overflow shall occur at supported viewport sizes.
2. Text shall remain readable on small screens.
3. Navigation shall adapt to narrow screens.
4. Project cards shall reflow into appropriate columns.
5. Buttons and links shall have usable touch targets.
6. Images shall scale without distortion.
7. The Hero section shall remain understandable without relying on side-by-side desktop layouts.

## 5.4 Interaction and Animation

Animations may be used for subtle transitions, hover states, and section entry effects.

Requirements:

1. Animations shall be purposeful and restrained.
2. Important content shall not depend on animation to become visible.
3. Interactions shall work without a mouse.
4. Reduced-motion preferences shall be respected.
5. Animations shall not introduce significant layout shifts or performance problems.
6. Unnecessary animation libraries shall be avoided.

---

# 6. Technical Architecture

## 6.1 Technology Stack

The initial release shall use:

- React for UI components.
- Vite for development and production builds.
- JavaScript for application logic.
- CSS for styling.
- Git for version control.
- GitHub for repository hosting, if the owner chooses.
- A suitable static hosting platform for deployment.

A backend, database, or external content service is not required.

## 6.2 Application Architecture

The application shall follow a simple component-based architecture.

The main application shall compose the page sections rather than contain every detail in one large component.

Repeated content, especially project cards, shall be data-driven.

The project shall avoid unnecessary abstractions. A component should be extracted when it improves clarity, reuse, testing, or maintainability.

## 6.3 Proposed Project Structure

The exact structure may be adjusted if there is a clear technical reason, but it should remain simple and understandable.

```text
my-portfolio/
├── public/
│   ├── images/
│   │   ├── profile-photo.jpg
│   │   └── projects/
│   ├── favicon.svg
│   └── cv.pdf                 # Only when a real CV is ready
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Skills.jsx
│   │   ├── Projects.jsx
│   │   ├── ProjectCard.jsx
│   │   ├── Contact.jsx
│   │   └── Footer.jsx
│   ├── data/
│   │   ├── projects.js
│   │   └── skills.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── README.md
└── SRS.md
```

The `cv.pdf` file is optional and shall not be created with fabricated content. The owner may add it later.

## 6.4 Data Management

Portfolio content shall be stored in appropriate local files.

Examples:

- Skills shall be maintained in a skills data file if that improves organization.
- Projects shall be maintained in a project data file.
- Shared UI elements shall use reusable components.
- Contact information may be maintained in a clearly documented configuration or content module.

Avoid duplicating the same content across multiple files.

Do not add a database simply to store information that rarely changes.

## 6.5 Dependency Management

1. Prefer the standard React and Vite setup.
2. Avoid dependencies that do not provide meaningful value.
3. Document any additional library and its purpose.
4. Keep dependencies compatible with the installed project.
5. Do not replace the existing toolchain without a clear reason.
6. Never commit API secrets or private credentials.

## 6.6 Error Handling

The website does not need backend error handling in V1, but it shall still be resilient to common frontend issues.

Examples include:

- Missing image files.
- Missing optional project URLs.
- Empty optional content.
- Incorrect navigation targets.
- Failed production builds.
- Broken external links.

The application shall not crash because an optional project link is missing.

---

# 7. Non-Functional Requirements

## NFR-01: Maintainability

The codebase shall:

- Use descriptive names.
- Keep components reasonably focused.
- Separate content from presentation when useful.
- Avoid unnecessary duplication.
- Use consistent formatting and file naming.
- Avoid oversized components that are difficult to understand.
- Include useful setup and maintenance instructions.
- Allow projects and skills to be updated without redesigning the page.

## NFR-02: Performance

The website shall load efficiently on typical mobile and desktop connections.

Requirements:

1. Avoid unnecessary packages.
2. Optimize images.
3. Avoid large animations and unnecessary JavaScript.
4. Use production build optimization.
5. Avoid preventable layout shifts.
6. Lazy-load below-the-fold images where appropriate.
7. Validate performance with available browser tools before release.

## NFR-03: Accessibility

The target is WCAG 2.2 Level AA for the main visitor journeys.

Requirements include:

- Semantic HTML.
- Logical heading order.
- Keyboard-accessible navigation.
- Visible focus states.
- Sufficient text and interface contrast.
- Appropriate image alternative text.
- Meaningful link labels.
- Accessible mobile-menu behavior.
- Respect for reduced-motion preferences.
- Usability at browser zoom levels.
- No reliance on color alone to communicate project status.

Automated checks shall be supplemented by manual keyboard and visual testing.

## NFR-04: Security

Even though V1 has no backend, the site shall follow basic web security practices.

Requirements:

1. Do not store secrets in frontend source files.
2. Do not introduce unsafe HTML rendering without a justified, safe implementation.
3. Verify external destinations.
4. Avoid untrusted dynamic script injection.
5. Use HTTPS on the deployed site.
6. Do not request or collect unnecessary personal information.
7. Do not include fake login forms, message forms, or other nonfunctional security-sensitive interfaces.

## NFR-05: Compatibility

The site shall be tested in current versions of major browsers, including Chrome, Edge, Firefox, and Safari where available.

It shall also be tested on mobile browsers where practical.

## NFR-06: Reliability

The website shall:

- Build successfully for production.
- Load its main sections without runtime errors.
- Display content if an optional project URL is absent.
- Avoid broken local asset paths.
- Provide working navigation and verified contact links.

## NFR-07: Usability

Visitors should be able to understand the owner's professional identity and find projects or contact information quickly.

The visual hierarchy should make the main content and calls to action obvious.

## NFR-08: Privacy

The site shall not collect visitor data through a backend, tracking system, or contact form in V1.

Any optional third-party service added later must be reviewed for necessity and privacy implications.

---

# 8. Implementation and Delivery Plan

Development shall proceed incrementally. The owner should be able to run and inspect the application at each stage.

## Phase 1: Requirements and Content Preparation

- Confirm the requirements.
- Verify the profile headline.
- Review the About content.
- Verify skills.
- Prepare accurate project descriptions.
- Gather genuine screenshots.
- Gather professional contact URLs.
- Identify missing content as placeholders.

**Exit condition:** Required content is identified, and missing information is clearly documented.

## Phase 2: Project Setup

- Verify Node.js, npm, and Git.
- Create or inspect the React + Vite project.
- Install dependencies.
- Run the development server.
- Confirm the starter page works.
- Initialize Git and make an initial commit when ready.

**Exit condition:** The project runs locally without setup errors.

## Phase 3: Design System

- Establish CSS variables.
- Select typography and color tokens.
- Define spacing and layout rules.
- Establish responsive breakpoints.
- Define button, card, and link styles.

**Exit condition:** The visual foundation is consistent and reusable.

## Phase 4: Page Structure

Implement the page in manageable steps:

1. Navbar.
2. Hero.
3. About.
4. Skills.
5. Projects.
6. Contact.
7. Footer.

Each section shall be checked before proceeding to the next.

**Exit condition:** All required sections render and navigation works.

## Phase 5: Interactions

- Implement mobile navigation if needed.
- Add working section links.
- Add verified external links.
- Add restrained interactions.
- Verify keyboard and reduced-motion behavior.

**Exit condition:** All visible controls have a real, defined behavior.

## Phase 6: Testing and Refinement

- Run production builds.
- Check browser console errors.
- Check responsiveness.
- Check navigation and external links.
- Verify content accuracy.
- Check accessibility.
- Optimize images.
- Review performance.
- Fix identified defects.

**Exit condition:** The release acceptance criteria are met or remaining limitations are explicitly documented.

## Phase 7: Deployment

- Select a suitable static hosting platform.
- Confirm the production build.
- Configure the repository and deployment process.
- Deploy only after testing.
- Verify the public website and all important links.

**Exit condition:** The deployed website works as expected.

## Phase 8: Maintenance

- Keep project information current.
- Add new projects only when there is meaningful evidence to show.
- Update technology lists honestly.
- Replace placeholders with verified information.
- Retest after substantial changes.
- Keep dependencies and documentation reasonably current.

---

# 9. Testing Requirements

## 9.1 Functional Testing

The following shall be verified:

- All five main sections are present.
- Navigation links target the correct sections.
- Hero calls to action work.
- Project cards show correct information.
- Missing optional links do not break the layout.
- Email links open the appropriate email destination.
- GitHub and LinkedIn links use correct URLs.
- Mobile navigation works if present.
- The footer displays correctly.

## 9.2 Responsive Testing

Test representative narrow, medium, and wide viewport sizes.

Check:

- No horizontal overflow.
- No overlapping elements.
- No clipped text.
- Correct image scaling.
- Appropriate project-card layout.
- Readable navigation and buttons.
- Reasonable spacing on mobile.

## 9.3 Accessibility Testing

Check:

- Keyboard navigation.
- Visible focus indicators.
- Heading hierarchy.
- Image alternative text.
- Link names.
- Color contrast.
- Mobile-menu accessibility.
- Reduced-motion behavior.
- Basic automated accessibility results.

## 9.4 Build and Runtime Testing

Before release:

- Run the development server.
- Run the production build.
- Resolve build errors.
- Inspect the browser console.
- Check local asset paths.
- Verify the production preview.
- Confirm that no required feature depends on mock backend behavior.

## 9.5 Content Verification

The owner must confirm:

- Name and education details.
- Headline accuracy.
- Skills.
- Project descriptions.
- Project statuses.
- Technologies used.
- Repository URLs.
- Live demo URLs.
- Email and professional profile links.
- Ownership and authenticity of screenshots.

---

# 10. Acceptance Criteria

The portfolio shall be considered ready for its initial release when:

1. The site uses the approved dark, modern, single-page design direction.
2. The required sections are present and usable.
3. The profile photograph is genuine and displays correctly.
4. The About section accurately reflects the owner's background.
5. The Skills section contains only verified skills.
6. The two identified projects are presented accurately, including their in-progress status.
7. Genuine project screenshots are used, or the owner explicitly approves the final alternative.
8. No unfinished backend functionality is represented as operational.
9. Project links and contact information are verified.
10. The page works across desktop and mobile layouts.
11. Keyboard access and basic accessibility checks pass.
12. The production build completes successfully.
13. No critical browser errors remain.
14. The README explains setup, development, build, and maintenance.
15. Deployment occurs only after testing and owner review.
16. No unapproved backend, database, authentication, or contact-form functionality has been added.

---

# 11. Risks and Mitigation

| Risk | Mitigation |
|---|---|
| Skills are overstated | Require owner verification before publication |
| Project status is misleading | Label unfinished backend work clearly |
| Missing images or URLs | Use explicit placeholders until real assets are supplied |
| Scope grows unnecessarily | Enforce the V1 exclusions |
| One large component becomes hard to maintain | Use focused, reusable components |
| Visual design harms usability | Test contrast, responsiveness, and keyboard access |
| External links become invalid | Verify links before release |
| Deployment exposes configuration problems | Test the production build and deployed site |
| Content becomes outdated | Document a simple maintenance process |

---

# 12. Maintenance and Future Evolution

The portfolio should remain understandable to a beginner developer while using professional software engineering practices.

Maintenance requirements:

1. Document how to install dependencies and run the project.
2. Document how to build the project for production.
3. Explain where projects, skills, images, and contact information are maintained.
4. Keep project data organized and avoid unnecessary duplication.
5. Avoid adding architectural complexity without a real need.
6. Use version control for meaningful changes.
7. Test changes before deployment.
8. Keep project descriptions and links accurate.

Future features shall be evaluated separately against their benefits, complexity, security implications, and maintenance costs.

---

# 13. Final Scope Statement

Version 1 is a **public, static, responsive React portfolio** intended to support internship and software engineering job applications.

It contains a navigation bar, Home, About, Skills, Projects, Contact, and footer. It uses a dark, modern visual direction and the owner's real profile photograph. Project content is stored locally, with accurate descriptions, real evidence, and explicit status labels. Professional contact channels are displayed directly.

Version 1 does not require a backend, database, admin dashboard, authentication, or contact form.

The system shall be developed incrementally, tested before deployment, and structured so that future maintenance is straightforward.

**This SRS is the baseline for implementation. Any proposed scope change must be explained and approved by the owner before it is implemented.**