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
    , name = "design-direction"
    , version = Some "0.2.0"
    , description = Some
        "Agent skills that establish design direction: design-brief writes the product and design context files and surface briefs and records design corrections as rules; design-explore compares variants behind a development-only picker and researches interface problems with evidence."
    , steps =
          [ file "design-brief" "SKILL.md"
          , file "design-brief" "INIT.md"
          , file "design-brief" "BRIEF.md"
          , file "design-brief" "BUNDLE.md"
          , file "design-brief" "DOCUMENT.md"
          , file "design-brief" "LEARN.md"
          , file "design-brief" "ATTRIBUTION.md"
          ]
        # links "design-brief"
        # [ file "design-explore" "SKILL.md"
          , file "design-explore" "VARIANTS.md"
          , file "design-explore" "PICKER.md"
          , file "design-explore" "RESEARCH.md"
          ]
        # links "design-explore"
    , dependencies = [ S.Dependency::{ module = "design-skills" } ]
    }
