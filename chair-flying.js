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
  thrust:    { name: 'Thrust lever', box: [780, 1812, 882, 1898] },
  autoThrust:    { name: 'Auto Throttle', box: [737, 1721, 831, 1876] },
  stick:     { name: 'Side stick', box: [110, 1550, 335, 1805] },
  apDiscSS:  { name: 'AP DISC button (side stick)', box: [238, 1578, 288, 1610], guess: true },
  ap:        { name: 'AP ', box: [824, 1362, 950, 1582] },
  flaps:     { name: 'Flap selector', box: [824, 1562, 950, 1682] },
  gear:      { name: 'Gear handle', box: [820, 1066, 870, 1138] },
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
  'Autopilot': 'apDiscSS',
  'Parking Brake': 'parkBrake',
  'Engine Knob': 'engKnob',
  'Engine Button': 'engBtn',
  'BAT 1 and BAT 2 Switches': 'bat',
  'ENGINE FIRE ACKNOWLEDGE Switch': 'fireAck',
  'Left or Right PUSH TO DISCHARGE Button': 'discharge',
};

// ---------------------------------------------------------------------------
// Procedures, in menu order. Each one is a full procedure that only chair
// flying uses. (An entry can also be just a string — the id of a memory-item
// procedure in index.html's PROCS — to reuse that one as-is.)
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
  { id: 'landstall', topic: 'Maneuvers', title: 'Landing Stall', sub: '', steps: [
    { n: '1', i: 'Flaps', a: '50% (below 190 KIAS)', c: 'flaps' },
    { n: '2', i: 'Gear', a: 'DOWN', c: 'gear' },
    { n: '3', i: 'Flaps', a: '100% (below 150 KIAS)', c: 'flaps' },
    { n: '4', i: 'Heading', a: 'BUGGED — slow to near V<sub>REF</sub>', c: 'ap' },
    { n: '5', i: 'Thrust Lever', a: 'IDLE', c: 'thrust' },
    { n: '6', i: 'Pitch', a: 'UP', c: 'stick' },
    { cond: 'At the first indication of a stall:' },
    { n: '7', i: 'AOA', a: 'REDUCE, LEVEL WINGS', c: 'stick' },
    { n: '8', i: 'Thrust Lever', a: 'T/O', c: 'thrust' },
    { n: '9', i: 'Flaps', a: '50%', c: 'flaps' },
    { n: '10', i: 'Pitch for', a: 'V<sub>REF</sub>', inline: true, c: 'stick' },
    { n: '11', i: 'Gear', a: 'UP (positive rate)', c: 'gear' },
    { n: '12', i: 'Flaps', a: 'UP (at 115 KIAS)', c: 'flaps' } ] },
  { id: 'depstall', topic: 'Maneuvers', title: 'Departure Stall', sub: 'Gear as directed', steps: [
    { n: '1', i: 'Flaps', a: '50%', c: 'flaps' },
    { n: '2', i: 'Speed', a: '100 KIAS', c: 'pfd' },
    { n: '3', i: 'Thrust Lever', a: '30%', c: 'thrust' },
    { n: '4', i: 'Pitch', a: 'UP 1° PER SECOND, BANK AS DIRECTED', c: 'stick' },
    { cond: 'At the first indication of a stall:' },
    { n: '5', i: 'AOA', a: 'REDUCE, LEVEL WINGS', c: 'stick' },
    { n: '6', i: 'Thrust Lever', a: 'T/O', c: 'thrust' },
    { n: '7', i: 'Pitch for', a: 'V<sub>REF</sub>', inline: true, c: 'stick' },
    { n: '8', i: 'Gear', a: 'UP (positive rate)', c: 'gear' },
    { n: '9', i: 'Flaps', a: 'UP (at 115 KIAS)', c: 'flaps' } ] },

  // The procedures below started as copies of the memory items in index.html's
  // PROCS. They're independent now: change them here to suit chair flying and
  // the flashcards stay as they are. c: names the control to tap for each step.
  { id: 'firewarn', topic: 'Warnings', title: 'ENGINE FIRE', sub: 'Warning — in flight', steps: [
    { n: '1a', i: 'Thrust Lever', a: 'IDLE', c: 'thrust' },
    { n: '1b', i: 'Auto Throttle', a: 'MAN', c: 'autoThrust' },
    { n: '2a', i: 'Bug CAPS (or something lower)', a: '120 KIAS (APPROX.)', inline: true, c: 'ap' },
    { n: '2b', i: 'Pitch for', a: '120 KIAS (APPROX.)', inline: true, c: 'ap' },
    { n: '3', i: 'Wait', a: '15 seconds', inline: true, c: null },
    { cond: 'If ENGINE FIRE warning remains on, or secondary fire indications are present — probable engine fire:' },
    { n: 'a.', i: 'ENGINE FIRE ACKNOWLEDGE Switch', a: 'LIFT GUARD, TOGGLE', c: 'fireAck' },
    { n: 'b.', i: 'Left or Right PUSH TO DISCHARGE Button', a: 'PUSH', c: 'discharge' } ] },
  { id: 'firegnd', topic: 'Warnings', title: 'ENGINE FIRE', sub: 'Warning — on ground', steps: [
    { n: '1', i: 'ENGINE FIRE ACKNOWLEDGE Switch', a: 'LIFT GUARD, TOGGLE', c: 'fireAck' },
    { n: '2', i: 'Left or Right PUSH TO DISCHARGE Button', a: 'PUSH', c: 'discharge' },
    { n: '3', t: 'Evacuate airplane.', c: null } ] },
  { id: 'egress', topic: 'Emergency Procedures', title: 'Emergency Ground Egress', sub: '', steps: [
    { n: '1', i: 'Engine Knob', a: 'OFF', c: 'engKnob' },
    { n: '2', i: 'Engine Button', a: 'PRESS (MOMENTARY)', c: 'engBtn' },
    { n: '3', i: 'BAT 1 and BAT 2 Switches', a: 'OFF', c: 'bat' },
    { n: '4', i: 'Parking Brake', a: 'SET', c: 'parkBrake' } ] },
  { id: 'emerdes', topic: 'Emergency Procedures', title: 'Emergency Descent', sub: '', steps: [
    { n: '1', i: 'Thrust Lever', a: 'IDLE', c: 'thrust' },
    { n: '2', i: 'Pitch', a: '-20° (APPROX.)', c: 'stick' },
    { n: '3', i: 'Airspeed', a: 'INCREASE TO V<sub>MO</sub> (250 KIAS) / M<sub>MO</sub> (0.53 Mach) MAXIMUM', c: 'pfd' } ] },
  { id: 'stall', topic: 'Warnings', title: 'STALL WARNING', sub: 'Warning', steps: [
    { n: '1', i: 'AOA', a: 'REDUCE', c: 'stick' },
    { n: '2', i: 'Thrust Lever', a: 'T/O', c: 'thrust' } ] },
];
