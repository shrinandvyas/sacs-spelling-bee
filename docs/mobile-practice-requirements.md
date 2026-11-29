# Mobile Spelling Practice Requirements

## Purpose

Provide a simple, child-friendly spelling-practice experience for the Scripps School Spelling Bee lists. A learner hears a word, sees a short meaning for context, types the spelling, and can revisit missed words.

## Supported access

- The public app is served from GitHub Pages at `https://shrinandvyas.github.io/sacs-spelling-bee/`.
- The primary entry point is `index.html`; `spellingbeeindex.html` is retained as an alternate entry point and must provide the same core mobile experience.
- Support current iPhone and iPad browsers, including Safari and other browsers using the device's browser engine. The app should continue to work in current desktop browsers.
- Use HTTPS and work in portrait orientation with device safe areas respected.

## Practice flow

- Load the word lists described by `lists.json`; if they cannot load, show a clear message asking the learner to check the connection and reload.
- Show one prompt at a time without revealing the word itself.
- Let the learner replay the normal pronunciation and request a slower pronunciation.
- Check answers case-insensitively and accept alternate spellings defined in the list files.
- Preserve progress per word list on the device.
- Let the learner review missed words and run a focused retest.

## Pronunciation requirements

- Use the browser Web Speech API when available.
- Start speech within a user interaction, without deferring it through a timer, because iPhone and iPad browsers can block delayed speech as autoplay.
- Warm up speech on the first touch or pointer interaction and resume it when the page returns to the foreground.
- Keep a visible replay control so the learner can hear the word again after a browser interruption or a failed automatic replay.
- Show a helpful notice when speech is not supported.

## Meaning requirements

- Display a concise definition beneath the pronunciation controls for the current word, without showing the spelling of the word.
- Retrieve a meaning from the public dictionary service on first view and cache it in local storage on that device.
- Keep the meaning brief enough to remain readable while the on-screen keyboard is open.
- If a definition cannot be retrieved, show a clear, non-blocking unavailable message; practice and pronunciation must continue to work.

## Mobile keyboard requirements

- Use the Visual Viewport API where available to size the app to the visible portion of the screen.
- When the answer field is focused and the keyboard is open on a narrow display, compact the header and controls so the replay controls, meaning, answer field, and next button remain reachable.
- Do not zoom the page when the answer field receives focus.
- Maintain safe-area spacing for devices with a home indicator or notch.

## Data and privacy

- Store only local practice state, voice preference (where available), and cached meanings in the browser's local storage.
- Do not require sign-in or collect learner information.
- Word lists remain editable as plain-text files and are selected through `lists.json`.

## Verification before publishing

- Check that each HTML page's script parses successfully.
- Check for whitespace errors with `git diff --check`.
- Confirm a representative dictionary lookup returns a definition.
- Test the published GitHub Pages URL on an iPhone or iPad before the competition, including replay, slow speech, meaning display, typing with the keyboard open, and retesting missed words.

## Pronunciation improvements

- Prefer a real US-English recording from the dictionary service when one exists (prefetched for the next words so playback starts inside the tap); fall back to the best available computer voice.
- The gear menu lets the learner turn recordings off, choose a computer voice and set the normal speed.
- `pronunciations.txt` (or `word = respelling` in a list file) overrides what the computer voice says for words it mispronounces.
- Show the phonetic spelling, part of speech and a blanked example sentence; "Use in a sentence" speaks the sentence then the word.
- After answering, "Hear it spelled" reads the letters aloud and a wrong answer highlights the letters that differ.

## Flashcard mode

- Each card's front shows a speaker button, part of speech, phonetic spelling, definition, origin (when known) and an example sentence with the word blanked out.
- Double-tapping the card (or Show word / Space / Enter) reveals the word; double-tap again returns to the clues. Swipe or use Back/Next to move between cards.
- Cards can be bookmarked per list, with a Bookmarked filter. "Typing practice" (or the menu button) switches to the type-the-spelling mode, which is still available.

## Scroll mode (default)

- One word per screen, spelled correctly in large type, with part of speech, plain respelling, definition and an example sentence with the word highlighted.
- Swipe up for the next word (scroll-snap, like a social media feed). Side buttons: Hear it, Slowly, Spell it, Save (bookmark).
- "Auto-say" speaks each word as it settles on screen, after a first "Tap to start with sound" (phones need one tap before audio can play).
- The menu button switches between Scroll, Flashcards and Typing practice.

## Usability

- Settings has an "Only the words I saved" option that limits Scroll and Flashcards to bookmarked words.
- The app can be added to the iPhone/iPad Home Screen (manifest, icons) and opens full screen. A service worker keeps the app and word lists available offline; recordings and definitions still need a connection, and the computer voice is used when a recording can't load.
