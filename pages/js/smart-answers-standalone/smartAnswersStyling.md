# Smart Answers styling guide

This guide explains how to style the SearchStax Smart Answers widget in a custom
search UI. It uses this standalone sample as the reference implementation:

- `src/styled.ts` - widget configuration and the Mustache markup that produces the
  answer card, feedback footer, inline follow-up field, and full-screen conversation.
- `css/smart-answers.scss` - custom Smart Answers styles.
- `css/feedback.scss` - lightweight feedback buttons and answer-footer alignment.
- `css/colors.scss` - shared Sass colour tokens.
- `css/styled.scss` - page shell, CSS custom-property theme tokens, and page-level
  responsive/motion/dark-mode rules.

The widget is framework-agnostic HTML/CSS. The same class names work whether the
page is plain JavaScript, React, Vue, Angular, or a CMS template.

**Custom styles** means the override CSS layer you add on top of the library's
shipped base theme (`mainTheme.css`). You write and own it in your page; you do not
edit the library theme itself. In this sample the custom styles are
`css/smart-answers.scss`, `css/feedback.scss`, and the token declarations in
`css/styled.scss` / `css/colors.scss`.

## 1. DOM hierarchy

The custom styled template renders this tree. Optional branches are shown in
brackets.

### Answer card

```text
#searchstax-answer-container
└─ .searchstax-answer-wrap
   ├─ .searchstax-answer-icon
   ├─ div                               (unclassed wrapper used for positioning)
   │  ├─ .searchstax-answer-container.searchstax-answer-show-more   [optional]
   │  │  ├─ .searchstax-answer-title
   │  │  ├─ .searchstax-answer-error                                [optional]
   │  │  └─ .searchstax-answer-description
   │  │     ├─ p                           (from {{{fullAnswerFormatted}}})
   │  │     │  ├─ strong
   │  │     │  └─ a.searchstax-answer-link   (citation links)
   │  │     ├─ p + p                       (sibling paragraphs)
   │  │     └─ ul, ol
   │  │        └─ li
   │  └─ .searchstax-answer-load-more-button-container              [optional]
   │     ├─ .searchstax-answer-loading                               [loading]
   │     └─ .searchstax-answer-load-more-button                      [Show More]
   ├─ .searchstax-answer-footer
   │  ├─ #feedbackWidgetContainer
   │  │  └─ .searchstax-lightweight-widget-container
   │  │     ├─ button.searchstax-lightweight-widget-thumbs-up[.active]
   │  │     ├─ .searchstax-lightweight-widget-separator
   │  │     └─ button.searchstax-lightweight-widget-thumbs-down[.active]
   │  ├─ .searchstax-lightweight-widget-separator-inline
   │  └─ p.searchstax-disclaimer
   └─ conversation markup
```

`searchstax-answer-show-more` is added to `.searchstax-answer-container` only while
the answer is collapsed behind the Show More button. The class triggers the
base theme's masked, fixed-height preview.

### Inline follow-up conversation

When the full-screen conversation is not active, or when `isFullScreenConversation`
is `false`, the template renders an inline conversation block:

```text
.searchstax-conversation-container
├─ .searchstax-conversation-messages-container          [optional]
│  ├─ .searchstax-conversation-messages-container-message  [odd = question]
│  ├─ .searchstax-conversation-messages-container-message  [even = answer]
│  └─ ...
├─ .searchstax-conversation-separator                   [optional, hidden in this style]
└─ .searchstax-conversation-input-container
   ├─ input#searchstax-conversation-input.searchstax-conversation-input
   └─ button.searchstax-conversation-search-icon.searchstax-search-icon
```

This sample ships with `isFullScreenConversation: false`, so follow-ups stay in
this inline block. Its styles deliberately mirror the full-screen conversation:
the same question and answer bubbles are applied to the inline thread, and the
separator above the input is hidden there so the two modes read as one design.

### Full-screen dialog

When `isFullScreenConversation` is `true` and the conversation is active, the
template renders a real `<dialog>` instead of the inline `<div>`:

```text
dialog.searchstax-conversation-container.searchstax-conversation-container-full-screen[open]
├─ .searchstax-conversation-full-screen-header
│  ├─ .searchstax-conversation-back-to-results
│  ├─ .searchstax-conversation-full-screen-title
│  └─ .searchstax-conversation-full-screen-header-spacer
├─ .searchstax-conversation-messages-container
│  ├─ .searchstax-conversation-messages-container-message[.searchstax-conversation-answer-enter]  (follow-up answers only; initial answer has no class)
│  └─ ...
├─ .searchstax-conversation-separator                  [present, hidden in this style]
└─ .searchstax-conversation-input-container
   ├─ input#searchstax-conversation-input.searchstax-conversation-input
   └─ button.searchstax-conversation-search-icon.searchstax-search-icon
```

When the dialog opens, the library adds `searchstax-conversation-full-screen-open`
to `<body>` and calls `dialog.showModal()`. The base theme uses that body class to
lock page scrolling:

```css
body.searchstax-conversation-full-screen-open {
  overflow: hidden;
}
```

The dialog is in the browser's top layer. `::backdrop` belongs to the dialog, so
style it on the dialog selector:

```css
.searchstax-conversation-container-full-screen::backdrop {
  background: rgba(11, 31, 51, 0.55);
  backdrop-filter: blur(8px);
}
```

## 2. Class and ID reference

| Class or ID                                           | Where it appears                                                                 | What it controls                                                                                                         |
| ----------------------------------------------------- | -------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| `.searchstax-answer-wrap`                             | Root of the rendered answer card                                                 | Card shell, padding, border, radius, background, shadow, positioning context                                             |
| `.searchstax-answer-icon`                             | Direct child of `.searchstax-answer-wrap`                                        | Decorative sparkle icon, positioned absolutely inside the card                                                           |
| `.searchstax-answer-container`                        | Inner answer body                                                                | Layout wrapper for title, error, and description                                                                         |
| `.searchstax-answer-show-more`                        | Added to `.searchstax-answer-container` while collapsed                          | Base theme mask and `max-height` preview; override to change truncation                                                  |
| `.searchstax-answer-title`                            | `<h2>` inside `.searchstax-answer-container`                                     | Answer heading                                                                                                           |
| `.searchstax-answer-error`                            | Optional error block                                                             | Error styling; base theme supplies a pink error panel                                                                    |
| `.searchstax-answer-description`                      | Answer body wrapper                                                              | Typography, line-height, spacing, rich text                                                                              |
| `.searchstax-answer-load-more-button-container`       | Optional wrapper below the answer                                                | Flex layout for spinner and Show More button                                                                             |
| `.searchstax-answer-load-more-button`                 | Show More `<button>`                                                             | Collapsed-answer expansion control; library attaches a click listener                                                    |
| `.searchstax-answer-loading`                          | Description (when Show More is hidden), load-more container, or streaming loader | Animated three-dot loading indicator                                                                                     |
| `.searchstax-answer-footer`                           | Footer below the card body                                                       | Flex row for feedback and disclaimer                                                                                     |
| `.searchstax-disclaimer`                              | Footer paragraph                                                                 | "Generative AI is Experimental" text                                                                                     |
| `#feedbackWidgetContainer`                            | Footer child                                                                     | Mount point for the library-rendered feedback widget                                                                     |
| `.searchstax-lightweight-widget-container`            | Feedback widget root                                                             | Flex row for thumbs buttons and separator                                                                                |
| `.searchstax-lightweight-widget-thumbs-up`            | Feedback button                                                                  | Helpful control; library attaches click handler                                                                          |
| `.searchstax-lightweight-widget-thumbs-down`          | Feedback button                                                                  | Not-helpful control; library attaches click handler                                                                      |
| `.active`                                             | Added to a thumbs button when selected                                           | Selected feedback state; changes SVG stroke colour                                                                       |
| `.searchstax-lightweight-widget-separator`            | Between thumbs buttons                                                           | Small vertical divider                                                                                                   |
| `.searchstax-lightweight-widget-separator-inline`     | Footer, before disclaimer                                                        | Vertical divider between feedback and disclaimer                                                                         |
| `.searchstax-answer-link`                             | Citation `<a>` generated by the library                                          | Library-added citation link class; also drives link preview/tracking                                                     |
| `.searchstax-answer-link-preview`                     | Floating preview appended to body/dialog                                         | Popover preview shown on hover/focus; not a permanent card child                                                         |
| `.searchstax-conversation-container`                  | Inline conversation wrapper                                                      | Inline follow-up shell                                                                                                   |
| `.searchstax-conversation-container-full-screen`      | Dialog wrapper                                                                   | Full-screen conversation shell; `[open]` switches it to flex                                                             |
| `.searchstax-conversation-full-screen-header`         | Full-screen dialog header only                                                   | Header grid with Back, title, and spacer; the inline conversation never renders this header                              |
| `.searchstax-conversation-back-to-results`            | Header button                                                                    | Closes conversation and returns to results; library click handler                                                        |
| `.searchstax-conversation-full-screen-title`          | Header `<h1>`                                                                    | "Ask SearchStax" title                                                                                                   |
| `.searchstax-conversation-full-screen-header-spacer`  | Header spacer                                                                    | Balances the three-column header grid                                                                                    |
| `.searchstax-conversation-messages-container`         | Conversation message list                                                        | Scroll container and flex column                                                                                         |
| `.searchstax-conversation-messages-container-message` | Each message bubble                                                              | Message typography, bubble background, radius, padding                                                                   |
| `.searchstax-conversation-answer-enter`               | Added to finalized follow-up answers                                             | Entry animation class; the initial full-screen answer has no such class                                                  |
| `.searchstax-conversation-streaming-message`          | Inside the streaming message wrapper                                             | Streaming preview wrapper                                                                                                |
| `.searchstax-conversation-streaming-message-has-text` | Streaming wrapper when text exists                                               | State class for a streaming preview with visible text                                                                    |
| `.searchstax-conversation-stream-text`                | Streaming preview text span                                                      | Text area updated during streaming                                                                                       |
| `.searchstax-conversation-stream-loader`              | Streaming preview wrapper                                                        | Loading dots container while waiting                                                                                     |
| `.searchstax-answer-loading`                          | Inside streaming loader                                                          | Shared loading dots animation                                                                                            |
| `.searchstax-conversation-empty-answer`               | Optional empty-answer block                                                      | Base-theme hook; the current library renders empty answers as `<p>` text unless your template/server supplies this class |
| `.searchstax-conversation-caution-message`            | Inside an answer bubble                                                          | Caution text; library hides follow-up input after excessive follow-ups                                                   |
| `.searchstax-conversation-separator`                  | Between messages and input                                                       | Divider rendered when messages exist; hidden by this sample in both conversation modes                                   |
| `.searchstax-conversation-input-container`            | Bottom of conversation                                                           | Input positioning context and background                                                                                 |
| `.searchstax-conversation-input`                      | Follow-up `<input>`                                                              | Input border, radius, padding, typography, focus ring                                                                    |
| `#searchstax-conversation-input`                      | Follow-up `<input>` id                                                           | Stable hook for Enter-key submission; do not rename if using this template                                               |
| `.searchstax-conversation-search-icon`                | Submit `<button>`                                                                | Circular submit icon; library click handler                                                                              |
| `.searchstax-search-icon`                             | Also on the submit button                                                        | Shared icon class from the library theme                                                                                 |
| `.searchstax-conversation-full-screen-open`           | Added to `<body>`                                                                | Scroll lock while the dialog is open                                                                                     |
| `.styled-page`                                        | Page root in this sample                                                         | Theme scope; replace with your own root class                                                                            |

### Behaviour hooks: do not rename

These classes and IDs are queried by the library, not just used for styling:

| Hook                                                        | Library behaviour                  |
| ----------------------------------------------------------- | ---------------------------------- |
| `.searchstax-answer-load-more-button`                       | Expands the collapsed answer       |
| `.searchstax-conversation-back-to-results`                  | Closes/resets the conversation     |
| `.searchstax-conversation-search-icon`                      | Submits the follow-up input        |
| `#searchstax-conversation-input`                            | Enter-key submission               |
| `.searchstax-conversation-container-full-screen`            | Dialog discovery and modal opening |
| `.searchstax-conversation-messages-container`               | Conversation auto-scroll           |
| `#feedbackWidgetContainer`                                  | Feedback widget mount              |
| `.searchstax-lightweight-widget-thumbs-up` / `-thumbs-down` | Feedback click handlers            |
| `.searchstax-answer-link`                                   | Link preview and click tracking    |
| `.searchstax-answer-link-preview`                           | Library-created preview element    |

It is safe to add extra classes for styling, for example
`class="searchstax-answer-wrap my-answer-card"`. It is not safe to remove the
library classes above.

## 3. Template flags that change the DOM

The Mustache template receives these flags. They control which branches render
and therefore which selectors exist at any moment:

| Flag / value                             | Meaning |
| ------------------------------------------ | ---------------------------------------------------------------- |
| `shouldShowAnswer`                       | Answer data, loading, or error exists and the query is not `*` |
| `showMoreButtonVisible`                  | Answer exceeds `showMoreAfterWordCount` |
| `answerLoading`                          | Answer is being generated |
| `shouldShowAnswerError`                  | An answer error exists |
| `fullAnswerFormatted`                    | Sanitised Markdown/HTML answer |
| `answerErrorMessage`                     | Sanitised error text |
| `isConversation`                         | Conversation content or state is active |
| `isFullScreenConversation`               | Full-screen conversation mode is active |
| `showConversationHeader`                 | Header should show in full-screen mode |
| `showConversationMessages`               | Messages should show |
| `showConversationInput`                  | Follow-up input should show |
| `conversationMessages`                   | Message list |
| `messageClass`                           | Per-message state class |
| `isStreaming`                            | Streaming preview message |
| `thumbsUpActive` / `thumbsDownActive`    | Feedback selection |


In this styled sample the conversation block is rendered whenever
`isConversation` is true and the answer is not loading. It can therefore appear
below a collapsed answer that also shows the Show More button. The library
default template instead wraps the conversation in `{{^showMoreButtonVisible}}`.
That difference is template configuration, not CSS; document it for integrators so
they know why their inline input may or may not appear while Show More is visible.

## 4. CSS token architecture

The sample separates Sass colour tokens from CSS custom properties:

- `css/colors.scss` declares Sass variables such as `$accent-base`, `$white`, and
  `$styled-ink-light`.
- `css/styled.scss` declares runtime CSS custom properties on `:root` and replaces
  them in dark mode.
- `css/smart-answers.scss` and `css/feedback.scss` consume the custom properties
  with `var(--styled-<name>)` and `var(--feedback-<name>)`.

### Theme tokens

| Token                        | Light value | Dark value | Used for                                                                                                                  |
| ---------------------------- | ----------- | ---------- | ------------------------------------------------------------------------------------------------------------------------- |
| `--styled-ink`               | `#14232b`   | `#e6f3ed`  | Titles, strong text, input text                                                                                           |
| `--styled-body`              | `#203237`   | `#d9ebe4`  | Answer copy, message copy                                                                                                 |
| `--styled-muted`             | `#52616d`   | `#a9c2b8`  | Secondary text, placeholders, styled-page disclaimer                                                                      |
| `--styled-accent`            | `#0a544b`   | `#5fccba`  | Primary accent, borders, icon fill, conversation-input focus ring                                                         |
| `--styled-accent-strong`     | `#073a34`   | `#8ee8d9`  | Headings and citation-link text                                                                                           |
| `--styled-accent-bright`     | `#0e6b5f`   | `#3eb59f`  | Gradient endpoints                                                                                                        |
| `--styled-surface`           | `#ffffff`   | `#12282e`  | Answer card surface; the dialog shell uses gradient Sass tokens, and dialog inputs use white/dark-input Sass tokens       |
| `--styled-page`              | `#f7fbf8`   | `#0a161b`  | Page background                                                                                                           |
| `--styled-border`            | `#d3e0da`   | `#2b4748`  | Borders and dividers                                                                                                      |
| `--styled-focus`             | `#b45309`   | `#ffcf96`  | Focus outlines on buttons/links                                                                                           |
| `--feedback-icon-color`      | `#52616d`   | `#a9c2b8`  | Feedback icon stroke                                                                                                      |
| `--feedback-active-color`    | `#0a544b`   | `#8ee8d9`  | Selected feedback icon stroke                                                                                             |
| `--feedback-focus-color`     | `#b45309`   | `#ffcf96`  | Feedback button focus outline                                                                                             |
| `--feedback-separator-color` | `#d3e0da`   | `#2b4748`  | Feedback divider colour                                                                                                   |
| `--feedback-muted-color`     | `#52616d`   | `#a9c2b8`  | Disclaimer in the shared feedback footer; the styled page disclaimer uses `--styled-muted` (later equal-specificity rule) |

The sample declares the tokens under `:root` and replaces them inside
`@media (prefers-color-scheme: dark)`. You can scope them to your own page root
instead if you do not want global theme tokens.

### Dart Sass custom-property gotcha

Dart Sass treats custom-property values as raw CSS. A declaration like this:

```scss
:root {
  --styled-surface: $white;
}
```

emits `--styled-surface: $white;`, which browsers treat as invalid. Interpolate
Sass variables explicitly:

```scss
:root {
  --styled-surface: #{$white};
}
```

This sample uses `#{$styled-ink-light}` and similar forms throughout
`css/styled.scss`. If you write plain CSS instead of Sass, write the literal colour
value directly.

### SVG icon colours

The sparkle icon and submit arrow are inline data URLs. Their stroke colour must be
URL-encoded. In Sass the sample uses `#{$svg-accent}` / `#{$svg-white}` where those
variables are `"%230a544b"` and `"%23ffffff"`. In plain CSS write
`stroke='%230a544b'`, not `stroke='#0a544b'`.

## 5. Styling recipes

All selectors below are scoped under the page root in the sample. Replace
`.styled-page` with the host page's root class. Keep the base theme import before
your custom stylesheet so later rules can override it.

### 5.1 Answer card shell

```css
.your-page-root .searchstax-answer-wrap {
  position: relative;
  margin-top: clamp(18px, 3vw, 26px);
  padding: clamp(22px, 3vw, 32px) clamp(20px, 3vw, 34px);
  border: 1px solid var(--styled-border);
  border-radius: 24px;
  background: var(--styled-surface);
  box-shadow:
    0 20px 50px rgba(10, 84, 75, 0.1),
    0 3px 10px rgba(20, 35, 43, 0.05);
}
```

The icon is absolutely positioned by the base theme. The sample moves it with
`top`/`left` and sizes it to 20px. The title uses `padding-left` to reserve space
for the icon:

```css
.your-page-root .searchstax-answer-icon {
  top: clamp(22px, 3vw, 28px);
  left: clamp(20px, 3vw, 28px);
  width: 20px;
  height: 20px;
}

.your-page-root .searchstax-answer-title {
  margin: 0 0 14px;
  padding-left: 34px; /* keep title clear of the icon */
  color: var(--styled-accent);
  font-size: clamp(1.2rem, 1.9vw, 1.5rem);
}
```

### 5.2 Answer typography and rich content

`{{{fullAnswerFormatted}}}` renders Markdown-derived HTML with paragraphs, strong
text, lists, and citation links. Style the nested content through
`.searchstax-answer-description`:

```css
.your-page-root .searchstax-answer-description {
  color: var(--styled-body);
  font-size: clamp(0.98rem, 1.1vw, 1.04rem);
  line-height: 1.72;
}

.your-page-root .searchstax-answer-description p {
  margin: 0;
}

.your-page-root .searchstax-answer-description p + p {
  margin-top: 0.75em;
}

.your-page-root .searchstax-answer-description ul,
.your-page-root .searchstax-answer-description ol {
  margin: 0.7em 0;
  padding-left: 1.4em;
}

.your-page-root .searchstax-answer-description li {
  margin-bottom: 0.4em;
}

.your-page-root .searchstax-answer-description strong {
  color: var(--styled-ink);
}
```

The base theme gives `.searchstax-answer-wrap a` a small grey pill, a 150px maximum
width, nowrap text, and an ellipsis. The sample overrides that for citation pills:

```css
.your-page-root .searchstax-answer-wrap a.searchstax-answer-link {
  display: inline-flex;
  align-items: center;
  gap: 0.35em;
  max-width: none;
  margin: 0 0.12em;
  padding: 4px 11px;
  border: 1px solid var(--styled-border);
  border-radius: 999px;
  background: #eaf6f1; /* $answer-link-surface */
  color: var(--styled-accent-strong);
  text-decoration: none;
  white-space: normal;
  overflow: visible;
}

.your-page-root .searchstax-answer-wrap a.searchstax-answer-link::before {
  content: "↗";
}

.your-page-root .searchstax-answer-wrap a.searchstax-answer-link:focus-visible {
  outline: 3px solid var(--styled-focus);
  outline-offset: 2px;
}
```

The library adds `target="_blank"` and `rel="noopener noreferrer"` to citation
links. It also creates a temporary `a.searchstax-answer-link-preview` element when
hovering or focusing a citation. That preview is appended to the dialog (if open)
or `document.body`, so style it at page scope rather than only inside
`.searchstax-answer-wrap`. Do not prefix it with a wrapper-div page root unless
that root is `body`; a body-appended preview sits outside a wrapper element.

```css
a.searchstax-answer-link-preview {
  position: fixed;
  max-width: min(420px, calc(100vw - 16px));
  padding: 10px 14px;
  border: 1px solid var(--styled-border);
  border-radius: 8px;
  background: var(--styled-surface);
  color: var(--styled-ink);
  box-shadow: 0 4px 16px rgba(16, 23, 32, 0.18);
}
```

### 5.3 Show More and loading

The base theme masks the collapsed answer:

```css
.searchstax-answer-container.searchstax-answer-show-more {
  max-height: 100px;
  overflow: hidden;
  /* mask gradient defined by the base theme */
}
```

Override `max-height`, mask, or spacing if you want a different preview:

```css
.your-page-root .searchstax-answer-container.searchstax-answer-show-more {
  max-height: 180px;
}

.your-page-root .searchstax-answer-load-more-button-container {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 16px;
}

.your-page-root .searchstax-answer-load-more-button {
  min-height: 44px;
  padding: 0 24px;
  border: 1.5px solid var(--styled-accent);
  border-radius: 999px;
  background: var(--styled-surface);
  color: var(--styled-accent-strong);
}

.your-page-root .searchstax-answer-load-more-button:focus-visible {
  outline: 3px solid var(--styled-focus);
  outline-offset: 2px;
}
```

In the styled template `.searchstax-answer-loading` appears inside
`.searchstax-answer-description` when Show More is **not** visible
(`{{^showMoreButtonVisible}}`), and inside
`.searchstax-answer-load-more-button-container` when Show More is visible. The
same class is also used in the streaming loader
(`.searchstax-conversation-stream-loader`). Style the shared dots through that
class. The base theme adds `margin-right: 30px` to
`.searchstax-answer-load-more-button-container .searchstax-answer-loading`; the
sample adds no loading rule of its own.

### 5.4 Footer, feedback buttons, and disclaimer

The footer is a flex row. `#feedbackWidgetContainer` holds the lightweight widget
rendered by the library:

```css
.your-page-root .searchstax-answer-footer {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0;
}

.your-page-root .searchstax-answer-footer .searchstax-disclaimer {
  margin: 16px 0 0; /* centre with the 44px feedback buttons */
}

.your-page-root #feedbackWidgetContainer {
  margin-top: 16px;
}

.your-page-root .searchstax-lightweight-widget-container {
  display: flex;
  align-items: center;
  gap: 4px;
}

.your-page-root .searchstax-lightweight-widget-thumbs-up,
.your-page-root .searchstax-lightweight-widget-thumbs-down {
  width: 44px;
  height: 44px;
  padding: 0;
  border: 0;
  border-radius: 999px;
  background: transparent;
  cursor: pointer;
}

.your-page-root .searchstax-lightweight-widget-thumbs-up svg,
.your-page-root .searchstax-lightweight-widget-thumbs-down svg {
  stroke: var(--feedback-icon-color);
}

.your-page-root .searchstax-lightweight-widget-thumbs-up.active svg,
.your-page-root .searchstax-lightweight-widget-thumbs-down.active svg {
  stroke: var(--feedback-active-color);
}
```

The `.active` class is toggled by the library. The `aria-pressed` attribute is also
updated, so style `.active` rather than inventing a separate selected class.

Base theme specificity matters for the footer separator. The base rule is:

```css
.searchstax-answer-wrap
  .searchstax-answer-footer
  .searchstax-lightweight-widget-separator-inline {
  margin-top: 20px;
}
```

A shorter selector such as `.searchstax-lightweight-widget-separator-inline` will
not override the margin. Match the specificity (or exceed it) in your later rules:

```css
.your-page-root
  .searchstax-answer-wrap
  .searchstax-answer-footer
  .searchstax-lightweight-widget-separator-inline {
  margin-top: 16px;
}
```

In this sample the footer disclaimer and the inline footer separator each get a
16px top offset, matching the thumbs buttons. The separator between the thumbs
buttons is centred by the flex container with `margin: 0 7px`, not offset.

### 5.5 Inline follow-up conversation

Target only the inline container, not the dialog:

```css
.your-page-root
  .searchstax-answer-wrap
  .searchstax-conversation-container:not(
    .searchstax-conversation-container-full-screen
  ) {
  margin-top: 18px;
  padding: 16px 18px;
  border: 1px solid var(--styled-border);
  border-radius: 18px;
  background: #f4fbf8; /* $inline-conversation-surface */
}
```

In dark mode the sample overrides this inline conversation background with
`$dark-surface-alt` (`#102428`).

Input and submit-icon styling:

```css
.your-page-root
  .searchstax-answer-wrap
  .searchstax-conversation-container
  .searchstax-conversation-input-container {
  position: relative;
  padding: 0;
}

.your-page-root
  .searchstax-answer-wrap
  .searchstax-conversation-container
  .searchstax-conversation-input {
  width: 100%;
  padding: 13px 66px 13px 22px; /* right padding reserves icon space */
  border: 1.5px solid var(--styled-border);
  border-radius: 999px;
  background: var(--styled-surface);
  color: var(--styled-ink);
  outline: none;
}

.your-page-root
  .searchstax-answer-wrap
  .searchstax-conversation-container
  .searchstax-conversation-input:focus {
  border-color: var(--styled-accent);
  box-shadow: 0 0 0 3px var(--styled-accent); /* accent ring */
}

.your-page-root
  .searchstax-answer-wrap
  .searchstax-conversation-container
  .searchstax-conversation-search-icon {
  position: absolute;
  right: 14px;
  top: 50%;
  transform: translateY(-50%);
  width: 38px;
  height: 38px;
  border-radius: 999px;
  background-color: var(--styled-accent);
}
```

The sample intentionally uses an accent box-shadow on the follow-up input rather
than the amber `--styled-focus` outline. This keeps the conversation field's focus
ring visually distinct from button/link focus outlines.

Inline bubbles mirror the dialog bubbles. Because the sample runs inline, it
repeats the dialog's question and answer bubble declarations on the inline
container (same `:not()` targeting), and hides the separator the base theme
draws above the input, so the two modes read as one design:

```css
.your-page-root
  .searchstax-answer-wrap
  .searchstax-conversation-container:not(
    .searchstax-conversation-container-full-screen
  )
  .searchstax-conversation-separator {
  display: none;
}

.your-page-root
  .searchstax-answer-wrap
  .searchstax-conversation-container:not(
    .searchstax-conversation-container-full-screen
  )
  .searchstax-conversation-messages-container {
  width: 100%;
  margin: 0 0 4px;
  padding-right: 0;
  gap: clamp(12px, 1.8vw, 18px);
}

.your-page-root
  .searchstax-answer-wrap
  .searchstax-conversation-container:not(
    .searchstax-conversation-container-full-screen
  )
  .searchstax-conversation-messages-container-message:nth-child(odd) {
  max-width: min(82%, 620px);
  padding: 12px 22px;
  border-radius: 22px 22px 6px 22px;
  background: linear-gradient(
    135deg,
    var(--styled-accent) 0%,
    var(--styled-accent-bright) 100%
  );
  color: #ffffff;
  font-weight: 600;
  box-shadow: 0 10px 24px rgba(10, 84, 75, 0.18); /* $accent-shadow-18 */
}

.your-page-root
  .searchstax-answer-wrap
  .searchstax-conversation-container:not(
    .searchstax-conversation-container-full-screen
  )
  .searchstax-conversation-messages-container-message:nth-child(even) {
  padding: 20px 26px 18px;
  border: 1px solid #cfe2da; /* $message-border-light */
  border-radius: 6px 22px 22px 22px;
  background: rgba(255, 255, 255, 0.94); /* $white-alpha-94 */
  color: var(--styled-body);
  box-shadow: 0 10px 30px rgba(11, 31, 51, 0.08); /* $dark-shadow-08 */
}
```

The paragraph/list spacing inside answer bubbles and the caution-message colour
repeat the dialog rules with the same `:not()` targeting (see
`css/smart-answers.scss`). In dark mode both inline bubbles get the dialog's
dark twins: the answer bubble uses `$dark-message-bg` with `var(--styled-border)`
and `$shadow-black-28`, and the question bubble keeps the `$accent-base →
$accent-gradient-end` gradient. Under 640px the inline bubbles take the
dialog's compact paddings (`10px 18px` question, `16px 18px` answer) and a
`12px` message gap.

### 5.6 Full-screen dialog

Style the dialog shell, header, messages, and input as one vertical flex layout:

```css
.your-page-root
  .searchstax-answer-wrap
  .searchstax-conversation-container.searchstax-conversation-container-full-screen {
  position: fixed;
  inset: 0;
  display: none;
  flex-direction: column;
  min-height: 0;
  width: 100%;
  height: 100%;
  max-width: none;
  max-height: none;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: 0;
  background: linear-gradient(165deg, #f6fcfa 0%, #edf7f2 65%, #e4f1eb 100%);
  color: var(--styled-body);
  overflow: hidden;
}

.your-page-root
  .searchstax-answer-wrap
  .searchstax-conversation-container.searchstax-conversation-container-full-screen[open] {
  display: flex;
}
```

Header grid: Back button on the left, title centred, spacer on the right.

```css
.your-page-root
  .searchstax-answer-wrap
  .searchstax-conversation-container.searchstax-conversation-container-full-screen
  .searchstax-conversation-full-screen-header {
  flex: 0 0 auto;
  min-height: 74px;
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  padding: 10px clamp(18px, 4vw, 48px);
  column-gap: 16px;
  background: linear-gradient(115deg, #0b1f33 0%, #0a544b 100%);
}

.your-page-root
  .searchstax-answer-wrap
  .searchstax-conversation-container.searchstax-conversation-container-full-screen
  .searchstax-conversation-full-screen-title {
  justify-self: center;
  color: #ffffff;
  font-family: "Fraunces", serif;
}

.your-page-root
  .searchstax-answer-wrap
  .searchstax-conversation-container.searchstax-conversation-container-full-screen
  .searchstax-conversation-back-to-results:focus-visible {
  outline: 3px solid #ffcf96;
  outline-offset: 3px;
}
```

Messages: the messages container is the scrolling flex region. Odd children are
user questions (right-aligned bubbles); even children are answers (stretched
bubbles):

```css
.your-page-root
  .searchstax-answer-wrap
  .searchstax-conversation-container.searchstax-conversation-container-full-screen
  .searchstax-conversation-messages-container {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: clamp(12px, 1.8vw, 18px);
}

.your-page-root
  .searchstax-answer-wrap
  .searchstax-conversation-container.searchstax-conversation-container-full-screen
  .searchstax-conversation-messages-container-message:nth-child(odd) {
  align-self: flex-end;
  max-width: min(82%, 620px);
  border-radius: 22px 22px 6px 22px;
  background: linear-gradient(
    135deg,
    var(--styled-accent) 0%,
    var(--styled-accent-bright) 100%
  );
  color: #ffffff;
}

.your-page-root
  .searchstax-answer-wrap
  .searchstax-conversation-container.searchstax-conversation-container-full-screen
  .searchstax-conversation-messages-container-message:nth-child(even) {
  align-self: stretch;
  padding: 20px 26px 18px;
  border: 1px solid #cfe2da; /* $message-border-light */
  border-radius: 6px 22px 22px 22px;
  background: rgba(255, 255, 255, 0.94); /* $white-alpha-94 */
  color: var(--styled-body);
  box-shadow: 0 10px 30px rgba(11, 31, 51, 0.08); /* $dark-shadow-08 */
}
```

In dark mode the even bubble uses `$dark-message-bg`
(`rgba(18, 40, 46, 0.96)`), a `var(--styled-border)` border, and
`rgba(0, 0, 0, 0.28)` shadow.

Nested answer content inside the even bubble:

```css
.your-page-root
  .searchstax-answer-wrap
  .searchstax-conversation-container.searchstax-conversation-container-full-screen
  .searchstax-conversation-messages-container-message:nth-child(even)
  p {
  margin: 0;
}

.your-page-root
  .searchstax-answer-wrap
  .searchstax-conversation-container.searchstax-conversation-container-full-screen
  .searchstax-conversation-messages-container-message:nth-child(even)
  p
  + p {
  margin-top: 0.65em;
}

.your-page-root
  .searchstax-answer-wrap
  .searchstax-conversation-container.searchstax-conversation-container-full-screen
  .searchstax-conversation-messages-container-message:nth-child(even)
  ul,
.your-page-root
  .searchstax-answer-wrap
  .searchstax-conversation-container.searchstax-conversation-container-full-screen
  .searchstax-conversation-messages-container-message:nth-child(even)
  ol {
  margin: 0.65em 0;
  padding-left: 1.35em;
}

.your-page-root
  .searchstax-answer-wrap
  .searchstax-conversation-container.searchstax-conversation-container-full-screen
  .searchstax-conversation-messages-container-message:nth-child(even)
  li {
  margin-bottom: 0.35em;
}

.your-page-root
  .searchstax-answer-wrap
  .searchstax-conversation-container.searchstax-conversation-container-full-screen
  .searchstax-conversation-messages-container-message:nth-child(even)
  .searchstax-conversation-caution-message {
  color: #a12600;
  font-weight: 600;
}
```

Input at the bottom of the dialog: centre the input, reserve space for the icon,
and keep the icon aligned to the centred input:

```css
.your-page-root
  .searchstax-answer-wrap
  .searchstax-conversation-container.searchstax-conversation-container-full-screen
  .searchstax-conversation-input-container {
  flex: 0 0 auto;
  padding: clamp(14px, 2vw, 20px) clamp(16px, 4vw, 48px);
  border-top: 1px solid var(--styled-border);
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(10px);
}

.your-page-root
  .searchstax-answer-wrap
  .searchstax-conversation-container.searchstax-conversation-container-full-screen
  .searchstax-conversation-input {
  display: block;
  width: min(840px, 100%);
  margin: 0 auto;
  padding: 14px 70px 14px 24px;
  border: 1.5px solid var(--styled-border);
  border-radius: 999px;
  background: var(--styled-surface);
  color: var(--styled-ink);
}

.your-page-root
  .searchstax-answer-wrap
  .searchstax-conversation-container.searchstax-conversation-container-full-screen
  .searchstax-conversation-search-icon {
  right: max(calc((100% - min(840px, 100%)) / 2 + 16px), 28px);
}
```

The full-screen input focus uses the same accent ring:

```css
.your-page-root
  .searchstax-answer-wrap
  .searchstax-conversation-container.searchstax-conversation-container-full-screen
  .searchstax-conversation-input:focus {
  border-color: var(--styled-accent);
  box-shadow: 0 0 0 3px var(--styled-accent);
}
```

`searchstax-conversation-separator` renders between the messages and the input
whenever the thread has messages. This sample hides it with `display: none` in
BOTH conversation modes — the full-screen dialog and the inline conversation —
so no hairline crosses the card above the follow-up field. Add your own styling
at the matching selector if you do want a divider there.

### 5.7 Streaming, empty-answer, and caution states

While a follow-up answer streams, the message wrapper contains:

```text
.searchstax-conversation-messages-container-message
└─ .searchstax-conversation-streaming-message
   ├─ .searchstax-conversation-stream-text       [when text exists]
   └─ .searchstax-conversation-stream-loader
      └─ .searchstax-answer-loading
```

`searchstax-conversation-streaming-message-has-text` is added when text exists.
The temporary streaming message is marked `aria-hidden="true"`. Style these nested
classes to control preview text, loader spacing, and waiting-state alignment. Do
not remove `.searchstax-answer-loading` from the loader if you want the shared
loading animation.

The current library renders empty-answer text as a `<p>` inside the answer
bubble. The base theme also provides styling for an optional
`.searchstax-conversation-empty-answer` block if your template or server answer
supplies that class. Caution messages can render
`.searchstax-conversation-caution-message` and use the caution colour token:

```css
.your-page-root
  .searchstax-answer-wrap
  .searchstax-conversation-container.searchstax-conversation-container-full-screen
  .searchstax-conversation-caution-message {
  color: #a12600; /* $caution-text */
  font-weight: 600;
}
```

### 5.8 Dark mode

The sample flips tokens on `:root` inside `@media (prefers-color-scheme: dark)`.
Smart Answers then reuses the same selectors with dark surfaces. The dark block
in `css/smart-answers.scss` covers:

- answer card background and shadows
- title, citation links, and Show More button
- inline conversation background and input
- full-screen dialog gradient and backdrop
- user and answer bubbles
- dialog input container and input
- submit icon background

Pattern:

```css
@media (prefers-color-scheme: dark) {
  :root {
    --styled-ink: #e6f3ed;
    --styled-body: #d9ebe4;
    --styled-muted: #a9c2b8;
    --styled-accent: #5fccba;
    --styled-accent-strong: #8ee8d9;
    --styled-accent-bright: #3eb59f;
    --styled-surface: #12282e;
    --styled-border: #2b4748;
    --styled-focus: #ffcf96;
  }

  .your-page-root .searchstax-answer-wrap {
    background: var(--styled-surface);
  }

  .your-page-root
    .searchstax-answer-wrap
    .searchstax-conversation-container.searchstax-conversation-container-full-screen::backdrop {
    background: rgba(3, 10, 13, 0.7);
  }
}
```

If you scope tokens to a page root rather than `:root`, declare the dark versions
inside the same scope. The custom properties cascade to all widget descendants.

### 5.9 Responsive rules

The sample uses a `max-width: 640px` breakpoint for mobile and a
`max-height: 300px` breakpoint for short viewports.

Small widths:

```css
@media (max-width: 640px) {
  .your-page-root .searchstax-answer-wrap {
    padding: 20px 18px;
    border-radius: 18px;
  }

  .your-page-root
    .searchstax-answer-wrap
    .searchstax-conversation-container.searchstax-conversation-container-full-screen
    .searchstax-conversation-full-screen-header {
    grid-template-columns: auto minmax(0, 1fr);
    min-height: 64px;
    padding: 10px 16px;
  }

  .your-page-root
    .searchstax-answer-wrap
    .searchstax-conversation-container.searchstax-conversation-container-full-screen
    .searchstax-conversation-full-screen-title {
    justify-self: end;
    text-align: right;
    font-size: 1.05rem;
  }

  .your-page-root
    .searchstax-answer-wrap
    .searchstax-conversation-container.searchstax-conversation-container-full-screen
    .searchstax-conversation-full-screen-header-spacer {
    display: none;
  }

  .your-page-root
    .searchstax-answer-wrap
    .searchstax-conversation-container.searchstax-conversation-container-full-screen
    .searchstax-conversation-messages-container {
    width: calc(100% - 32px);
    margin-top: 14px;
    gap: 12px;
  }

  .your-page-root
    .searchstax-answer-wrap
    .searchstax-conversation-container.searchstax-conversation-container-full-screen
    .searchstax-conversation-input {
    padding-right: 64px;
  }

  .your-page-root
    .searchstax-answer-wrap
    .searchstax-conversation-container.searchstax-conversation-container-full-screen
    .searchstax-conversation-search-icon {
    right: 26px;
  }
}
```

Short heights:

```css
@media (max-height: 300px) {
  .your-page-root
    .searchstax-answer-wrap
    .searchstax-conversation-container.searchstax-conversation-container-full-screen {
    overflow-x: hidden;
    overflow-y: auto;
  }

  .your-page-root
    .searchstax-answer-wrap
    .searchstax-conversation-container.searchstax-conversation-container-full-screen
    .searchstax-conversation-full-screen-header {
    min-height: 0;
    padding: 10px 16px;
    grid-template-columns: auto minmax(0, 1fr);
  }

  .your-page-root
    .searchstax-answer-wrap
    .searchstax-conversation-container.searchstax-conversation-container-full-screen
    .searchstax-conversation-messages-container {
    flex: 0 0 auto;
    overflow-y: visible;
  }

  .your-page-root
    .searchstax-answer-wrap
    .searchstax-conversation-container.searchstax-conversation-container-full-screen
    .searchstax-conversation-input-container {
    flex: 0 0 auto;
  }
}
```

These breakpoints are sample choices, not library requirements. Adjust them to the
host layout.

### 5.10 Reduced motion

```css
@media (prefers-reduced-motion: reduce) {
  .searchstax-answer-load-more-button,
  .searchstax-conversation-input,
  .searchstax-conversation-search-icon,
  .searchstax-conversation-back-to-results {
    transition: none;
  }

  .searchstax-answer-load-more-button:hover {
    transform: none;
  }

  .searchstax-conversation-messages-container-message:last-child,
  .searchstax-conversation-messages-container-message.searchstax-conversation-answer-enter {
    animation: none;
  }
}
```

The base theme animates the last odd message and answer-enter messages. Disable
both when the user prefers reduced motion.

## 6. Selector patterns and nesting

The sample stylesheets are flattened SCSS selectors. The equivalent nested SCSS
would look like this:

```scss
.your-page-root {
  .searchstax-answer-wrap {
    .searchstax-answer-title {
      /* ... */
    }
    .searchstax-answer-description {
      p {
        /* ... */
      }
      p + p {
        /* ... */
      }
    }

    .searchstax-conversation-container {
      &:not(.searchstax-conversation-container-full-screen) {
        /* ... */
      }

      &.searchstax-conversation-container-full-screen {
        &[open] {
          display: flex;
        }

        .searchstax-conversation-messages-container-message {
          &:nth-child(odd) {
            /* question bubble */
          }
          &:nth-child(even) {
            /* answer bubble */
          }
        }
      }
    }
  }
}
```

Nesting compiles to descendant selectors, so specificity and import order still
matter. Use these patterns:

- Scope every rule under your page root to avoid leaking styles into other samples
  or pages: `.your-page-root .searchstax-answer-wrap`.
- Use `.searchstax-conversation-container:not(.searchstax-conversation-container-full-screen)`
  to style only the inline conversation.
- Use `.searchstax-conversation-container.searchstax-conversation-container-full-screen`
  for the dialog; add `[open]` when the rule should apply only while open.
- For message roles, use `:nth-child(odd)` / `:nth-child(even)`. The odd/even
  selectors rely on message order: odd = user question, even = answer. The
  `.searchstax-conversation-answer-enter` class is applied only to finalized
  follow-up answers, not the initial full-screen answer bubble, so use
  `:nth-child(even)` or add an explicit class in the template to target all
  answers. If you reorder messages in a custom template, switch to explicit
  classes instead.
- Style elements the library creates outside the card at page scope, such as
  `a.searchstax-answer-link-preview`.
- Match or exceed base-theme specificity when overriding base rules. In particular,
  footer separator rules need `.searchstax-answer-wrap .searchstax-answer-footer .searchstax-lightweight-widget-separator-inline`.

## 7. Import order

The sample loads styles in this order:

```scss
@import url("...Google fonts...");
@import "../node_modules/@searchstax-inc/searchstudio-ux-js/dist/styles/mainTheme.css";
@import "./colors.scss";
@import "./feedback.scss";

/* CSS custom-property tokens and page shell */

/* Smart Answers widget styles */
@import "./smart-answers.scss";

/* Page-level responsive, motion, dark-mode rules */
```

Keep the base theme first. If your custom rules come before `mainTheme.css`, base
rules with equal or higher specificity can win, and overrides will appear not to
work.

If you use plain CSS instead of Sass, replace the imports with `<link>` tags in the
same order: library theme, your token/style file, then page-level overrides. The
`@import` Sass deprecation warnings in Dart Sass are expected for this project; they
are not styling errors.

## 8. Accessibility checklist

- Keep visible focus rings on citation links, Show More, feedback buttons, the
  conversation submit icon, and both conversation inputs. The sample uses 3px
  outlines or accent box-shadow rings.
- Keep the 44px minimum touch target for thumbs buttons and load-more controls.
- Preserve dialog semantics: `aria-label="Ask SearchStax"`, the message container
  `role="log"`, `aria-label="Conversation history"`, `aria-relevant`, and
  `aria-atomic`.
- Preserve button labels (`aria-label="Helpful"`, `"Not helpful"`,
  `"Submit follow-up question"`) and input labels. Do not remove `aria-pressed` on
  thumbs buttons; the library updates it with `.active`.
- Do not remove `autofocus` on the full-screen input; the library also manages
  focus return when the dialog closes.
- Do not remove the streaming message's `aria-hidden="true"` wrappers supplied by
  the library.
- Keep `body.searchstax-conversation-full-screen-open` scroll locking or replace it
  with an equivalent host-page lock.
- Confirm contrast for dark-mode tokens against the dialog gradient and card
  surfaces.

## 9. Minimal start for a custom stylesheet

You can copy `css/smart-answers.scss` and `css/feedback.scss` (plus the token
file) and adjust the page root. A small standalone example:

```html
<!-- 1. Base theme -->
<link
  rel="stylesheet"
  href="node_modules/@searchstax-inc/searchstudio-ux-js/dist/styles/mainTheme.css"
/>

<!-- 2. Your tokens -->
<style>
  :root {
    --styled-ink: #14232b;
    --styled-body: #203237;
    --styled-muted: #52616d;
    --styled-accent: #0a544b;
    --styled-accent-strong: #073a34;
    --styled-accent-bright: #0e6b5f;
    --styled-surface: #ffffff;
    --styled-border: #d3e0da;
    --styled-focus: #b45309;
    --feedback-icon-color: #52616d;
    --feedback-active-color: #0a544b;
    --feedback-focus-color: #b45309;
    --feedback-separator-color: #d3e0da;
    --feedback-muted-color: #52616d;
  }
</style>

<!-- 3. Your Smart Answers styles -->
<style>
  .your-page-root .searchstax-answer-wrap {
    padding: 24px;
    border: 1px solid var(--styled-border);
    border-radius: 24px;
    background: var(--styled-surface);
    position: relative;
  }

  .your-page-root .searchstax-answer-description {
    color: var(--styled-body);
    line-height: 1.7;
  }

  .your-page-root .searchstax-answer-wrap a.searchstax-answer-link {
    padding: 4px 11px;
    border: 1px solid var(--styled-border);
    border-radius: 999px;
    max-width: none;
    background: #eaf6f1; /* $answer-link-surface */
    color: var(--styled-accent-strong);
    text-decoration: none;
    white-space: normal;
    overflow: visible;
  }

  .your-page-root .searchstax-answer-footer {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    border-top: 1px dashed var(--styled-border);
    padding-top: 16px;
    margin-top: 18px;
  }

  .your-page-root
    .searchstax-conversation-container:not(
      .searchstax-conversation-container-full-screen
    ) {
    margin-top: 18px;
    padding: 16px;
    border: 1px solid var(--styled-border);
    border-radius: 18px;
    background: #f4fbf8; /* $inline-conversation-surface */
  }

  .your-page-root .searchstax-conversation-input {
    padding: 13px 66px 13px 22px;
    border: 1.5px solid var(--styled-border);
    border-radius: 999px;
    outline: none;
  }

  .your-page-root .searchstax-conversation-input:focus {
    box-shadow: 0 0 0 3px var(--styled-accent);
  }
</style>
```

Then add a dark-mode token block and the responsive/reduced-motion rules copied from
the sample if the host page supports those preferences.
