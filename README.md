# The Useless Invention Pitch Tank — make.fun entry

Entry by R4SEED for the make.fun bounty "The Useless Invention Pitch Tank"
(competition `u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7`).

## What it does

`main.ts` writes a single line (under 200 characters) to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`): a straight-faced sales
pitch for a completely useless everyday invention — a made-up object with an
ordinary job it manages to do worse than nothing.

The pitch was drafted in three variants (ATM method: mini-story + one
concrete detail + a twist) and the sharpest was kept: a solar-powered
flashlight that charges all day in the sun, switches itself off the moment
you step indoors, and shines brightest in the drawer where you keep the
batteries it doesn't need.

## Run it

```sh
node main.ts
```

Requires Node 22.18+ (runs TypeScript as-is). No network access, no
randomness — every run produces byte-identical output.

## Test

Run from a different directory with a scratch output dir and check the gate
(UTF-8, 1–200 characters, single line, not whitespace-only):

```sh
mkdir -p /tmp/pitch-test-out
cd /tmp && MAKEFUN_OUTPUT_DIR=/tmp/pitch-test-out node /path/to/repo/main.ts
wc -c /tmp/pitch-test-out/entry.txt
```

Verified: exit 0, 187 characters, 1 line, deterministic across runs
(identical sha256).

## License

MIT — see `LICENSE`.
