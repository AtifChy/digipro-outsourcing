# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

The site serves two primary audiences equally. Enterprise decision-makers in Bangladesh are evaluating local outsourcing support. International buyers, including North America-focused finance teams, are evaluating whether DigiPro can handle the processes they want to outsource.

Both audiences need to understand the scope of the services, assess the firm's qualifications and working practices, and reach the team to discuss an engagement.

## Product Purpose

The site is the public company profile and inquiry channel for DigiPro Outsourcing Limited. It succeeds when a prospective client can identify relevant services, find evidence to evaluate DigiPro, and contact the team through either an inquiry form or direct email or phone.

## Positioning

DigiPro is a Bangladesh-based business process outsourcing provider. Its company profile describes accountant-led delivery across finance and accounting, tax and VAT reporting, SOX and internal control over financial reporting (ICFR) testing support, and process automation. The firm has offices in Dhaka and Chattogram and describes experience supporting both Bangladeshi enterprises and North America-focused financial services.

## Operating Context

The company profile groups its offering into professional services, staffing, information technology, and reviews of finance, accounting, and depot processes. It gives three concrete examples of finance and accounting scope: Procure to Pay, Order to Cash, and Record to Report. Prospective clients can use those descriptions to judge which parts of their operations DigiPro could support.

## Capabilities and Constraints

- Explain service coverage and the firm's approach to data security, compliance, and delivery continuity.
- Provide a general business inquiry form and direct email and phone contact. Include both office locations.
- Keep descriptions of controls, qualifications, and service experience tied to the company profile.
- The inquiry form posts to a PHP handler (`public/api/inquiry.php`) that sends mail through PHPMailer over SMTP, then sends the visitor to a confirmation page at `/inquiry/received`. Mail credentials live in server environment variables and must never reach client-side code or `PUBLIC_` variables.
- The site is a single marketing page plus the confirmation page, built by Astro and published to a PHP-capable cPanel host as the contents of `dist/`. The Astro dev server does not run the inquiry endpoint; testing it requires the built output behind PHP.

## Brand Commitments

- The company is named publicly as DigiPro Outsourcing Limited. Use the full legal name wherever the site names the firm.

## Evidence on Hand

- The supplied company profile, `Digipro Outsourcing ltd._9-1-25.V02.pptx`, is the source for service descriptions, team qualifications, founder biographies, governance practices, and contact details.
- The founder biographies describe individual career experience. Attribute it to the person named in the deck. Publish company client references, testimonials, results, or certifications only when supported by approved evidence.
- Check dated headcount, role and contact details, and control implementation status with DigiPro before publication.

## Product Principles

- Give Bangladesh and international prospects equal consideration.
- Explain outsourcing scope with concrete business processes so buyers can judge fit.
- Build credibility through documented qualifications, delivery practices, and governance.
- Let prospects choose between an inquiry form and a direct conversation.
