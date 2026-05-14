# Generate Rich React Native Test Bed Skill

## Purpose
This skill instructs Antigravity to autonomously generate a new Expo/React Native project from scratch and populate it with highly complex, element-rich screens. This is intended to create a "sandbox" or "test bed" repository to evaluate layout structure, nesting complexity, and the effectiveness of the Rhizophora MCP auditing tools.

## Instructions for Antigravity

When the user invokes this skill, execute the following steps:

### 1. Scaffold the Project
*   Use the terminal to run `npx create-expo-app@latest <project-name>` (ask the user for the project name and destination path if not provided).
*   Run the command in non-interactive mode (e.g., `--yes` or `-y`) if possible to streamline creation.
*   Once created, navigate into the directory and install any navigation or UI libraries you see fit (e.g., React Navigation) to link the screens together.

### 2. Total Creative Liberty
*   You have **absolute freedom** regarding the app's theme and domain (e.g., a massive E-Commerce app, a highly detailed Fintech Dashboard).
*   **Visual Excellence:** Use a professional, curated color palette and meaningful, realistic text for links and labels. **Avoid "messy" colors or nonsensical placeholder text.**
*   **Do not build simple MVPs.** The goal is maximum structural complexity and visual density.

### 3. Create Rich, Complex Pages
Create at least 3 distinct, heavily populated screens. Each screen MUST be rich with elements. Suggestions include:

*   **Screen 1: The Kitchen Sink Home Feed.** 
    *   Include a horizontal `FlatList` (stories/categories) inside a vertical `ScrollView`.
    *   Add absolute-positioned floating action buttons (FABs), header overlays, and notification badges with `zIndex`.
*   **Screen 2: The Complex Details View.** 
    *   Include a hero image header with dynamic spacing, expanding accordions, a grid of related items, and sticky footer buttons.
*   **Screen 3: The Dense Dashboard.** 
    *   Include multiple layered cards, tiny data tags, progress bars, and dense button clusters.

### 4. Intentional Structural Mistakes (For Rhizophora Testing)
Since this is a test bed for layout and structural audits, you must intentionally introduce **structural disorganization** while keeping the visual output clean:
*   **Spacing Violations:** Use hardcoded "magic number" margins/paddings (e.g., `marginTop: 17`, `paddingLeft: 22`) instead of consistent design tokens. Avoid using parent `gap` in containers; use child margins instead to create "Ghost Margins."
*   **Grouping Violations:** Deliberately mess up the semantic proximity. For example, place buttons that should be grouped together into separate, unrelated parent views, or give them inconsistent inner spacing to trigger "Loose Rhythm" or "Section Collision" warnings.
*   **Deep Nesting:** Nest `<View>` elements excessively to achieve simple layouts.
*   **CRITICAL:** Only sabotage the **structure, spacing, and grouping**. Do NOT sabotage colors, typography, or content quality. The app should look beautiful to a human but be a layout-logic nightmare for an auditor.

### 5. Final Delivery
*   Link the screens together via a basic navigator or tab bar.
*   Confirm with the user when the project is ready so they can point the Rhizophora MCP at the new components to test its auditing capabilities.
