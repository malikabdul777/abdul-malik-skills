# Video posts

A video post is a short film made from the same approved words as the image. Read this first, then design-language.md for colour and type.

## When a video earns its place

Motion must show **a change or a process a still cannot**: a counter running, messages arriving in order, one state replacing another, a line reaching its end. A film that only animates a finished image in makes the viewer wait for what the image says at once: rejected. If you cannot name the change in one sentence, there is no video.

**One claim, one point.** Everything that moves is about that point. Do not bring in a second feature to have something to animate.

## Words first

The caption, first comment and screen words are written and approved before any design. The film shows only those words. Never design a film and fit words to it afterwards.

## The story

| Moment | Job |
|---|---|
| First frame | The thumbnail, and the whole argument at a glance: who pill, the problem line as the biggest text, and the hero already in its finished state (the final number, both sides, the full line). Nothing may be missing or half in. |
| About one beat later | The process starts: the counter restarts, the first message lands. |
| The turn | The one big change, on a strong beat: a hard cut to a new full colour field, the solution line arrives. The hero stays exactly where it was, so only its meaning changes. |
| Last frame | A finished post: who pill, solution line, hero, and the butter ribbon with the mark, the offer and "Link in comments ↓". Hold it for at least two seconds. |

11 to 18 seconds. One to three scenes; four or more only when each is a single big word or shape.

## Look

- **Big type first.** Full-frame flat colour fields from the palette, a serif line sized to fill the width, one hero. Words and simple shapes usually beat a mock app screen; use a phone only when the conversation itself is the point, and never invent product screens.
- **Sizes at 1080×1350:** problem line 110 to 170 px; solution line 80 to 110 px; hero number 400 to 560 px; supporting text 38 to 48 px; pill and small labels 30 to 34 px. Nothing under 28 px.
- **One left edge, x = 80**, for every line in every scene, and 80 px clear on the right. Who pill at y = 80. Headline from about y = 168.
- **Room between blocks.** At least 40 px between the headline's lowest letter and the hero, and between any text and the ribbon. Headline line-height 0.98 to 1.02 for three lines, so descenders never touch the line below.
- **At most 30 words** in a frame outside the ribbon, the who pill included. When a conversation is too long for the last frame beside the solution line, end on its last question and the answer, as a complete exchange; never leave a message that makes no sense alone.
- **Who pill:** at the top of every scene, in the same place, never in the ribbon; ivory with ink text, sage only on an ivory ground. **Ribbon:** butter, full width, at the very bottom, 34 px text, "Link in comments ↓" at the right in DM Mono 30 px, forest.
- A colour field may match the ribbon only in a scene that has no ribbon.
- A label or line that belongs to a pair (a start and an end point) shows both ends or neither.

## Motion

- **Everything lands on the music.** Strong beats carry the turn and the offer; quarter steps carry lines that follow one another.
- **Arrivals:** 20 to 40 px of travel, opacity 0 to 1 and a 6 px blur clearing, 0.5 s, expo.out. **Leaving:** 0.3 s, power3.in, finished before what replaces it arrives. **Large moves and camera moves:** power2.inOut. A counter or a line that measures time runs evenly (none).
- **Never bounce, spin, wobble or pulse.** Never fade a whole scene; cut.
- **Time to read:** a new line stays at least 0.5 s plus 0.3 s a word before anything replaces it.
- **Never more than three seconds with nothing changing.**
- One or two things move at a time. What is not part of the change stays still.
- **Leave empty space empty.** Never mark where something will arrive with a dashed box, an outline or a grey placeholder: it reads as an unfinished wireframe.
- **Text arrives a whole line or a whole bubble at a time.** Never wipe an edge through letters.

## Sound

The music is the approved Calm track, the same in every video. Add a soft pop when something arrives and a click when something starts, on their beat, four to six at most. The film must make full sense with the sound off.

## Red flags

- The first frame is empty, half built, or needs the next frame to make sense.
- The motion could be removed without losing anything.
- Two features, or a channel list acted out, when the claim is about something else.
- A number on screen without the label that says what it measures, at any moment.
- Text crowding the hero or the ribbon; a small hero in a large empty field.
- The last frame does not pass the cold-reader test in SKILL.md on its own.

## Reference

`reference-video.json` is a finished film, approved by the user on 2026-12-29: a counter from 0 to 42 seconds between "Form submitted" and "First contact". Match its finish. Do not copy its layout.
