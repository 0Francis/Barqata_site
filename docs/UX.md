# BARQATA UX

## Design goals

BARQATA is designed for farmers and agricultural operators who often work in time-constrained, low-connectivity environments. The product should prioritize:

- **Clarity**: key actions and sensor status should be obvious at a glance.
- **Speed**: common actions (view sensor status, check alerts, book storage) should be reachable in 1-2 taps.
- **Resilience**: pages should communicate loading/offline states clearly.
- **Accessibility**: keyboard support, readable contrast, and understandable labels.

## Visual system

### Color palette

**Primary**
- `#2E7D32` (barqata-green)
- `#4CAF50` (secondary)
- `#F5F5F5` (background)
- `#263238` (text)

**Semantic**
- Success: `#2E7D32`
- Warning: `#F9A825`
- Error: `#D32F2F`
- Info: `#1976D2`

### Typography

**Font**: Inter

**Scale**
- H1: 2.25rem (36px)
- H2: 1.875rem (30px)
- H3: 1.5rem (24px)
- Body: 1rem (16px)
- Small: 0.875rem (14px)

### Spacing

8px baseline grid:
- xs: 4px
- sm: 8px
- md: 16px
- lg: 24px
- xl: 32px
- 2xl: 48px

## Layout and interaction patterns

### Navigation

- **Top navigation**: primary sections and identity.
- **Role-aware IA**: farmer vs admin views should not expose irrelevant routes.
- **Mobile-first**: collapsible navigation; avoid deep nesting.

### Cards

Cards are the primary information container:

- consistent padding and radius
- clear title + status chip (where applicable)
- lightweight hover/focus states

### Forms

- labels are required (placeholders are not labels)
- validation should be immediate and specific
- errors should be announced and visually tied to fields

## Core user flows

### Authentication

1. Landing
2. Login / register
3. Route to dashboard appropriate to role

### Farmer

1. View dashboard summary
2. Monitor sensors and alerts
3. Review trends/reports
4. Book cold storage (when needed)

### Admin

1. View system overview
2. Manage farmers and sensors
3. Monitor platform health

## Responsive behavior

- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

Minimum touch target size: 44px.

## Accessibility (A11y)

- WCAG 2.1: maintain contrast ratios, keyboard navigation, and semantic HTML.
- Provide clear focus indicators.
- Use concise, plain-language copy for alerts and errors.

## Data visualization guidelines

- Always label axes and units.
- Use consistent color mapping by metric.
- Provide tooltips and readable legends.
- Prefer summarized views by default; allow drill-down for details.

## UX backlog

- [ ] Improve empty states with next-step guidance
- [ ] Enhance mobile navigation
- [ ] Add advanced filtering for sensors and reports
- [ ] Add multi-language support