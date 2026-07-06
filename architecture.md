# EdTech Platform v1.0 - Architecture & Execution Blueprint

## Core Philosophy
This application is designed as a high-performance, frontend-first EdTech platform. It mimics the core functional parity of industry leaders (Physics Wallah, Unacademy) but differentiates itself through a premium, hyper-smooth, and modern UI/UX. The initial versions bypass heavy backend infrastructure (AWS/S3) by utilizing a locally mocked JSON data structure and `localStorage` for state persistence.

## Tech Stack
* **Framework:** React 18 + Vite (Extremely fast HMR)
* **Styling:** Tailwind CSS v4 (Utility-first, minimal custom CSS)
* **State Management:** Zustand (Lightweight global store) + `localStorage`
* **Media Handling:** `react-player` (For embedding YouTube/Vimeo URLs safely)
* **Animations:** Framer Motion (Phase 2 UI polish)
* **Icons:** Lucide React

---

## 💾 Core Data Structure (Mock DB)
The application will rely on a strict JSON hierarchy representing the syllabus.
`Course -> Modules (Subjects) -> Chapters -> Topics (Lectures/Notes/Quizzes)`

---

## 🏗️ Phase 1: The EdTech Foundation (Industry Parity)
**Goal:** Build the essential features required for a student to navigate and consume educational content without any backend complexity.

* **1. Dynamic Syllabus Sidebar:**
  * Build an expandable/collapsible hierarchical tree navigation (Accordion style).
  * Students can navigate from Subject -> Chapter -> Video Lecture.
* **2. The Learning Canvas (Video & Tabs):**
  * **Video Player:** Integrate `react-player` to handle standard video URLs. Must include custom controls for Playback Speed (1x, 1.5x, 2x) as this is highly used by students.
  * **Content Tabs:** Below the video, implement a tabbed interface switching between:
    * *Lectures (Video)*
    * *Class Notes (Rendered Markdown or static PDF viewer)*
    * *DPP / Quiz (Daily Practice Problems - simple MCQ UI)*
    * *Doubts (Mock comment thread UI)*
* **3. Persistent Progress Engine:**
  * Implement Zustand store synced with `localStorage`.
  * Track video completion percentage. 
  * Display a green checkmark (`✅`) in the Sidebar next to completed topics.
  * Allow "Resume Playback" (remembering the timestamp where the user left off).

---

## ✨ Phase 2: Modernization & Premium UI Polish
**Goal:** Transform the raw functional MVP into a premium, fluid SaaS application. Fix the clunky, rigid UI typical of legacy EdTech apps.

* **1. Fluid Micro-Interactions (Framer Motion):**
  * Add smooth height transitions to the Sidebar Accordions (no harsh snapping).
  * Animate tab switching in the Content area with a sliding underline indicator.
  * Add soft fade-ins for video loading and data fetching states (Skeleton Loaders).
* **2. Distraction-Free Theater Mode:**
  * Add a 'Theater Mode' toggle that smoothly expands the video player to take up 80% of the screen width, gracefully pushing the sidebar out of view or collapsing it.
* **3. Modern Ambient Styling:**
  * Upgrade the standard UI to a modern "SaaS Slate" or "Frosted Glass" aesthetic.
  * Implement custom, slim, and hidden scrollbars (`scrollbar-hide` or sleek rounded scrollbars) for the syllabus and notes sections.
  * Add refined hover states (soft glowing borders or background shifts) on clickable syllabus items.
* **4. Global Search Interface:**
  * Build a `Cmd+K` (or `Ctrl+K`) global search modal. 
  * Allow users to type a topic name and instantly filter the syllabus tree to find the specific lecture.