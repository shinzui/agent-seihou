# Release mode

Use this in an author repository, one that publishes. A consumer installs from a committed state of this repository, so a release is a version that is right, a registry that is proven, and a commit.

## 1. See what changed

Compare with the last release: `git log --oneline -- packages/tokens/release.json` finds the commit that recorded it, and `git diff <commit> -- tokens packages/tokens/generated/TOKENS.md packages/ui/src` shows what a consumer will receive.

## 2. Raise the tokens version

The version in `packages/tokens/package.json` changes whenever what the package ships changes. A consumer's lockfile holds the checksum of the old file, so new contents under an old version never arrive.

| Change, below version 1.0 | Step |
| --- | --- |
| A token, role, custom property or TypeScript export added, removed or renamed | Minor |
| Anything else that ships, such as a value or a pairing | Patch |

From 1.0 on, a removal or a rename is a major step.

Then run `bun run tokens:release`, which records the version and a hash of the contents in `packages/tokens/release.json`. `bun run test` fails while the record and the package disagree. A change to components alone needs no version.

When the record holds no contents, this is the first release: run the command without raising anything, unless a consumer already synchronized from here.

## 3. Prove the registry

1. `bun run registry:build` derives the items, packs the tokens and writes the manifest. There is no list of items to edit. A leftover file in `packages/tokens/generated/` that no output explains is refused; delete it if an output was renamed or turned off.
2. `bun run registry:check` installs every item into a scratch project and type-checks it. It needs the network. When it cannot run, say that the release is not proven.
3. `just check`.

## 4. Commit

The synchronization refuses a repository with uncommitted or untracked files, and one whose tokens changed under the same version. So a release is not finished until it is committed. Ask the user before committing. Create no tag and push nothing unless asked, and name the commit that a tag would stand on.

## 5. Write the release note

Keep it short, for the person who will synchronize:

- Tokens added, removed or renamed, each with its replacement, and the new version.
- Components added or changed, with the corrections applied.
- What a consumer has to do. Normally that is only `bun run design-system:sync`, with `--add <name>` for a component it does not have yet. A rename or a removal lists the code to change.
