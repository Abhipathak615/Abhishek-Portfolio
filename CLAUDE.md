# Instructions for Claude

## Video editing: always use the Sketch editing skill

Whenever the user asks to edit a video in any way (edit, cut, caption, add graphics, plan shots,
render a short or reel, "edit this video", "isko edit karo", "video edit kar do", and so on), use the
**Sketch editing skill** (`/sketch-editing-skill`, file `.claude/skills/sketch-editing-skill/SKILL.md`)
by default. Invoke it first and follow it exactly, unless the user names a different style or skill for
that video.

This rule is only for video editing. Changes to this repository's website code (HTML, CSS) are normal
code edits and don't use the skill.
