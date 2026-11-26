# Product Backlog: Student Project Showcase

**Work plan for three members, divided by member**

| Field | Value |
| :--- | :--- |
| **Project** | Student Project Showcase |
| **Document** | Product Backlog |
| **Version** | 1.0 |
| **Date** | November 25, 2026 |
| **Based on** | Software Requirements Specification, version 1.0 |
| **Development team** | 3 members |
| **Duration** | 10 working days in two sprints of 5 days |
| **Prepared for** | The project development team |

---

## Contents

1. [About This Backlog](#1-about-this-backlog)
2. [Sprint Plan](#2-sprint-plan)
3. [Workload Summary](#3-workload-summary)
4. [Backlog by Member](#4-backlog-by-member)
5. [Hand-offs Between Members](#5-hand-offs-between-members)
6. [Shared Items](#6-shared-items)
7. [Milestones](#7-milestones)
8. [Definition of Done](#8-definition-of-done)

---

## 1. About This Backlog

### 1.1 Purpose

This backlog turns the requirements in the Software Requirements Specification, version 1.0, into work items and divides them between the members of the team. Each member has a work area that matches the work areas in section 9 of the specification, so that every requirement has an owner.

Each member can read their own section on its own. The sections after it show how the work fits together: the sprint plan, the hand-offs between members, the shared items, and the checks that tell the team when an item is done.

### 1.2 How to read it

| Column | Meaning |
| :--- | :--- |
| **Tick box** | Ticked when the item meets the definition of done in section 8. |
| **ID** | The item number. M2-05 is the fifth item of Member 2. Shared items are numbered T-01 and up. |
| **Item** | What to build, with a short description. |
| **Covers** | The requirements the item delivers. FR is a functional requirement, BR a business rule and NFR a non-functional requirement. "SRS 8.2" means the acceptance checks in section 8.2 of the specification. |
| **Pri** | Must items have to be delivered. Should items are delivered if time allows and are dropped first. |
| **Pts** | The size of the item. One point is about one and a half hours of focused work. |
| **Day** | The working day, from 1 to 10, by which the item should be finished. |
| **Needs** | Items, from the same member or another, that must be finished first. |

---

## 2. Sprint Plan

| Sprint | Days | Goal |
| :--- | :--- | :--- |
| **Sprint 1** | 1 to 5 | Accounts and sign-in work. Projects can be drafted, edited and submitted, with the status flow in place. Sample records are ready. |
| **Sprint 2** | 6 to 10 | Review and publishing, browsing, likes, comments, trending and the featured project are complete. Checks have passed and the documents are written. |

Until sign-in and the role check are ready on day 3, every member tests their work with a fixed test member agreed at the kickoff. The first demonstration of the work takes place at the end of day 5.

---

## 3. Workload Summary

*Each total includes 6 points of shared items, which every member carries equally.*

| Member | Work area | Items | Must pts | Should pts | Team items | Total pts |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Member 1** | Access, Accounts and Browsing | 15 | 37 | 0 | 6 | 43 |
| **Member 2** | Projects, Review and Publishing | 15 | 34 | 3 | 6 | 43 |
| **Member 3** | Likes, Comments, Trending and Records | 13 | 32 | 4 | 6 | 42 |

Member totals run from 42 to 43 points. If a member falls behind, the Should items are moved or dropped first, and the team decides together who can take over a Must item.

---

## 4. Backlog by Member

### 4.1 Member 1: Access, Accounts and Browsing

*Covers: FR-AC, FR-BS, rules BR-01 and BR-04*

**What you will learn.** Sign-in and sessions, deciding who may see what at each status, and filtering, sorting and paging lists.

#### Sprint 1, days 1 to 5

| Done | ID | Item | Covers | Pri | Pts | Day | Needs |
| :---: | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| [ ] | **M1-01** | **Student and session tables**<br>Design the student and session tables, including the role and the sign-in lock details. | FR-AC-01, 02 | Must | 3 | 1 | None |
| [ ] | **M1-02** | **Registration**<br>Register with name, email, password, department and year. Email unique, password rules checked. | FR-AC-01, 02 | Must | 3 | 2 | M1-01 |
| [ ] | **M1-03** | **Sign-in and sessions**<br>Sign in and receive a session that expires after a period of inactivity. | FR-AC-03 | Must | 3 | 3 | M1-02 |
| [ ] | **M1-04** | **Role check**<br>One check that every operation calls before it acts. Hand it to the team as soon as it works. | FR-AC-09 | Must | 3 | 3 | M1-03 |
| [ ] | **M1-05** | **Sign-out and renewal**<br>Sign-out ends the session. An expiring session can be renewed for up to 7 days. | FR-AC-04, 05 | Must | 2 | 4 | M1-03 |
| [ ] | **M1-06** | **Lock after failed attempts**<br>Refuse sign-in for 15 minutes after 5 failed attempts on one account. | FR-AC-06 | Must | 2 | 4 | M1-03 |
| [ ] | **M1-07** | **Change password**<br>A user changes their own password by giving the current one. | FR-AC-07 | Must | 1 | 4 | M1-03 |
| [ ] | **M1-08** | **Roles and account status**<br>A moderator grants the Moderator role and deactivates or reactivates accounts. | FR-AC-08 | Must | 2 | 5 | M1-04 |
| [ ] | **M1-09** | **Only the author edits**<br>Only the author changes the content of a project. Moderators decide its status but never edit it. | BR-04 | Must | 2 | 5 | M1-04, M2-05 |

#### Sprint 2, days 6 to 10

| Done | ID | Item | Covers | Pri | Pts | Day | Needs |
| :---: | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| [ ] | **M1-10** | **Published projects only**<br>Visitors see only Published projects. Authors see their own at any status, and moderators see all. Deleted projects are visible to moderators only. | FR-BS-01, 06, BR-01 | Must | 4 | 6 | M2-02, M2-03, M2-10 |
| [ ] | **M1-11** | **Filter and search**<br>Filter by tag, department and year, and search by title. | FR-BS-02 | Must | 3 | 7 | M1-10 |
| [ ] | **M1-12** | **Project page**<br>Show the author, summary, description, tags, links, and the numbers of likes and comments. | FR-BS-04 | Must | 2 | 7 | M1-10, M3-03 |
| [ ] | **M1-13** | **Sort and page**<br>Sort by newest, most liked or trending, and page the lists. | FR-BS-03, 05 | Must | 2 | 8 | M1-10, M3-08 |
| [ ] | **M1-14** | **Acceptance checks**<br>Write and run the checks for registration, sign-in and browsing. | SRS 8.1, 8.3 | Must | 3 | 9 | None |
| [ ] | **M1-15** | **Operation descriptions**<br>Describe every operation built: its purpose, what it needs, its possible results and an example. | NFR-08 | Must | 2 | 9 | None |

---

### 4.2 Member 2: Projects, Review and Publishing

*Covers: FR-PJ, FR-RV, rules BR-02, BR-03, BR-05 and BR-08*

**What you will learn.** Controlled status flows, rules about who may act on a record, and keeping a history of decisions.

#### Sprint 1, days 1 to 5

| Done | ID | Item | Covers | Pri | Pts | Day | Needs |
| :---: | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| [ ] | **M2-01** | **Project and review tables**<br>Design the project, tag and review decision tables. | FR-PJ-01, FR-RV-07 | Must | 4 | 1 | None |
| [ ] | **M2-02** | **Create a draft**<br>Create a project as a Draft with title, summary, description, up to 5 tags in the form BR-05 requires, and optional links. | FR-PJ-01, BR-05 | Must | 3 | 2 | M2-01 |
| [ ] | **M2-03** | **Status flow**<br>Build the one check that allows only the changes of status in rule BR-02 and refuses all others. Everyone calls it. | BR-02 | Must | 4 | 3 | M2-02 |
| [ ] | **M2-04** | **Submit and withdraw**<br>Submit a Draft or Rejected project for review, and withdraw a pending one back to Draft. | FR-RV-01, 02 | Must | 2 | 4 | M2-03 |
| [ ] | **M2-05** | **Editing rules**<br>Drafts and Rejected projects can be edited. Changing the title, summary or description of a Published project sends it back to review. Tags and links do not. | FR-PJ-02, 03 | Must | 3 | 4 | M2-03 |
| [ ] | **M2-06** | **Delete own project**<br>A student deletes their own project. It is hidden from everyone except moderators and kept in the records. | FR-PJ-04 | Must | 2 | 5 | M2-02 |
| [ ] | **M2-07** | **Own projects and reasons**<br>A student sees the status of each of their projects and the reason given for a rejection. | FR-PJ-05 | Must | 2 | 5 | M2-02 |
| [ ] | **M2-08** | **Draft limit**<br>A student can have at most 10 projects in Draft or Pending Review. | FR-PJ-06 | Should | 1 | 5 | M2-04 |

#### Sprint 2, days 6 to 10

| Done | ID | Item | Covers | Pri | Pts | Day | Needs |
| :---: | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| [ ] | **M2-09** | **Moderator queue**<br>A moderator sees the projects waiting for review, oldest first. | FR-RV-03 | Must | 2 | 6 | M2-04, M1-04 |
| [ ] | **M2-10** | **Approve or reject**<br>A moderator approves a project or rejects it with a reason of at least 10 characters. | FR-RV-04, BR-08 | Must | 3 | 6 | M2-09 |
| [ ] | **M2-11** | **No reviewing your own work**<br>A moderator cannot approve, reject or unpublish their own project. | FR-RV-05, BR-03 | Must | 2 | 7 | M2-10 |
| [ ] | **M2-12** | **Unpublish**<br>A moderator unpublishes a Published project with a reason, which makes it Rejected. | FR-RV-06, BR-08 | Should | 2 | 7 | M2-10 |
| [ ] | **M2-13** | **Decision history**<br>Record the moderator, the decision, the reason and the date for every review. | FR-RV-07 | Must | 2 | 7 | M2-10 |
| [ ] | **M2-14** | **Acceptance checks**<br>Write and run the checks for projects, review and publishing. | SRS 8.2 | Must | 3 | 9 | None |
| [ ] | **M2-15** | **Operation descriptions**<br>Describe every operation built: its purpose, what it needs, its possible results and an example. | NFR-08 | Must | 2 | 9 | None |

---

### 4.3 Member 3: Likes, Comments, Trending and Records

*Covers: FR-LC, FR-TF, rules BR-06, BR-07 and BR-09*

**What you will learn.** Counting recent activity to rank things, one-for-each-person rules, and choosing a single item for each week.

#### Sprint 1, days 1 to 5

| Done | ID | Item | Covers | Pri | Pts | Day | Needs |
| :---: | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| [ ] | **M3-01** | **Like, comment and featured tables**<br>Design the like, comment and featured project tables. | FR-LC-01, FR-TF-02 | Must | 3 | 1 | None |
| [ ] | **M3-02** | **Sample records**<br>Prepare at least 15 students, 2 moderators and 20 projects that show every status. | NFR-09 | Must | 3 | 3 | M1-02 |
| [ ] | **M3-03** | **Likes**<br>Like a Published project once, remove the like, and never like your own project. | FR-LC-01, 02, 03, BR-09 | Must | 3 | 4 | M3-01, M1-04 |
| [ ] | **M3-04** | **Comments**<br>Comment on a Published project, up to 500 characters. The author may comment on their own project. | FR-LC-04 | Must | 3 | 5 | M3-01, M1-04 |
| [ ] | **M3-05** | **Edit and delete own comment**<br>A user edits or deletes their own comment. | FR-LC-05 | Should | 2 | 5 | M3-04 |

#### Sprint 2, days 6 to 10

| Done | ID | Item | Covers | Pri | Pts | Day | Needs |
| :---: | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| [ ] | **M3-06** | **Moderator removes a comment**<br>A moderator removes any comment and records a reason. | FR-LC-06 | Must | 2 | 6 | M3-04 |
| [ ] | **M3-07** | **No likes on closed projects**<br>Refuse likes and comments on a project that is no longer Published. | FR-LC-07 | Must | 2 | 7 | M3-03, M3-04, M2-10 |
| [ ] | **M3-08** | **Trending this week**<br>Rank the top 10 by points from the last 7 days: 1 for a like, 2 for a comment. Break ties by recent activity and leave out zero scores. | FR-TF-01, BR-06 | Must | 4 | 7 | M3-03, M3-04 |
| [ ] | **M3-09** | **Featured project**<br>A moderator features one Published project. A new choice replaces it, and the same project cannot be featured two weeks in a row. | FR-TF-02, 03, 04, BR-07 | Must | 4 | 8 | M2-10 |
| [ ] | **M3-10** | **Current and past featured**<br>Anyone can see the current featured project and the list of past ones. | FR-TF-05 | Should | 2 | 8 | M3-09 |
| [ ] | **M3-11** | **Stop featuring**<br>A featured project that is unpublished or deleted stops being featured at once. | FR-TF-06 | Must | 2 | 8 | M3-09, M2-12, M2-06 |
| [ ] | **M3-12** | **Acceptance checks**<br>Write and run the checks for likes, comments, trending and the featured project. | SRS 8.4, 8.5 | Must | 4 | 9 | None |
| [ ] | **M3-13** | **Operation descriptions**<br>Describe every operation built: its purpose, what it needs, its possible results and an example. | NFR-08 | Must | 2 | 9 | None |

---

## 5. Hand-offs Between Members

*These are the points where one member waits for another. The member who owns the earlier item tells the others as soon as it is finished.*

| Waiting item | Needs | From | Day |
| :--- | :--- | :--- | :--- |
| M3-02 Sample records | M1-02 Registration | Member 1 | 2 |
| M1-10 Published projects only | M2-02 Create a draft | Member 2 | 2 |
| M3-03 Likes | M1-04 Role check | Member 1 | 3 |
| M3-04 Comments | M1-04 Role check | Member 1 | 3 |
| M1-10 Published projects only | M2-03 Status flow | Member 2 | 3 |
| M2-09 Moderator queue | M1-04 Role check | Member 1 | 3 |
| M1-09 Only the author edits | M2-05 Editing rules | Member 2 | 4 |
| M1-12 Project page | M3-03 Likes | Member 3 | 4 |
| M3-11 Stop featuring | M2-06 Delete own project | Member 2 | 5 |
| M1-10 Published projects only | M2-10 Approve or reject | Member 2 | 6 |
| M3-07 No likes on closed projects | M2-10 Approve or reject | Member 2 | 6 |
| M3-09 Featured project | M2-10 Approve or reject | Member 2 | 6 |
| M1-13 Sort and page | M3-08 Trending this week | Member 3 | 7 |
| M3-11 Stop featuring | M2-12 Unpublish | Member 2 | 7 |

---

## 6. Shared Items

*Every member takes part in these. The points are counted for each member.*

| Done | ID | Item | Covers | Pri | Pts | Day | Needs |
| :---: | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| [ ] | **T-01** | **Kickoff**<br>Read the specification together. Agree on naming, the standard form of an error message, the fixed test member and how to share work. | | Must | 1 | 1 | None |
| [ ] | **T-02** | **Cross-review**<br>Each member reviews the finished work of the next member, and Member 1 reviews the last. Findings are written down and fixed. | | Must | 2 | 9 | None |
| [ ] | **T-03** | **Whole-team run-through**<br>Walk through the whole-team checks in section 9 of the specification from start to finish on the sample records. | | Must | 2 | 9 | None |
| [ ] | **T-04** | **Demo and hand-in**<br>Demonstrate the finished system, hand in the documents and record what the team would change next. | | Must | 1 | 10 | None |

---

## 7. Milestones

- [ ] **Day 1:** Every member has designed their tables, and the team has agreed on names and the error form.
- [ ] **Day 3:** Sign-in works and the role check is available to every member.
- [ ] **Day 5:** Sprint 1 review. Every member shows their core records being created and listed.
- [ ] **Day 8:** Every item marked Must is finished.
- [ ] **Day 9:** All acceptance checks in section 8 of the specification have been run, and the cross-review is finished.
- [ ] **Day 10:** Demonstration and hand-in.

---

## 8. Definition of Done

*An item is ticked only when all of the following are true.*

- [ ] The behavior matches every requirement the item covers.
- [ ] Roles and ownership are checked, and wrong or missing input is refused with a clear message.
- [ ] The acceptance checks in the specification that relate to the item pass.
- [ ] The operation is described: its purpose, what it needs, its possible results and an example.
- [ ] Another member has looked at the work and agrees it is finished.
