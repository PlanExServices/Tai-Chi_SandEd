// Prints narration scripts as JSON (used to generate the audio assets).
import { LESSONS } from '../lib/domain/lessons';
const out = LESSONS.map((l) => ({ slug: l.slug, audio: l.audio, script: l.script })).filter((l) => l.audio);
console.log(JSON.stringify(out, null, 1));
