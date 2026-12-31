let S =
      https://raw.githubusercontent.com/shinzui/seihou-schema/367b0a1390ac1ed3dda6e2cacfdf3e72b1f624df/package.dhall
        sha256:ef20d62c240dfe0e1126e05534d58c467188af4198307ad3c2a4a713bcd93505

in  S.Module::{
    , name = "exec-plan"
    , version = Some "0.18.0"
    , description = Some
        "Claude skill for creating, implementing, and managing execution plans (ExecPlans) — self-contained design documents that guide implementation of features and system changes."
    , vars =
      [ S.VarDecl::{
        , name = "skill.name"
        , type = "text"
        , default = Some "exec-plan"
        , description = Some "Name of the skill directory"
        , required = True
        , validation = Some "[a-z][a-z0-9-]*"
        }
      , S.VarDecl::{
        , name = "intentions.enabled"
        , type = "bool"
        , default = Some "false"
        , description = Some
            "Enable intention tracking — reuses an existing plan Intention ID or prompts when missing, and adds an Intention: trailer to commits"
        , required = False
        }
      , S.VarDecl::{
        , name = "intentions.rei"
        , type = "bool"
        , default = Some "false"
        , description = Some
            "Complete the plan's intention in Rei at close-out — needs intentions.enabled and the rei CLI; leave off when you do not use Rei"
        , required = False
        }
      , S.VarDecl::{
        , name = "discipline.enabled"
        , type = "bool"
        , default = Some "false"
        , description = Some
            "Add the Risk and Budget section — a plan proves its riskiest assumption first, and an unplanned experiment above discipline.budget needs approval; for projects where a wrong design bet or a long experiment is expensive"
        , required = False
        }
      , S.VarDecl::{
        , name = "discipline.budget"
        , type = "text"
        , default = Some "2 hours"
        , description = Some
            "Duration above which an experiment, benchmark, or investigation the plan does not list needs the user's approval; builds and checks that acceptance requires are exempt"
        , required = False
        , validation = Some "[1-9][0-9]* (minute|minutes|hour|hours)"
        }
      ]
    , exports = [ { var = "skill.name", alias = None Text } ]
    , prompts =
      [ S.Prompt::{
        , var = "intentions.enabled"
        , text = "Enable intention tracking for commits?"
        }
      , S.Prompt::{
        , var = "intentions.rei"
        , text = "Complete intentions in Rei at plan close-out? (requires the rei CLI)"
        , when = Some "Eq intentions.enabled true"
        }
      , S.Prompt::{
        , var = "discipline.enabled"
        , text = "Add risk and budget discipline? (for projects where a wrong design bet or a long experiment is expensive)"
        }
      , S.Prompt::{
        , var = "discipline.budget"
        , text = "Longest unplanned experiment allowed without approval (for example: 2 hours, 30 minutes)"
        , when = Some "Eq discipline.enabled true"
        }
      ]
    , steps =
      [ S.Step::{
        , strategy = "template"
        , src = "SKILL.md"
        , dest = "agents/skills/{{skill.name}}/SKILL.md"
        }
      , S.Step::{
        , strategy = "copy"
        , src = "PLANS.md"
        , dest = "agents/skills/{{skill.name}}/PLANS.md"
        }
      , S.Step::{
        , strategy = "copy"
        , src = "ADR.md"
        , dest = "agents/skills/{{skill.name}}/ADR.md"
        }
      , S.Step::{
        , strategy = "copy"
        , src = "init-plan.ts"
        , dest = "agents/skills/{{skill.name}}/init-plan.ts"
        }
      , S.Step::{
        , strategy = "copy"
        , src = "record-provenance.ts"
        , dest = "agents/skills/{{skill.name}}/record-provenance.ts"
        }
      , S.Step::{
        , strategy = "copy"
        , src = "provenance-model.ts"
        , dest = "agents/skills/{{skill.name}}/provenance-model.ts"
        }
      , S.Step::{
        , strategy = "copy"
        , src = "PROVENANCE.md"
        , dest = "agents/skills/{{skill.name}}/PROVENANCE.md"
        }
      , S.Step::{
        , strategy = "copy"
        , src = "FRICTION.md"
        , dest = "agents/skills/{{skill.name}}/FRICTION.md"
        }
      , S.Step::{
        , strategy = "copy"
        , src = "record-friction.ts"
        , dest = "agents/skills/{{skill.name}}/record-friction.ts"
        }
      , S.Step::{
        , strategy = "template"
        , src = "INTENTIONS-SECTION.md"
        , dest = "agents/skills/{{skill.name}}/SKILL.md"
        , when = Some "Eq intentions.enabled true"
        , patch = Some "append-section"
        }
      , S.Step::{
        , strategy = "symlink"
        , lifecycle = Some "checkout"
        , src = "agents/skills/{{skill.name}}"
        , dest = ".claude/skills/{{skill.name}}"
        }
      , S.Step::{
        , strategy = "symlink"
        , lifecycle = Some "checkout"
        , src = "agents/skills/{{skill.name}}"
        , dest = ".codex/skills/{{skill.name}}"
        }
      , S.Step::{
        , strategy = "symlink"
        , lifecycle = Some "checkout"
        , src = "agents/skills/{{skill.name}}"
        , dest = ".agents/skills/{{skill.name}}"
        }
      ]
    , dependencies =
      [ S.Dependency::{ module = "agent-gitignore" }

      ]
    , migrations =
      [ S.Migration::{
        , from = "0.1.3"
        , to = "0.2.0"
        , ops =
          [ S.MigrationOp.MoveFile
              { src = "claude/skills/exec-plan/SKILL.md"
              , dest = "agents/skills/exec-plan/SKILL.md"
              }
          , S.MigrationOp.MoveFile
              { src = "claude/skills/exec-plan/PLANS.md"
              , dest = "agents/skills/exec-plan/PLANS.md"
              }
          , S.MigrationOp.RunCommand
              { run = "rm -rf .claude/skills/exec-plan claude/skills/exec-plan"
              , workDir = None Text
              }
          , S.MigrationOp.RunCommand
              { run = "mkdir -p .claude/skills .agents/skills"
              , workDir = None Text
              }
          , S.MigrationOp.RunCommand
              { run =
                  "ln -sfn ../../agents/skills/exec-plan .claude/skills/exec-plan"
              , workDir = None Text
              }
          , S.MigrationOp.RunCommand
              { run =
                  "ln -sfn ../../agents/skills/exec-plan .agents/skills/exec-plan"
              , workDir = None Text
              }
          ]
        }
      , S.Migration::{
        , from = "0.7.0"
        , to = "0.8.0"
        , ops =
          [ S.MigrationOp.RunCommand
              { run =
                  "if [ -d docs/adr ] && [ -n \"$(find docs/adr -type f -name '*.md' ! -name index.md ! -name log.md -print -quit)\" ]; then seihou install https://github.com/shinzui/okf-profiles.git --module adopt-architecture-decisions && seihou agent run adopt-architecture-decisions \"Reconcile existing ADRs during the exec-plan 0.8.0 upgrade. Preserve repository-specific history and conventions while enforcing the shared profile. Do not stop until strict profile and log validation passes.\" --batch --provider claude-cli --model claude-sonnet-5 && test -f docs/adr/profile.dhall && dhall type --file docs/adr/profile.dhall >/dev/null && okf validate docs/adr --strict --profile docs/adr/profile.dhall --profile-enforce --log-enforce; fi"
              , workDir = None Text
              }
          ]
        }
      ]
    }
