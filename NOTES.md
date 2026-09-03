# Notes: hand-built vs. shadcn/ui

## Setup note

`npx shadcn@latest init` and `add` both failed in this sandbox — the CLI's
component registry lives at `ui.shadcn.com`, which isn't on the container's
network allowlist (`npx shadcn add dialog tabs` returned "You are not
authorized to access the item at https://ui.shadcn.com/...", which is really
the egress proxy blocking the domain). I fetched the same source files
directly from the shadcn-ui GitHub repo
(`apps/v4/registry/new-york-v4/ui/{dialog,tabs,button}.tsx`, the current
`new-york-v4` style), wired up `class-variance-authority`, `radix-ui`,
`tailwind-merge`, `clsx`, `lucide-react`, and Tailwind v4 by hand, and
dropped the files into `src/components/ui/`. Functionally identical to what
`add` would have produced — I just skipped the CLI's file-fetch step.
Everything typechecks and builds (`npm run build`); see `src/shadcn-demo/`
for a small page that renders both installed components.

## What shadcn actually ships

The single biggest surprise: **shadcn's `dialog.tsx` and `tabs.tsx` contain
almost no accessibility logic of their own.** They're thin styling wrappers
(Tailwind classes + `cva` variants) around Radix UI's unstyled primitives
(`radix-ui`'s `Dialog` and `Tabs` exports). All the ARIA-APG behavior I
hand-wrote lives inside Radix's primitive package, not in the code the CLI
generates. That reframes the exercise a bit: shadcn's contribution is
consistent styling and composition ergonomics; Radix's contribution is
correctness.

## Concrete gaps between my version and shadcn's (Radix's)

1. **No `aria-describedby` wiring.** shadcn's `DialogContent` pairs with a
   `DialogDescription` component, and Radix automatically connects it to
   the dialog via `aria-describedby`, so screen readers announce the
   supporting text right after the title when the dialog opens. My `Modal`
   only sets `aria-labelledby` — I never gave it a description slot, so any
   body copy is silently skipped by that automatic announcement.

2. **No background scroll lock.** Radix's `Dialog.Content` disables
   scrolling on the `<body>` while the dialog is open (in addition to the
   `inert` trick I used to remove the background from the a11y tree). I
   only handled focus/AT reachability; a sighted mouse or trackpad user can
   still scroll the page behind my overlay while the modal is open, which
   is disorienting even though focus itself is correctly trapped.

3. **No dev-time enforcement of an accessible name.** Radix's `Dialog`
   warns in the console if you render `Dialog.Content` without a
   `Dialog.Title` (or an explicit `aria-label`). My `Modal` *requires* a
   `title` prop, which accidentally gets me to the same place, but nothing
   stops a future edit from passing an empty string — there's no runtime
   guard rail like Radix has.

4. **Tabs: no vertical orientation / no disabled tabs.** Radix's `Tabs`
   takes an `orientation` prop and swaps ArrowLeft/ArrowRight for
   ArrowUp/ArrowDown automatically for vertical tab lists, and its
   `Tabs.Trigger` accepts `disabled` and skips disabled tabs when arrow-key
   navigating past them. My `Tabs` hard-codes horizontal Left/Right/Home/End
   and has no concept of a disabled tab — arrow navigation would happily
   land on and "activate" one if I added a `disabled` prop without also
   updating the key handler.

5. **Tabs: no `forceMount` / animation hook for hidden panels.** shadcn's
   `TabsContent` is a straightforward pass-through, but because it's a
   Radix primitive it exposes a `forceMount` prop so consumers can keep an
   inactive panel mounted (e.g. to animate it out) while Radix still hides
   it from the accessibility tree correctly. My panels use a plain `hidden`
   attribute, which is correct for AT but means I'd have to rebuild that
   plumbing myself if I ever wanted an exit transition.

6. **Focus-trap edge cases.** My trap logic (Tab/Shift+Tab wrap between
   first/last focusable child) is correct for the common case but is a
   from-scratch reimplementation; Radix's equivalent additionally handles
   things like the trigger element being unmounted before the dialog
   closes, and re-computing the focusable set if the DOM inside the dialog
   changes while it's open. I didn't hit these in manual testing, but they
   weren't something I'd considered until reading the primitive's source.

## What I verified by hand (all three components)

- **Modal**: Tab/Shift+Tab cycles only within the dialog; Escape closes it;
  focus starts on the first focusable element inside on open and returns to
  the "Open dialog" button on close; background is `inert` while open.
- **Tabs**: ArrowLeft/ArrowRight move and activate (wrapping at the ends),
  Home/End jump to first/last, only the active tab sits in the Tab order
  (roving `tabindex`), each panel is reachable by Tab after its tab.
- **Disclosure**: native `<button>` gives Enter/Space for free; `aria-expanded`
  toggles; collapsed content is `hidden` (out of the tab order and a11y tree).

## TypeScript

No `any` anywhere in `src/playground` or `App.tsx` (grepped for `: any`,
`<any>`, `as any` — none found). `npm run build` (`tsc -b && vite build`)
passes clean, including the shadcn/Radix files.
