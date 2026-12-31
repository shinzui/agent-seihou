# Scope of a change

## Resolve the target

| Target | Scope |
| --- | --- |
| `working` | Staged and unstaged changes to tracked files, and untracked files that are not ignored |
| `staged` | The index against `HEAD` |
| `branch` | From the merge base of `HEAD` and the default branch to `HEAD`, plus uncommitted work. Say that uncommitted work is included |
| `pr <number>` | The pull request, as below |
| A ref or a range | As given. Honor the user's choice of two or three dots |

With no target, take the first of these that is not empty:

1. The dirty working tree.
2. `@{upstream}..HEAD`, when the branch is ahead of its upstream.
3. The range from the merge base, when this is not the default branch.
4. Otherwise ask what to review.

Never fall back to the last commit. When a detached, shallow or mid-rebase state prevents finding a base, state the condition and ask for an explicit range. Do not repair it.

```bash
git status --short
git diff HEAD --stat
git ls-files --others --exclude-standard
```

An untracked file does not appear in `git diff`. Read it whole: all of it is new.

## A pull request

```bash
gh pr view <number> --json baseRefName,headRefOid,title,body
git fetch origin "pull/<number>/head:refs/remotes/pr/<number>"
git diff "$(git merge-base "origin/<baseRefName>" "refs/remotes/pr/<number>")" "refs/remotes/pr/<number>"
```

Read file contents with `git show <commit>:<path>`, never by checking the branch out. When `gh` is missing or not signed in, say so and ask for a ref.

## Exclude

List these under Scope, and do not review them: lockfiles, binary files, test snapshots, and generated files, such as anything under `packages/tokens/generated/`, a generated route tree, and `okf-docs/`.

One exception: a generated token file that changed with no change under `tokens/` is a finding in the tokens area.

## Blast radius

Look one step outward: for each changed module, find the files that import it. Take a second step only when the changed file is a token source, a global stylesheet or a file in the component package, because those reach every screen.

Read at most five consumers: route and entry files first, then the files that import the most changed modules, then the nearest by path. Say how many you did not read.

## The status of a finding

- **Introduced**: the defect is something the change added, and you can point at it in the new line. A literal color is introduced, also when it replaced a role.
- **Regression**: the defect is something now missing. The change took away a name, a focus style or a state that worked.
- **Already present**: the defect exists at the base. Confirm it with `git blame` or by reading the base version. Never assume it.

## The intent

Compare the change with what its commit or pull request says it does. Look for the incomplete change:

- a new variant that lacks some states;
- a new string with no entry in the message catalog;
- a new component with no examples file.
