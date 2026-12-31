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
    , name = "design-review"
    , version = Some "0.1.0"
    , description = Some
        "Agent skills that review interface work with evidence and stress-test components and routes: a read-only review with a Block or Approve verdict, and a stress skill that leaves examples and a regression test."
    , steps =
          [ file "design-review" "SKILL.md"
          , file "design-review" "SCOPE.md"
          , file "design-review" "SIGNALS.md"
          , file "design-review" "CONFORMANCE.md"
          , file "design-review" "CRITIQUE.md"
          , file "design-review" "SNAPSHOT.md"
          , file "design-review" "ATTRIBUTION.md"
          ]
        # links "design-review"
        # [ file "design-stress" "SKILL.md"
          , file "design-stress" "SCENARIOS.md"
          , file "design-stress" "STATES.md"
          , file "design-stress" "VIEWPORT.md"
          , file "design-stress" "SHIFT.md"
          , file "design-stress" "stress.ts"
          , file "design-stress" "measure.js"
          , file "design-stress" "stress.spec.ts.template"
          ]
        # links "design-stress"
    , dependencies =
      [ S.Dependency::{ module = "agent-gitignore" }
      , S.Dependency::{ module = "design-skills" }
      ]
    }
