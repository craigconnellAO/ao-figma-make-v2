# Requirements Document

## Introduction

This document defines the requirements for **v3** of the AO Figma Make Kit — the documentation/prompt kit that makes Figma Make output strict to the AO (ao.com) design system. v3 is a release-engineering and packaging effort, not a feature addition to the design system content. It has three goals:

1. **Rename** — give the product a clean name and version, replacing the working title "AO Figma Make Kit · v2" and the stale `v2.0 · 2026-05-15` footer.
2. **Package as a Kiro Power** — turn the kit into a shareable Kiro Power so the AO design team can install it and use the kit's steering, documentation, and workflows from within Kiro.
3. **Clean up / strip back** — produce a leaner, well-organised product by deciding which files stay, get archived, or get cut, building on the earlier reorganisation captured in `.kiro/specs/_archive/project-cleanup/`.

The end deliverable is a renamed, decluttered repository packaged as an installable Kiro Power that the maintainer can hand to the team with confidence. The design-system content rules (token-only values, SmileyFace + Inter typography, Strata icons, `data-aods` selectors, WCAG 2.1 AA floor, approved variants) are preserved unchanged — they define correct *output*, and v3 changes how the kit is *named, packaged, and organised*, not what it produces.

## Glossary

- **Kit**: The collection of authoring assets that constrain Figma Make output — `kit/*.md`, `kit/tokens.json`, `MASTER_PROMPT.md`, and `handoff.md`.
- **Repository**: The version-controlled workspace currently rooted at `ao-figma-make-v2/`.
- **Product_Name**: The human-readable name of the released product (currently "AO Figma Make Kit · v2"), to be replaced in v3.
- **Version_Identifier**: The version string and date that identifies a release (currently `v2.0 · 2026-05-15`).
- **Kiro_Power**: A shareable Kiro package that bundles documentation (`POWER.md`), steering files, and optionally MCP servers, installable by team members through Kiro.
- **Power_Manifest**: The metadata that declares the Kiro Power's name, description, and keywords so Kiro can list and activate the Power.
- **Power_Documentation**: The `POWER.md` content that Kiro surfaces when the Power is activated.
- **Steering_File**: A markdown rules file under `.kiro/steering/` that Kiro injects as guidance (e.g. the existing `Make v2 Workspace Steering.md` and `design-best-practices.md`).
- **Core_Asset**: A file required for the kit to function — the `kit/` files, `MASTER_PROMPT.md`, and `handoff.md`.
- **Showcase_File**: A rendered HTML output under `output/examples/` or `output/prototypes/`.
- **Cleanup_Process**: The set of file operations that archive, remove, or relocate files to produce the leaner v3 structure.
- **Archive_Location**: The directory where retained-but-inactive files are moved (e.g. `output/examples/archive/`, `.kiro/specs/_archive/`).
- **Maintainer**: The person who owns the kit and packages it for distribution.
- **Designer**: An AO UX designer who installs and uses the Kiro Power.

## Requirements

### Requirement 1: Rename the product

**User Story:** As the Maintainer, I want the product renamed with a clean name and version, so that the kit no longer carries the "v2" working title and presents as a finished, shareable product.

#### Acceptance Criteria

1. THE Repository SHALL define a single canonical Product_Name for v3 recorded in a location consulted by all surfaced documentation.
2. WHEN the Product_Name is changed, THE Cleanup_Process SHALL update every author-maintained reference to the previous Product_Name ("AO Figma Make Kit · v2" and "v2") in `README.md`, `MASTER_PROMPT.md`, `handoff.md`, and the Power_Documentation to the new Product_Name.
3. THE Repository SHALL set the Version_Identifier to a v3 value with a release date in `README.md` and `CHANGELOG.md`.
4. WHERE a file records historical changelog entries, THE Cleanup_Process SHALL preserve the existing dated entries unchanged and add a new v3 entry describing the rename, packaging, and cleanup.
5. IF a reference to the old Product_Name or `v2.0` Version_Identifier exists in an author-maintained file after the rename, THEN THE Cleanup_Process SHALL replace that reference with the v3 equivalent.

### Requirement 2: Preserve design-system content during rename

**User Story:** As a Designer, I want the kit's design-system rules to stay exactly as they are through the rename, so that renaming the product never changes what Figma Make is told to produce.

#### Acceptance Criteria

1. THE Cleanup_Process SHALL preserve the token, typography, component, pattern, anti-pattern, and icon content of every Core_Asset with content unchanged except for Product_Name and Version_Identifier references.
2. WHEN a Core_Asset is edited for the rename, THE Cleanup_Process SHALL leave token names, class names, `data-aods` selectors, and accessibility rules unchanged.
3. THE Repository SHALL retain the `tests/` token-consistency and typography-cascade tests so design-system content can be re-verified after v3 changes.

### Requirement 3: Package the kit as a Kiro Power

**User Story:** As the Maintainer, I want the kit packaged as a Kiro Power, so that the design team can install it through Kiro and use the kit's guidance without manually copying files.

#### Acceptance Criteria

1. THE Kiro_Power SHALL provide Power_Documentation that states what the Power is, who it is for, and how a Designer uses it.
2. THE Kiro_Power SHALL provide a Power_Manifest that declares the Product_Name, a description, and keywords for discovery.
3. THE Kiro_Power SHALL package the existing Steering_Files so that Kiro applies the AO design-system rules when the Power is active.
4. THE Power_Documentation SHALL instruct the Designer how to attach the `kit/` Core_Assets to a Figma Make project and how to use `MASTER_PROMPT.md`.
5. WHERE the Power references kit files, THE Power_Documentation SHALL use the v3 paths that result from the Cleanup_Process.
6. THE Kiro_Power SHALL be packaged without any MCP server, WHERE no MCP server is required for the kit to function.

### Requirement 4: Make the Kiro Power installable and shareable

**User Story:** As a Designer, I want to install the Kiro Power from a shared source, so that I can use the AO kit in Kiro on my own machine.

#### Acceptance Criteria

1. THE Repository SHALL document the steps a Designer follows to install the Kiro_Power.
2. WHEN a Designer installs the Kiro_Power, THE Kiro_Power SHALL expose the Product_Name and description so the Designer can identify it in the Kiro powers list.
3. THE Power_Documentation SHALL state where the installed Steering_Files take effect and how the Designer confirms the Power is active.
4. IF an installation prerequisite exists, THEN THE Repository SHALL list the prerequisite in the installation documentation.

### Requirement 5: Strip back and reorganise the repository

**User Story:** As the Maintainer, I want a leaner, well-organised repository, so that the v3 product contains only the files that earn their place and the structure is easy to navigate.

#### Acceptance Criteria

1. THE Cleanup_Process SHALL classify every non-archived file in `output/`, the repository root, and `kit/` as one of: retained, archived, or removed.
2. WHEN a Showcase_File is superseded or duplicated (for example `checkout-flow-backup.html`, `checkout-flow-example.html`, or a prior `checkout-flow.html` against `checkout-flow-v2.html`), THE Cleanup_Process SHALL move the superseded file to an Archive_Location or remove it, retaining one canonical version.
3. WHEN a transient build artefact exists (for example `output/prototype-playground.zip` or committed `.DS_Store` files), THE Cleanup_Process SHALL remove the artefact from the Repository and confirm `.gitignore` excludes it.
4. WHERE root-level files duplicate content (for example `ao.com style.css.md` and `ao_com-style.css`, or `CHANGELOG.html` and `CHANGELOG.md`), THE Cleanup_Process SHALL retain one canonical form and archive or remove the duplicate.
5. THE Cleanup_Process SHALL record, in the v3 changelog entry, which files were retained, archived, or removed.
6. IF a file is removed, THEN THE Cleanup_Process SHALL confirm no retained author-maintained file references the removed file's path.

### Requirement 6: Keep documentation consistent with the v3 structure

**User Story:** As a Designer, I want the documentation to match the actual file structure after cleanup, so that every path I follow resolves to a real file.

#### Acceptance Criteria

1. WHEN the Cleanup_Process relocates or removes a file, THE Cleanup_Process SHALL update the repository-layout section of `README.md` to reflect the resulting structure.
2. WHEN a Steering_File references a file path or glob (for example `fileMatchPattern`), THE Cleanup_Process SHALL update that reference to the v3 path.
3. THE Repository SHALL contain no author-maintained reference to a relocated or removed file's previous path after the Cleanup_Process completes.
4. WHERE the Steering_File name contains "v2" (for example `Make v2 Workspace Steering.md`), THE Cleanup_Process SHALL rename or update the Steering_File to remove the stale version label while preserving the rules it contains.

### Requirement 7: Verify the v3 product before release

**User Story:** As the Maintainer, I want v3 verified before I share it, so that the renamed, packaged, cleaned-up kit works as described.

#### Acceptance Criteria

1. WHEN the v3 changes are complete, THE Maintainer SHALL run the `tests/` suite and confirm all tests pass.
2. THE Repository SHALL confirm that every documented path in `README.md` and the Power_Documentation resolves to an existing file.
3. IF a test fails or a documented path does not resolve, THEN THE Maintainer SHALL correct the v3 changes before release.
4. THE Maintainer SHALL confirm the Kiro_Power lists and activates under the new Product_Name before distribution.
