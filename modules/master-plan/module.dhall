let S =
      https://raw.githubusercontent.com/shinzui/seihou-schema/367b0a1390ac1ed3dda6e2cacfdf3e72b1f624df/package.dhall
        sha256:ef20d62c240dfe0e1126e05534d58c467188af4198307ad3c2a4a713bcd93505

in  S.Module::{
    , name = "master-plan"
    , version = Some "0.18.0"
    , description = Some
        "Claude skill for creating and managing master plans (MasterPlans) — coordination documents that decompose large initiatives into multiple ExecPlans with dependencies and integration points."
    , vars =
      [ S.VarDecl::{
        , name = "mp.skill.name"
        , type = "text"
        , default = Some "master-plan"
        , description = Some "Name of the master-plan skill directory"
        , required = True
        , validation = Some "[a-z][a-z0-9-]*"
        }
      , S.VarDecl::{
        , name = "exec-plan.skill.name"
        , type = "text"
        , default = Some "exec-plan"
        , description = Some
            "Name of the exec-plan skill directory (for cross-references in templates)"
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
    , exports = [ { var = "mp.skill.name", alias = None Text } ]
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
        , dest = "agents/skills/{{mp.skill.name}}/SKILL.md"
        }
      , S.Step::{
        , strategy = "template"
        , src = "MASTERPLAN.md"
        , dest = "agents/skills/{{mp.skill.name}}/MASTERPLAN.md"
        }
      , S.Step::{
        , strategy = "template"
        , src = "init-masterplan.ts"
        , dest = "agents/skills/{{mp.skill.name}}/init-masterplan.ts"
        }
      , S.Step::{
        , strategy = "template"
        , src = "INTENTIONS-SECTION.md"
        , dest = "agents/skills/{{mp.skill.name}}/SKILL.md"
        , when = Some "Eq intentions.enabled true"
        , patch = Some "append-section"
        }
      , S.Step::{
        , strategy = "symlink"
        , lifecycle = Some "checkout"
        , src = "agents/skills/{{mp.skill.name}}"
        , dest = ".claude/skills/{{mp.skill.name}}"
        }
      , S.Step::{
        , strategy = "symlink"
        , lifecycle = Some "checkout"
        , src = "agents/skills/{{mp.skill.name}}"
        , dest = ".codex/skills/{{mp.skill.name}}"
        }
      , S.Step::{
        , strategy = "symlink"
        , lifecycle = Some "checkout"
        , src = "agents/skills/{{mp.skill.name}}"
        , dest = ".agents/skills/{{mp.skill.name}}"
        }
      ]
    , dependencies =
      [ S.Dependency::{ module = "agent-gitignore" }
      , S.Dependency::{
        , module = "exec-plan"
        , vars = [ { name = "skill.name", value = "exec-plan" } ]
        }

      ]
    , migrations =
      [ S.Migration::{
        , from = "0.1.0"
        , to = "0.2.0"
        , ops =
          [ S.MigrationOp.MoveFile
              { src = "claude/skills/master-plan/SKILL.md"
              , dest = "agents/skills/master-plan/SKILL.md"
              }
          , S.MigrationOp.MoveFile
              { src = "claude/skills/master-plan/MASTERPLAN.md"
              , dest = "agents/skills/master-plan/MASTERPLAN.md"
              }
          , S.MigrationOp.RunCommand
              { run =
                  "rm -rf .claude/skills/master-plan claude/skills/master-plan"
              , workDir = None Text
              }
          , S.MigrationOp.RunCommand
              { run = "mkdir -p .claude/skills .agents/skills"
              , workDir = None Text
              }
          , S.MigrationOp.RunCommand
              { run =
                  "ln -sfn ../../agents/skills/master-plan .claude/skills/master-plan"
              , workDir = None Text
              }
          , S.MigrationOp.RunCommand
              { run =
                  "ln -sfn ../../agents/skills/master-plan .agents/skills/master-plan"
              , workDir = None Text
              }
          ]
        }
      ]
    }
