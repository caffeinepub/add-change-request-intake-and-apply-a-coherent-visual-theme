# Specification

## Summary
**Goal:** Apply a single coherent visual theme across the frontend and add an in-app “Change Requests” intake feature with on-canister persistence.

**Planned changes:**
- Define and apply one consistent UI theme (colors, typography, spacing, component styling) across all existing and new frontend pages.
- Add a Change Requests UI to submit a request (title, details/description, optional page/area reference) with loading and error states in English.
- Add a Change Requests list view showing submitted requests (most recent first) with title, created date/time, and status (at minimum: Submitted).
- Implement backend storage and retrieval for change requests in the single Motoko main actor.

**User-visible outcome:** The site owner can submit website change requests from within the app and view a history of submitted requests in a consistently themed interface.
