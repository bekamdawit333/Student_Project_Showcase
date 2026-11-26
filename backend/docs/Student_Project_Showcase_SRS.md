# Software Requirements Specification: Student Project Showcase

**A reviewed gallery of student work**

| Field | Value |
| :--- | :--- |
| **Project** | Student Project Showcase |
| **Document** | Software Requirements Specification |
| **Version** | 1.0 |
| **Date** | November 22, 2026 |
| **Development team** | 3 members |
| **Prepared for** | The project development team |

---

## Contents

1. [Introduction](#1-introduction)
2. [Problem Statement and Objectives](#2-problem-statement-and-objectives)
3. [Users and Roles](#3-users-and-roles)
4. [Functional Requirements](#4-functional-requirements)
5. [Business Rules](#5-business-rules)
6. [Data Requirements](#6-data-requirements)
7. [Non-Functional Requirements](#7-non-functional-requirements)
8. [Acceptance Checklist](#8-acceptance-checklist)
9. [Work Areas and Delivery Checklist](#9-work-areas-and-delivery-checklist)
10. [Assumptions](#10-assumptions)

---

## 1. Introduction

### 1.1 Purpose

This document sets out the requirements for the Student Project Showcase, a system where students present their projects to the wider campus after the work has been reviewed by a moderator.

It is written for the three-member team that will build the system. It also serves as the reference against which the finished work is reviewed and tested.

### 1.2 Scope

*The system covers the following areas.*

- Accounts, sign-in and role-based access
- Student projects with tags and links
- Review and publishing of projects by moderators
- Browsing and searching of published projects
- Likes and comments on published projects
- A weekly trending list
- A featured project of the week

*The following are outside the scope of this document.*

- Screens or any visual interface. The system is checked through test requests only.
- Uploading of project files. Projects are described and linked, not stored.
- Email or phone notifications
- Marking or grading of projects

### 1.3 Definitions

| Term | Meaning |
| :--- | :--- |
| **Project** | A piece of student work described by a title, summary, description, tags and links. |
| **Draft** | A project that its author is still preparing. Only the author and moderators can see it. |
| **Pending Review** | A project that the author has submitted and a moderator has not yet decided. |
| **Published** | A project that a moderator has approved. Everyone can see it. |
| **Rejected** | A project that a moderator has turned down, with a reason. |
| **Moderator** | A user who reviews projects, removes comments and chooses the featured project. |
| **Tag** | A short word that describes a project, such as mobile or research. |
| **Trending score** | A number that shows how much recent attention a project has received. |
| **Featured project** | The single project chosen to be highlighted for a given week. |

---

## 2. Problem Statement and Objectives

### 2.1 The problem

Students build projects for courses, clubs and their own interest. Most of that work is seen only by a lecturer or a few friends. Once the course ends, it sits on a personal computer or in a chat history.

This causes the following difficulties.

- Good work is hard to find. Lecturers and junior students have no single place to look for examples.
- Students get little recognition for their work beyond a mark.
- If a shared page were open to everyone with no check, nothing would stop unfinished, copied or inappropriate content from appearing on it.
- There is no simple way to tell which projects are attracting interest at the moment.

### 2.2 Objectives

*The system is intended to meet the following objectives.*

- Give students one public place to present finished work.
- Keep a standard by reviewing every project before it becomes visible.
- Let readers show appreciation through likes and comments.
- Highlight what is attracting attention each week.
- Keep every project under the control of its author.

---

## 3. Users and Roles

| Role | Description | Main permissions |
| :--- | :--- | :--- |
| **Visitor** | A person who has not signed in. | Can browse Published projects, register and sign in. |
| **Student** | Any registered, active student. | Creates and edits their own projects. Submits them for review. Likes and comments on Published projects. |
| **Moderator** | A user trusted to keep the standard of the showcase. | Reviews projects. Unpublishes projects. Removes comments. Chooses the featured project. Manages accounts. |

---

## 4. Functional Requirements

*Priority shows whether a requirement must be delivered (Must) or should be delivered if time allows (Should).*

### 4.1 Accounts and Access

| ID | Requirement | Priority |
| :--- | :--- | :--- |
| **FR-AC-01** | A visitor can register with a full name, email address, password, department and year of study. | Must |
| **FR-AC-02** | The email address must be unique. The password must have at least 8 characters and include a letter and a number. | Must |
| **FR-AC-03** | A registered, active user can sign in with email and password and receives a session that expires after a period of inactivity set by the moderator. | Must |
| **FR-AC-04** | A user can renew an expiring session for up to 7 days without entering the password again. | Should |
| **FR-AC-05** | A user can sign out, after which the ended session can no longer be used. | Must |
| **FR-AC-06** | After 5 consecutive failed sign-in attempts on one account, further attempts on that account are refused for 15 minutes. | Must |
| **FR-AC-07** | A user can change their own password by supplying the current password. | Must |
| **FR-AC-08** | A moderator can grant the Moderator role and can deactivate or reactivate an account. | Must |
| **FR-AC-09** | Every operation checks the role of the person making it and refuses it when the role does not permit it. | Must |

### 4.2 Student Projects

| ID | Requirement | Priority |
| :--- | :--- | :--- |
| **FR-PJ-01** | A student can create a project with a title, short summary, full description, up to 5 tags, optional links to the work and an optional course or club name. A new project starts as a Draft. | Must |
| **FR-PJ-02** | A student can edit a project while it is a Draft or Rejected. | Must |
| **FR-PJ-03** | Editing the title, summary or description of a Published project returns it to Pending Review. Tags and links can be edited without a new review. | Must |
| **FR-PJ-04** | A student can delete their own project. It is hidden from everyone except moderators but is kept in the records. | Must |
| **FR-PJ-05** | A student can see the status of each of their projects and the reason given for any rejection. | Must |
| **FR-PJ-06** | A student can have at most 10 projects in Draft or Pending Review at one time. | Should |

### 4.3 Review and Publishing

| ID | Requirement | Priority |
| :--- | :--- | :--- |
| **FR-RV-01** | A student can submit a Draft or Rejected project for review, which makes it Pending Review. | Must |
| **FR-RV-02** | A student can withdraw a project from Pending Review back to Draft. | Must |
| **FR-RV-03** | A moderator can see the projects waiting in Pending Review, oldest first. | Must |
| **FR-RV-04** | A moderator can approve a project, which makes it Published, or reject it with a reason of at least 10 characters. | Must |
| **FR-RV-05** | A moderator cannot review a project they own. | Must |
| **FR-RV-06** | A moderator can unpublish a Published project with a reason, which makes it Rejected. | Should |
| **FR-RV-07** | Each review decision records the moderator, the date and the reason. | Must |

### 4.4 Browsing and Search

| ID | Requirement | Priority |
| :--- | :--- | :--- |
| **FR-BS-01** | Visitors and signed-in users can browse Published projects only. | Must |
| **FR-BS-02** | Published projects can be filtered by tag, department and year, and searched by title. | Must |
| **FR-BS-03** | Published projects can be sorted by newest, most liked or trending. | Must |
| **FR-BS-04** | A project's page shows its author, summary, description, tags, links, number of likes and comments. | Must |
| **FR-BS-05** | Lists are paged. | Should |
| **FR-BS-06** | Projects that are Draft, Pending Review or Rejected are visible only to their author and to moderators. Deleted projects are visible only to moderators. | Must |

### 4.5 Likes and Comments

| ID | Requirement | Priority |
| :--- | :--- | :--- |
| **FR-LC-01** | A signed-in user can like a Published project. | Must |
| **FR-LC-02** | A user can like a project only once and can remove their like. | Must |
| **FR-LC-03** | A user cannot like their own project. | Must |
| **FR-LC-04** | A signed-in user can comment on a Published project. A comment can have at most 500 characters. | Must |
| **FR-LC-05** | A user can edit or delete their own comment. | Should |
| **FR-LC-06** | A moderator can remove any comment and must record a reason. | Must |
| **FR-LC-07** | Likes and comments are not accepted on a project that is no longer Published. | Must |

### 4.6 Trending and Featured

| ID | Requirement | Priority |
| :--- | :--- | :--- |
| **FR-TF-01** | The system provides a Trending This Week list of the 10 Published projects with the highest trending score, calculated as set out in rule BR-06. | Must |
| **FR-TF-02** | A moderator can choose one Published project as the Featured Project of the Week. | Must |
| **FR-TF-03** | Choosing a new featured project replaces the current one. | Must |
| **FR-TF-04** | A project cannot be featured in two consecutive weeks. | Must |
| **FR-TF-05** | Anyone can view the current featured project and the list of past featured projects. | Should |
| **FR-TF-06** | A featured project that is unpublished or deleted stops being featured at once. | Must |

---

## 5. Business Rules

| ID | Rule |
| :--- | :--- |
| **BR-01** | **Visibility.** Visitors and other students see only Published projects. An author sees their own projects at any status. Moderators see all projects. |
| **BR-02** | **Status flow.** A Draft goes to Pending Review. A Pending Review project becomes Published or Rejected, or returns to Draft if withdrawn. A Rejected project returns to Pending Review after it is submitted again. A Published project returns to Pending Review when its title, summary or description is changed, or becomes Rejected when a moderator unpublishes it. No other changes of status are allowed. |
| **BR-03** | A moderator never reviews, rejects or unpublishes their own project. Another moderator must do so. |
| **BR-04** | Only the author changes the content of a project. Moderators decide its status but never edit its content. |
| **BR-05** | Tags are written in lowercase, are 2 to 20 characters long, and cannot be repeated within a project. A project has at most 5. |
| **BR-06** | **Trending score.** Each like received in the last 7 days is worth 1 point and each comment received in the last 7 days is worth 2 points. Projects are ranked from the highest score to the lowest. Equal scores are ordered by the most recent activity. Projects with a score of zero are not listed. |
| **BR-07** | **Featuring.** A week runs from Monday to Sunday. Only one project is featured at a time. The same project cannot be featured in two consecutive weeks. |
| **BR-08** | A rejection or unpublishing requires a reason of at least 10 characters. |
| **BR-09** | A user cannot like their own project. The author may comment on their own project. |

---

## 6. Data Requirements

*The system keeps the following records.*

| Record | Information held |
| :--- | :--- |
| **User** | Full name, email address, protected password, role, department, year of study, active status, date registered. |
| **Project** | The author, title, summary, description, course or club, links, status, deleted marker, date created and date last changed. |
| **Tag** | The tag name. |
| **Project tag** | The project and the tag. |
| **Review decision** | The project, the moderator, the decision, the reason and the date. |
| **Like** | The project, the user and the date. |
| **Comment** | The project, the author, the text, the date, and for a removed comment the moderator, the reason and the date of removal. |
| **Featured record** | The project, the week, the moderator who chose it and the date it was chosen. |

---

## 7. Non-Functional Requirements

| ID | Requirement |
| :--- | :--- |
| **NFR-01** | Passwords are stored only in protected form and are never shown or returned in any response. |
| **NFR-02** | Role and ownership are checked on every operation before any change is made. A refused operation returns a clear message that reveals no protected information. |
| **NFR-03** | All submitted information is checked for completeness, length and format. Error messages name the field and the problem. |
| **NFR-04** | Changes that belong together are saved together or not at all. |
| **NFR-05** | A list or search over up to 5,000 records returns within 2 seconds under normal use. |
| **NFR-06** | Lists return at most 50 entries at a time and state the total number available. |
| **NFR-07** | Every error is reported in one consistent form with a code, a message and, where relevant, the field concerned. |
| **NFR-08** | Every operation is described with its purpose, the information it needs, its possible results and an example, so that a person outside the team can use the system. |
| **NFR-09** | The team prepares sample records that are enough to demonstrate every workflow in this document. |
| **NFR-10** | Decisions that change the status of a request, claim or project record who made them and when. |

---

## 8. Acceptance Checklist

*Each check is ticked once the behavior described has been demonstrated and has passed.*

### 8.1 Accounts and access

- [ ] A new student can register, and the same email address cannot be registered a second time.
- [ ] A weak password is refused, and five failed sign-in attempts lock the account for 15 minutes.
- [ ] After sign-out, the earlier session no longer works.
- [ ] A student is refused every moderator action.

### 8.2 Projects and publishing

- [ ] A student can create a Draft, and only that student and moderators can see it.
- [ ] A student can submit a Draft, which then appears in the moderator queue as Pending Review.
- [ ] A student can withdraw a Pending Review project back to Draft.
- [ ] A moderator can approve a project, and it then appears to visitors.
- [ ] A rejection without a reason of at least 10 characters is refused.
- [ ] The student can see the rejection reason and can submit the project again.
- [ ] A moderator cannot approve, reject or unpublish their own project.
- [ ] Changing the title of a Published project returns it to Pending Review, and changing a tag does not.
- [ ] A student with 10 projects in Draft or Pending Review cannot create another.
- [ ] A student cannot edit or delete another student's project.

### 8.3 Browsing and search

- [ ] Visitors see Published projects only.
- [ ] Projects can be filtered by tag, department and year, and searched by title.
- [ ] Projects can be sorted by newest, most liked and trending.
- [ ] A deleted project is visible to moderators only.

### 8.4 Likes and comments

- [ ] A signed-in user can like a Published project once and can remove the like.
- [ ] A user cannot like their own project.
- [ ] A comment of more than 500 characters is refused.
- [ ] A moderator can remove any comment, and a reason is required.
- [ ] Likes and comments on an unpublished project are refused.

### 8.5 Trending and featured

- [ ] The trending list counts only likes and comments from the last 7 days.
- [ ] A comment adds 2 points and a like adds 1.
- [ ] Projects with equal scores are ordered by the most recent activity.
- [ ] A moderator can feature one Published project, and choosing another replaces it.
- [ ] The same project cannot be featured in two consecutive weeks.
- [ ] Unpublishing or deleting the featured project removes it from the featured spot at once.
- [ ] The list of past featured projects can be viewed.

---

## 9. Work Areas and Delivery Checklist

*Each member is responsible for the area listed against their name. Items are ticked as they are completed.*

### 9.1 Member 1: Access, Accounts and Browsing

*Covers: FR-AC, FR-BS, rules BR-01 and BR-04*

- [ ] Registration, sign-in, sign-out and session renewal work as specified.
- [ ] Password rules and the 15-minute lock are in place.
- [ ] Role checks and ownership checks are applied to every operation in the system.
- [ ] Browsing, filtering, sorting and search of Published projects are complete.
- [ ] Visibility rules are enforced for every status of a project.
- [ ] All checks in sections 8.1 and 8.3 pass.

### 9.2 Member 2: Projects, Review and Publishing

*Covers: FR-PJ, FR-RV, rules BR-02, BR-03, BR-05 and BR-08*

- [ ] Projects can be created, edited, deleted and listed by their author.
- [ ] The status flow follows rule BR-02 and refuses every other change.
- [ ] The moderator queue, approval, rejection and unpublishing are complete.
- [ ] The rule against reviewing one's own project is enforced.
- [ ] All checks in section 8.2 pass.

### 9.3 Member 3: Likes, Comments, Trending and Records

*Covers: FR-LC, FR-TF, rules BR-06, BR-07 and BR-09*

- [ ] Likes and comments follow every rule, including the ban on liking one's own project.
- [ ] The trending list is calculated exactly as rule BR-06 describes.
- [ ] Featuring follows rule BR-07, including the consecutive-week restriction.
- [ ] Sample records are prepared: at least 15 students, 2 moderators, 20 projects.
- [ ] The description of every operation is written and checked against the finished system.
- [ ] All checks in sections 8.4 and 8.5 pass.

### 9.4 Whole team

- [ ] Every requirement marked Must has been delivered.
- [ ] Every check in section 8 has been ticked.
- [ ] The documentation of all operations is complete and reviewed by someone outside the member who wrote it.
- [ ] The whole system has been demonstrated from a Draft through to a featured project.

---

## 10. Assumptions

- The system serves one campus. There is a single showcase for everyone.
- Students register themselves. The first two moderator accounts are created when the system is set up, so that a moderator's own project can be reviewed by another.
- Moderators are trusted to judge quality. The system does not check projects for copying.
- Links are stored as given. The system does not check that they lead to a working page.
- The time limits and counts in this document are starting values and may be adjusted before delivery.
