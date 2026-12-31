{ repoName = "agent-seihou"
, repoDescription = Some "Seihou modules for Claude skills and agent recipes"
, modules =
  [ { name = "claude-gitignore"
    , version = Some "0.2.0"
    , path = "modules/claude-gitignore"
    , description = Some "Ensure .claude/ and CLAUDE.local.md are in .gitignore"
    , tags = [ "claude", "gitignore", "infrastructure" ]
    }
  , { name = "agent-gitignore"
    , version = Some "0.2.0"
    , path = "modules/agent-gitignore"
    , description = Some "Ensure .claude/, .codex/, .agents/, and CLAUDE.local.md are in .gitignore"
    , tags = [ "claude", "agents", "gitignore", "infrastructure" ]
    }
  , { name = "claude-skill-link"
    , version = Some "0.2.0"
    , path = "modules/claude-skill-link"
    , description = Some "Declare a manifest-owned checkout link from claude/skills/ into .claude/skills/"
    , tags = [ "claude", "skill", "infrastructure" ]
    }
  , { name = "link-skill"
    , version = Some "0.4.0"
    , path = "modules/link-skill"
    , description = Some "Declare manifest-owned checkout links from agents/skills/ into .claude/skills/, .codex/skills/ and .agents/skills/"
    , tags = [ "claude", "agents", "skill", "infrastructure" ]
    }
  , { name = "update-docs"
    , version = Some "0.1.0"
    , path = "modules/update-docs"
    , description = Some "Claude skill to update project documentation after code changes"
    , tags = [ "claude", "skill", "docs" ]
    }
  , { name = "exec-plan"
    , version = Some "0.18.0"
    , path = "modules/exec-plan"
    , description = Some "Claude skill for creating and managing execution plans (ExecPlans)"
    , tags = [ "claude", "skill", "planning" ]
    }
  , { name = "master-plan"
    , version = Some "0.18.0"
    , path = "modules/master-plan"
    , description = Some "Claude skill for creating and managing master plans (MasterPlans) — coordination documents that decompose large initiatives into multiple ExecPlans"
    , tags = [ "claude", "skill", "planning" ]
    }
  , { name = "technical-docs"
    , version = Some "0.1.0"
    , path = "modules/technical-docs"
    , description = Some "Agent skills for writing tutorials, how-to guides, reference, explanations, and code walkthroughs"
    , tags = [ "claude", "agents", "skill", "docs" ]
    }
  , { name = "design-skills"
    , version = Some "0.1.0"
    , path = "modules/design-skills"
    , description = Some "Agent skills for interface design on React Aria Components: an entry skill with shared protocol files, craft rules, and accessibility rules"
    , tags = [ "claude", "agents", "skill", "design" ]
    }
  , { name = "design-motion"
    , version = Some "0.1.0"
    , path = "modules/design-motion"
    , description = Some "Agent skill for interface motion on React Aria Components: decides whether a change should animate, and builds or reviews the motion with CSS, state attributes and motion tokens"
    , tags = [ "claude", "agents", "skill", "design" ]
    }
  , { name = "design-review"
    , version = Some "0.1.0"
    , path = "modules/design-review"
    , description = Some "Agent skills that review interface work with evidence and stress-test components and routes"
    , tags = [ "claude", "agents", "skill", "design" ]
    }
  , { name = "design-direction"
    , version = Some "0.1.0"
    , path = "modules/design-direction"
    , description = Some "Agent skills that establish design direction: product and design context files, surface briefs, and variant exploration"
    , tags = [ "claude", "agents", "skill", "design" ]
    }
  , { name = "design-system-skills"
    , version = Some "0.1.1"
    , path = "modules/design-system-skills"
    , description = Some "Agent skill for changing and consuming a design system: tokens, components, releases and consumer sync"
    , tags = [ "claude", "agents", "skill", "design" ]
    }
  ]
, recipes =
  [ { name = "haskell-cli-app-with-agents"
    , version = Some "0.1.0"
    , path = "recipes/haskell-cli-app-with-agents"
    , description = Some "Extend the Haskell CLI repository recipe with agent ignore rules"
    , tags = [ "haskell", "agents", "recipe" ]
    }
  ]
, blueprints =
  [ { name = "hackage-release"
    , version = Some "0.2.0"
    , path = "blueprints/hackage-release"
    , description = Some "Agent-driven blueprint that generates a project-specific 'release' skill for publishing Haskell packages to Hackage (PVP versioning, changelog updates, dependency-ordered publishing, GitHub release, Mori release record), tailored to the repo's actual package layout and linked into both .claude/skills and .agents/skills"
    , tags = [ "haskell", "hackage", "release", "skill", "claude", "agents", "mori" ]
    }
  , { name = "docs-sync"
    , version = Some "0.1.0"
    , path = "blueprints/docs-sync"
    , description = Some "Discover a project's local and sibling documentation/agent-context surfaces, then audit and repair stale surfaces against authoritative code using a baseline-SHA ledger"
    , tags = [ "documentation", "docs", "cli", "agents", "skills", "drift", "audit" ]
    }
  , { name = "migrate-keiro-stack"
    , version = Some "0.2.0"
    , path = "blueprints/migrate-keiro-stack"
    , description = Some "Agent-driven workflow that migrates a Haskell/PostgreSQL project to a coherent pg-migrate, PGMQ, Kiroku, Keiro, Kioku, and Shibuya cohort, adopts the shared haskell-nix package set when the target already uses Nix, and selects a guarded disposable reset or a backup-and-restored-clone persistent cutover from database evidence"
    , tags = [ "haskell", "postgresql", "pg-migrate", "keiro", "kiroku", "kioku", "shibuya", "pgmq", "nix" ]
    }
  , { name = "adopt-seihou-catalog"
    , version = Some "0.1.0"
    , path = "blueprints/adopt-seihou-catalog"
    , description = Some "Adopt or refresh Mori's typed Seihou catalog, regenerate OKF documentation, and verify feature links in the local registry"
    , tags = [ "seihou", "mori", "okf", "registry", "migration" ]
    }
  ]
, prompts =
  [ { name = "fix-prelude-import-conflicts"
    , version = Some "0.1.0"
    , path = "prompts/fix-prelude-import-conflicts"
    , description = Some "Reusable agent-session prompt that fixes custom-prelude import-conflict violations in a Haskell repo — hide clashing names from the prelude import (never the other import) and never qualify operators. Tunable per project via first-class guidance blocks (prelude module, build tool/command, free-form guidance)."
    , tags = [ "haskell", "refactoring", "prelude", "imports" ]
    }
  ]
}
