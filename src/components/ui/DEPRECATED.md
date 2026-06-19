# `components/ui/` is deprecated

These primitives moved to the Atomic Design structure:

- Atoms → `src/components/atoms/<name>/`
- Molecules → `src/components/molecules/<name>/`

Every file here is now a thin re-export of the matching atom, kept only so any
lingering `@/components/ui/*` import keeps working. The Storybook entries are
hidden (`Deprecated/ui/*`, tagged `!dev`).

**Delete this folder** once you've confirmed nothing imports from it:

```bash
git rm -r src/components/ui
```

(The folder couldn't be removed in the session that created the atoms/molecules
because the sandboxed shell had no access to the WSL-mounted working directory.)
