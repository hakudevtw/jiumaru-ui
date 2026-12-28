# After release

To finish on release day, right after the release checklist (`.claude/skills/release`): these need
the site public or the packages on npm. Delete a line when it is done.

- [ ] Install from npm into a fresh project (so far only tried from local tarballs).
- [ ] `npx shadcn@latest add https://ui.jiumaru.com/r/button.json` works.
- [ ] PWA: Chrome offers to install the site, and "Add to Home Screen" works on a phone. There is
      only a manifest, no offline cache on purpose.
- [ ] Page changes were slow online (12/25): `__next.$d$lang…` is redirected to a `%24` version
      first. Measure again.
- [ ] Protect the `main` branch and work through pull requests.
- [ ] Measure on a phone: toast dragging; the sidebar animates `width`, Progress animates `width`,
      `left` and a mask.
