let S =
      https://raw.githubusercontent.com/shinzui/seihou-schema/367b0a1390ac1ed3dda6e2cacfdf3e72b1f624df/package.dhall
        sha256:ef20d62c240dfe0e1126e05534d58c467188af4198307ad3c2a4a713bcd93505

let file =
      \(name : Text) ->
        S.Step::{
        , strategy = "copy"
        , src = "design-system/${name}"
        , dest = "agents/skills/design-system/${name}"
        }

let link =
      \(harness : Text) ->
        S.Step::{
        , strategy = "symlink"
        , lifecycle = Some "checkout"
        , src = "agents/skills/design-system"
        , dest = "${harness}/skills/design-system"
        }

in  S.Module::{
    , name = "design-system-skills"
    , version = Some "0.1.1"
    , description = Some
        "Agent skill for changing and consuming a design system built on design tokens, React Aria Components and the shadcn React Aria base: add or change tokens, add components with the known upstream corrections, release, and sync a consuming application."
    , steps =
        [ file "SKILL.md"
        , file "CONTRACT.md"
        , file "MODE-TOKENS.md"
        , file "MODE-COMPONENT.md"
        , file "MODE-RELEASE.md"
        , file "MODE-CONSUME.md"
        , file "CORRECTIONS.md"
        , file "ATTRIBUTION.md"
        , link ".claude"
        , link ".codex"
        , link ".agents"
        ]
    , dependencies =
      [ S.Dependency::{ module = "agent-gitignore" }
      , S.Dependency::{ module = "design-skills" }
      ]
    }
