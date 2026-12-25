// One-liners. LINES are written for real trades and only show while their result still holds
// (`if` is the winner's team number, or 'even', 'early', 'undone'). BANK covers every other trade.
export const LINES = {
  '2-3-d25': { if: 3, t: "James got Franz Wagner and kept him for a long weekend. That's not a trade, that's a fucking Airbnb." },
  '3-7-d28': { if: 3, t: "Ishaan paid for the names. James got the points. Names don't score for shit." },
  '1-3-d38': { if: 3, t: 'Andre got four players, traded away all four, and still managed to lose the damn thing.' },
  '1-3-d39': [{ if: 1, t: "James traded LeBron to Andre for Kawhi, then gave Kawhi back. That's a fucking donation." }, { if: 'even', t: 'James gave up LeBron for Kawhi, gave Kawhi back two weeks later, and it still came out even. What the fuck.' }],
  '4-7-d40': { t: 'Franz Wagner was on his fourth team in 16 days. Jake saw that and still gave up fucking Towns.' },
  '1-5-d41': { t: 'Andre had LeBron for a weekend and flipped him like a stolen bike.' },
  '2-7-d42': { if: 'undone', t: 'Lasted two days. Then they both woke up and said "what the fuck did we do."' },
  '2-10-d43': { t: 'Scottie Barnes spent three days with Darin. The man was a layover.' },
  '2-7-d43': { if: 'undone', t: 'The trade where Darin and Ishaan un\u2011fucked the other trade.' },
  '4-10-d44': { if: 10, t: 'Kyrie, AD and Ingram. Jake built one hell of a team for 2020.' },
  '2-3-d46': [{ if: 2, t: 'Darin won a trade. Screenshot this shit before it changes.' }, { if: 'even', t: "Seven players switched teams and nobody got better. James and Darin could've just stayed the fuck home." }],
  '1-10-d52': { if: 1, t: 'Andre robbed Thomas, and Thomas held the fucking door.' },
  '1-3-d55': { if: 3, t: 'Ten players changed teams. Andre picked five of them and still got his ass kicked.' },
  '3-4-d58': { t: "James gave up Maxey and LaMelo for Cade, then shipped Cade within a week. Nobody's fucking safe." },
  '1-8-d59': { if: 'even', t: 'Andre made a fair trade. Check his pockets anyway.' },
  '3-8-d63': { t: 'James has now traded away Donovan Clingan twice. Leave the man the fuck alone.' },
  '2-9-29969434': { t: 'Arthur finally made a trade. All it took was this app telling him to go fuck himself.' },
  '3-7-d64': { t: "Devin Booker was on James's team for seven hours. That's one shift at Chipotle." },
  '3-6-d64': { t: 'James got Booker at dinner and flipped him for fucking Jokic before sunrise.' }
};
// Shown above the one-liner on that trade, whatever the result
export const TOP = { '1-8-d59': 'Jamal Murray fnnnnnn' };
export const BANK = {
  robbery: ['{W} should have to give the police a statement about this.', '{L} read this offer, thought about it, and pressed accept. On purpose.', 'Someone check on {L}. This was a goddamn mugging.', 'This looks like a joke offer. {L} said yes.', '{L} got his ass handed to him and signed for the delivery.', 'There are wire fraud victims who got a better deal than {L}.'],
  up: ['{up} started cooking after this trade. {L} is fucking sick about it.', '{up} got better after this trade. {L} has some questions for God.', "{L} has stopped checking {up}'s box scores.", '{up} is a problem now. {L} had a hand in that.'],
  dud: ['{dud} was fine until {L} wanted him.', '{L} bought the top on {dud} and rode it straight into the ground.', "{L} got {dud}'s name. The game is still in the mail.", '{L} traded for {dud} and got his fucking stunt double.'],
  upset: ['On paper {L} won this. Paper can go fuck itself.', '{L} did the math. The math was wrong as hell.', '{L} had the better side of this right up until the games started.', 'The season averages loved this for {L}. The season averages are full of shit.'],
  win: ['{W} won this one quietly. {W} will not be quiet about it.', '{L} would love to talk about literally anything else.', 'Not a robbery. More of a firm pickpocketing.', '{L} is one "good trade bro" text away from losing it.', "{L} has reread this trade more times than he'd admit.", '{L} pressed accept and his team has been pissed ever since.'],
  even: ['{A} and {B} shook hands and nothing fucking happened.', '{A} and {B} swapped headaches. Same fucking headache.', 'All that negotiating to end up exactly where they started. Dumbasses.', 'A perfectly fair trade. How boring is that shit.', '{A} thinks he won. {B} thinks he won. Neither one did a damn thing.', '{A} and {B} worked really hard on absolutely nothing.'],
  early: ['Too soon to call. Talk your shit while you still can.', 'Nobody knows yet, but someone here already fucked up.', 'One of these two is an idiot. Results pending.', "Check back in a week, when somebody's crying.", '{A} and {B} are both refreshing this app right now. Pathetic.'],
  undone: ['They swapped, panicked, and swapped back. Cowards.', 'Two trades, zero difference. Give them both a fucking medal.', 'Both of them slept on it. Both of them were ashamed.', "Two trades and nobody's roster changed. Unbelievable fucking work."],
  three: ['Three people agreed on something. In this league. Holy shit.', 'Three guys had to say yes to this. Not one of them thought it through.', 'This took three teams and not one person said stop.', 'Three teams in on this, and all three think they fleeced the other two.'],
  flip: ["{F} didn't trade for {flip}. He fucking test-drove him.", '{F} checked out {flip} like a library book.', '{F} got {flip}, changed his mind, and shipped his ass out.', "{flip} never even unpacked at {F}'s place."],
  big: ['{n} players in one trade. Just redraft the whole fucking league.', '{n} players moved. Nobody involved can name all of them.', '{n} guys got traded at once. Half of them found out from this app.', "{n} players. This isn't fantasy, it's a fucking evacuation."]
};
// First one that fits and isn't taken. Only shown once a team has made three trades.
export const SUMMARY = [
  { if: p => p.real >= 7 && p.kept / p.got < 0.45, t: p => `${p.got} players in, ${p.kept} still here. Runs his roster like a fucking bus station.` },
  { if: p => p.worst && p.worst.gain <= -120, t: () => 'Will be hearing about that one trade until he fucking dies.' },
  { if: p => p.after[1] >= 3 && p.after[0] === p.after[1] && p.after[1] === p.real && p.lossRate >= 5, t: () => 'Every trade came right after a loss. In his defense, he loses a lot.' },
  { if: p => p.l >= 2 && !p.w, t: p => `0 wins in ${p.real} trades. That's why everyone texts him first.` },
  { if: p => p.w >= 3 && p.gain >= 150, t: () => 'If he texts you an offer, ask yourself what the hell he knows.' },
  { if: p => p.w > p.l + 1, t: () => 'More wins than losses. Do not open his texts.' },
  { if: p => p.l > p.w + 1, t: () => 'Keep sending him offers. Seriously.' },
  { if: p => p.kept === p.got && p.got >= 5, t: () => "Still has every guy he's traded for. Some of them are there out of pride." },
  { if: p => p.w === p.l && p.w, t: () => 'Wins one, loses one, learns nothing.' },
  { if: p => p.w === p.l && p.w, t: () => 'Perfectly average at this. Somehow still has opinions.' },
  { if: p => p.gain < 0, t: () => 'Down on trades overall. Up on confidence.' },
  { if: () => true, t: () => 'No pattern, no plan, still hitting accept.' }
];
