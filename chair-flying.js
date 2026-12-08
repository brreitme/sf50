// ===========================================================================
// Chair flying data — the poster spots and procedures used by the
// "Chair flying" mode in index.html. Nothing else in the app reads this file,
// so edits here can't change the flashcards, multiple choice or switch board.
// ===========================================================================

// ---------------------------------------------------------------------------
// The poster image (sf50-poster.jpeg). Every box below is measured in these
// display coordinates, not the image's real pixel size.
// ---------------------------------------------------------------------------
const POSTER = { w: 1659, h: 2212 };

// ---------------------------------------------------------------------------
// Controls you can tap on the poster.
//   name:  shown on the highlight label
//   box:   [left, top, right, bottom] in POSTER coordinates
//   guess: true draws a dashed "(unverified)" box — remove it once confirmed
// To get a box: in the app, use "Fix spot", drag around the control, then
// "Copy fixed spots" and paste the numbers here.
// ---------------------------------------------------------------------------
const CONTROLS = {
  thrust:    { name: 'Thrust lever', box: [788, 1812, 882, 1898] },
  stick:     { name: 'Side stick', box: [110, 1550, 335, 1805] },
  apDisc:    { name: 'AP DISC button (side stick)', box: [238, 1578, 288, 1628], guess: true },
  flaps:     { name: 'Flap selector', box: [824, 1562, 950, 1682] },
  gear:      { name: 'Gear handle', box: [824, 1066, 860, 1138] },
  parkBrake: { name: 'Parking brake handle', box: [440, 1478, 570, 1572] },
  engKnob:   { name: 'Engine knob', box: [83, 1552, 206, 1643] },
  engBtn:    { name: 'Engine button', box: [98, 1486, 244, 1560] },
  bat:       { name: 'BAT 1 / BAT 2 switches', box: [386, 1193, 505, 1294] },
  pfd:       { name: 'PFD', box: [395, 918, 812, 1178] },
  fireAck:   { name: 'ENGINE FIRE ACKNOWLEDGE switch', box: [755, 655, 790, 718], guess: true },
  discharge: { name: 'PUSH TO DISCHARGE button', box: [708, 649, 839, 717] },
};

// ---------------------------------------------------------------------------
// Default control for each checklist item name. A step can override this with
// its own c: 'controlKey' (or c: null for nothing to tap). Items not listed
// here (e.g. "Wait", "Evacuate airplane") are reveal-only steps.
// ---------------------------------------------------------------------------
const CONTROL_FOR = {
  'Thrust Lever': 'thrust',
  'Pitch for': 'stick',
  'Pitch': 'stick',
  'AOA': 'stick',
  'Airspeed': 'pfd',
  'Speed': 'pfd',
  'Flaps': 'flaps',
  'Gear': 'gear',
  'Autopilot': 'apDisc',
  'Parking Brake': 'parkBrake',
  'Engine Knob': 'engKnob',
  'Engine Button': 'engBtn',
  'BAT 1 and BAT 2 Switches': 'bat',
  'ENGINE FIRE ACKNOWLEDGE Switch': 'fireAck',
  'Left or Right PUSH TO DISCHARGE Button': 'discharge',
};

// ---------------------------------------------------------------------------
// Procedures, in menu order. Each entry is either:
//   - a string: the id of a memory-item procedure in index.html's PROCS
//     (reused as-is, so it stays in sync with the flashcards), or
//   - a full procedure that only chair flying uses.
// Step format:
//   { cond: 'At the FAF:' }                   context line, not asked
//   { n: '1a', i: 'Flaps', a: '50%' }         asked step: item and action
//   { n: '3', t: 'Evacuate airplane.' }       asked step: free text, reveal-only
//   add c: 'controlKey' to a step to pick its control directly
// ---------------------------------------------------------------------------
const CHAIR_PROCS = [
  { id: 'circle', topic: 'Normal Procedures', title: 'Circle to Land', sub: '', steps: [
    { cond: 'At the FAF:' },
    { n: '1a', i: 'Flaps', a: '50%' },
    { n: '1b', i: 'Gear', a: 'DOWN' },
    { n: '1c', i: 'Speed', a: 'V<sub>REF</sub> + 10 ~110' },
    { n: '1d', i: 'Landing Checklist', a: 'COMPLETE' },
    { cond: 'At the circling MDA:' },
    { n: '2a', i: 'Flaps', a: 'MAINTAIN 50%' },
    { n: '2b', i: 'Speed', a: 'MAINTAIN V<sub>REF</sub> + 10' },
    { cond: 'Leaving MDA for landing / at the MAP:' },
    { n: '3a', i: 'Autopilot', a: 'DISCONNECT' },
    { n: '3b', i: 'Flaps', a: '100%' } ] },
  { id: 'iceland', topic: 'Normal Procedures', title: 'Icing Approach and Landing', sub: '', steps: [
    { n: '1a', i: 'Speed', a: 'MANUAL 160 KIAS' },
    { n: '1b', i: 'Flaps', a: '50%' },
    { cond: 'Before the FAF:' },
    { n: '2a', i: 'Gear', a: 'DOWN' },
    { n: '2b', i: 'Speed', a: 'V<sub>REF</sub> + 10' },
    { cond: 'On final:' },
    { n: '3', i: 'Speed', a: 'V<sub>REF</sub> + 10' },
    { cond: 'On short final:' },
    { n: '4a', i: 'Speed', a: 'V<sub>REF</sub>' },
    { n: '4b', i: 'Check', a: 'Gear and Flaps' } ] },
  'firewarn',
  'firegnd',
  'egress',
  'emerdes',
  'stall',
];
