# Accessibility Statement

This app was developed targeting WCAG Conformance Level A.
The project addresses the four POUR principles as follows:

Perceivable - The interface uses semantic HTML so content can be perceived by assistive technologies:
each page has a single `<h1>` with a heading hierarchy, a single `<main>` element, and form inputs are paired with
visible `<label>` elements. Information is never conveyed by color alone - review ratings are shown as text, dates
are written out, and the destructive delete action is labeled rather than indicated only
by color.

Operable - All interactive elements can be reached and used with keyboard, and visible
focus indicators are retained on every link and button. Native HTML controls (buttons,
links, and a `<select>` for the review rating) are used instead of custom widgets, so the
browser's built-in keyboard operability is preserved.

Understandable - Navigation is consistent across all pages, form fields are clearly
labeled. Error and loading states are presented clearly.

Robust - The markup is valid, semantic HTML is used 
to keep the application compatible with current and future assistive technologies.


# Link to the WCAG-EM report

./WCAG_report.pdf