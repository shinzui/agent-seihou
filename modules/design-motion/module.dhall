let S =
      https://raw.githubusercontent.com/shinzui/seihou-schema/367b0a1390ac1ed3dda6e2cacfdf3e72b1f624df/package.dhall
        sha256:ef20d62c240dfe0e1126e05534d58c467188af4198307ad3c2a4a713bcd93505

let file =
      \(name : Text) ->
        S.Step::{
        , strategy = "copy"
        , src = "design-motion/${name}"
        , dest = "agents/skills/design-motion/${name}"
        }

let link =
      \(harness : Text) ->
        S.Step::{
        , strategy = "symlink"
        , lifecycle = Some "checkout"
        , src = "agents/skills/design-motion"
        , dest = "${harness}/skills/design-motion"
        }

in  S.Module::{
    , name = "design-motion"
    , version = Some "0.1.0"
    , description = Some
        "Agent skill for interface motion on React Aria Components: decides whether a change should animate, and builds or reviews the motion with CSS, state attributes and motion tokens."
    , steps =
          [ file "SKILL.md"
          , file "VALUES.md"
          , file "RULES.md"
          , file "ENTER-EXIT.md"
          , file "CHOREOGRAPHY.md"
          , file "GESTURES.md"
          , file "PERFORMANCE.md"
          , file "REVIEW.md"
          , file "ATTRIBUTION.md"
          ]
        # [ link ".claude", link ".codex", link ".agents" ]
    , dependencies = [ S.Dependency::{ module = "design-skills" } ]
    }
