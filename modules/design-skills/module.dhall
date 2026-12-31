let S =
      https://raw.githubusercontent.com/shinzui/seihou-schema/367b0a1390ac1ed3dda6e2cacfdf3e72b1f624df/package.dhall
        sha256:ef20d62c240dfe0e1126e05534d58c467188af4198307ad3c2a4a713bcd93505

let file =
      \(skill : Text) ->
      \(name : Text) ->
        S.Step::{
        , strategy = "copy"
        , src = "${skill}/${name}"
        , dest = "agents/skills/${skill}/${name}"
        }

let link =
      \(skill : Text) ->
      \(harness : Text) ->
        S.Step::{
        , strategy = "symlink"
        , lifecycle = Some "checkout"
        , src = "agents/skills/${skill}"
        , dest = "${harness}/skills/${skill}"
        }

let links =
      \(skill : Text) ->
        [ link skill ".claude", link skill ".codex", link skill ".agents" ]

in  S.Module::{
    , name = "design-skills"
    , version = Some "0.1.0"
    , description = Some
        "Agent skills for interface design on React Aria Components: an entry skill with shared protocol files, craft rules, and accessibility rules."
    , steps =
          [ file "design" "SKILL.md"
          , file "design" "CONTEXT.md"
          , file "design" "FLOOR.md"
          , file "design" "STACK.md"
          , file "design" "MODERN-CSS.md"
          , file "design" "REPORT.md"
          , file "design" "ATTRIBUTION.md"
          ]
        # links "design"
        # [ file "design-craft" "SKILL.md"
          , file "design-craft" "typography.md"
          , file "design-craft" "color.md"
          , file "design-craft" "layout.md"
          , file "design-craft" "surfaces.md"
          , file "design-craft" "writing.md"
          ]
        # links "design-craft"
        # [ file "design-a11y" "SKILL.md"
          , file "design-a11y" "focus-and-keyboard.md"
          , file "design-a11y" "forms.md"
          , file "design-a11y" "pointer-and-targets.md"
          , file "design-a11y" "announcements-and-time.md"
          , file "design-a11y" "zoom-and-motion.md"
          ]
        # links "design-a11y"
    , dependencies = [ S.Dependency::{ module = "agent-gitignore" } ]
    }
