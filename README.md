# Contrast Proof

Audit the normal-size text in three Borrow Bench surfaces, then experiment with a deliberately faded caption. The report uses colors taken from the catalog's style.css at its original local revision 09aea8292ef47c18b0778f4e213ad8f556be6745. Each finding identifies the component, foreground, background, ratio and result. All three measured catalog pairs pass. The synthetic caption provides a reproducible failure and is excluded from the catalog findings.

Open the root index.html through a static server. Run `python -m http.server 8000` from this directory and open http://localhost:8000/. Run `node --test` for the calculation and sample checks. No accounts, external fonts or dependencies. No form input leaves the page or survives a refresh.

Select the faded caption. It fails for regular text. Switch to 24 px to see the lower large-text threshold, or edit the text color to black for 21:1. The live specimen and verdict update together. Selecting a preset restores its original values. The audit report always describes the original sampled colors.

## Scope and method

contrast.mjs converts opaque sRGB colors to linear light, weights the channels and divides the lighter luminance plus 0.05 by the darker plus 0.05. A displayed ratio is rounded only after the decision. Normal text needs 4.5:1 and large text 3:1 for the tested WCAG AA criterion. The large specimen uses 24 CSS pixels (18 points) at regular weight. This is a text-contrast audit of specified colors, with no claim of site-wide conformance. Gradients, imagery, transparency, focus, keyboard journeys and assistive technology require additional checks. [W3C criterion and explanation](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)

## Design references

GOV.UK distinguishes text, inverse text and link roles. Its published text #0b0c0c, inverse white and blue #1a65a6 informed the ink, panels and measurement marker. Its GDS Transport is reserved for eligible services. [Color roles](https://design-system.service.gov.uk/styles/colour/) and [typeface guidance](https://design-system.service.gov.uk/styles/typeface/).

USWDS publishes #f1f3f6 as gray-cool-4 and #565c65 as gray-cool-60. They define the bench canvas and rules. USWDS documents Public Sans for interface text and Roboto Mono for distinguishing code characters. Here Public Sans is used when installed, Segoe UI or sans-serif otherwise, and Consolas or monospace for measurements. The specimen uses the audited pair itself; each verdict includes a word. [USWDS colors](https://designsystem.digital.gov/design-tokens/color/system-tokens/) and [typography](https://designsystem.digital.gov/components/typography/).
