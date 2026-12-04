# Spare art (not built into the game)

`tools/build.py` embeds everything in `art/`; files here are kept for later and are not embedded.

- `galahook-battle.png`, `galaelitehook-battle.png` (+ `*skin-battle.png` fur masks): the January party rabbits
  with a hook; `ballhook-battle.png`, `ballelitehook-battle.png` (+ skin masks): the January frogs with a hook. Hooks aren't taught until Chapter Four and the January event opens in Chapter Two, so the January
  company has no hook class. To use them, move them into `art/` and add `hook: 'hook'` to the gala/ball poses in
  `artResolve` (00-util.js).
- `gala-cut.py`, `gala-mask.py`: how the January party-rabbit art (`art/gala*`) was cut out of the three sheets and
  how its fur masks (`gala*skin`) were made: hue/saturation/lightness picks the beige fur, thin parts (shafts,
  bowstrings) are dropped by a distance transform, small pieces in the battle poses (shirt fronts, handles) are
  dropped, and a few boxes are erased by hand. Paths point at the original uploads, so they are a record, not a tool.
- `ball-cut.py`, `ball-mask.py`: the same for the January frogs (`art/ball*`, skin masks `ball*skin`): the green skin is
  picked by hue (50–115), well clear of the silver and gold.
