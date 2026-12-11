# Workout Routine Generator: a routine built to beat laziness

> Published: 2026-12-11
> App: <https://lysander086.github.io/Lysander-blog/workout-routine-generator/>

The hardest part of a workout is starting. This small web app is built around that one fact. You tell it what you have, it writes a short routine, and a 3D figure shows each move while a timer counts you through it.

It runs in the browser. No install, no account.

## How to use it

1. Open the app: <https://lysander086.github.io/Lysander-blog/workout-routine-generator/>
2. Pick what you have. Any mix works.
   - **Standing only**: no equipment, no floor work
   - **Yoga mat**: floor moves
   - **Dumbbells**
3. Pick a length (presets from 5 to 60 min, or type your own up to 180 min) and an effort level.
4. Press **Generate routine**, then **Start**. Press Generate again to shuffle the moves.

An **Up next** panel always names the next move, its cue and the rest before it, and a small second figure previews it while you work. During each rest the main figure switches to the next move, the same way follow-along workout videos do. That makes it easy to film your own follow-along video without guessing what comes next.

Routines over 20 minutes are split into 10-move blocks with a one-minute water break between them.

## Why the routine beats laziness

1. **Just start.** The first two moves are too easy to refuse. Starting is the hard part, so it is made trivial.
2. **No gap to quit in.** The opening block has no rest, so you are warm before you can talk yourself out of it.
3. **Short blocks, new move each time.** Nothing lasts long enough to get boring.
4. **Hard part late and short.** By then you are already most of the way through.
5. **End on a stretch.** Finishing on something pleasant makes tomorrow easier to start.

On a really lazy day: Standing only, 5 min, Easy. Doing the small one counts.

## The default routine (standing only, 10 min)

This is what the app generates first. No equipment, no floor.

```text
# Anti-lazy routine · standing only · 10 min
# 1. Just start (too easy to skip)
rest interval 0
march in place 40s | easy pace, swing your arms
arm circles 40s | big slow circles, shoulders down
# 2. Wake up
rest interval 20s
jumping jack 40s | land soft, arms all the way up
squat 40s | sit back, chest up, knees over toes
torso twist 40s | hips forward, turn the ribs
# 3. Push (the hard part, then you are done)
high knees 40s | knees to hip height, quick feet
reverse lunge 40s | step back, both knees to 90°, swap sides
knee to elbow 40s | opposite elbow to knee, twist from the waist
butt kicks 40s | heels to glutes, stay light
# 4. Cool down (finish feeling good)
rest interval 0
side reach 50s | reach up and over, breathe out
forward fold 50s | reach tall, then hang loose
```

## Write your own

The routine is plain text, and you can edit it in the app. One exercise per line: name, then time.

| Line | What it does |
| --- | --- |
| `rest interval 20s` | Default rest between exercises, from this line down. `rest interval 0` means no rest. |
| `push up 1 min` | An exercise. Time can be `40s`, `1 min`, `1:30`. A bare number means seconds. |
| `plank 45s \| hips level` | Text after the bar is a cue shown under the name. |
| `rest 60s` | A longer rest after the exercise above it. |
| `# Warm up` | A section heading. Not timed. |
| `rounds 3` | Repeat the whole list 3 times. |

A minimal example:

```text
rest interval

push up 1 min
situp 1 min
```

## What the 3D figure knows

37 moves have a 3D demo. Any other name still gets a timer, just no demo.

- **Standing:** march in place, arm circles, jumping jack, high knees, squat, reverse lunge, knee to elbow, torso twist, calf raise, shadow boxing, butt kicks, good morning, side reach, forward fold
- **Yoga mat:** cat cow, bird dog, glute bridge, sit up, superman, leg raise, plank, push up, mountain climber, bicycle crunch, child's pose, downward dog
- **Dumbbells:** dumbbell march, bicep curl, lateral raise, bent over row, dumbbell deadlift, goblet squat, triceps extension, shoulder press, dumbbell lunge, dumbbell swing, thruster

## Notes

- The figure shows the general shape of each move. It is not a substitute for coaching. Stop if something hurts.
- Source: [`gh-pages` branch, `workout-routine-generator/`](https://github.com/Lysander086/Lysander-blog/tree/gh-pages/workout-routine-generator). One HTML file. 3D rendering uses [three.js](https://threejs.org/) (MIT).
