<div align="center">

# 🎓 Final-Term-Group-Project

**Air University · AICT Lab Final Term Project (Fall 2026)**  
*Q1: Library Management System (MS Access) · Q2: Department of Creative Technology Website (HTML, CSS, JS)*

[![Live Demo](https://img.shields.io/badge/Live%20Website-GitHub%20Pages-7c2d41?style=for-the-badge&logo=github)](https://huzaifasajjad588.github.io/Final-Term-Group-Project/)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](index.html)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](style.css)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](script.js)

[View Live Website ↗](https://huzaifasajjad588.github.io/Final-Term-Group-Project/)

</div>

---

## 👥 Group Members

| Role | Name | Roll Number | GitHub |
| :--- | :--- | :--- | :--- |
| **Team Lead** | **Huzaifa Sajjad** | `2601624` | [@HuzaifaSajjad588](https://github.com/HuzaifaSajjad588) |
| **Team Member** | **Bisma Usman** | `2601629` | — |
| **Team Member** | **Ali Ahmad** | `2601600` | — |
| **Team Member** | **Asiya** | `2601592` | — |

---

## 🗄️ Question 1 — Library Management System (MS Access)

Located in [`Q1-Library-Management-System/LibraryManagementSystem.accdb`](Q1-Library-Management-System/LibraryManagementSystem.accdb):

- **5 Related Tables (PK & FK with Referential Integrity):**
  1. `Categories` (`CategoryID`, `CategoryName`, `ShelfLocation`, `Description`)
  2. `Books` (`BookID`, `Title`, `Author`, `ISBN`, `CategoryID` FK, `PublishYear`, `TotalCopies`, `AvailableCopies`)
  3. `Members` (`MemberID`, `FullName`, `RollNumber`, `Email`, `Phone`, `MembershipType`, `JoinDate`)
  4. `BookIssues` (`IssueID`, `BookID` FK, `MemberID` FK, `IssueDate`, `DueDate`, `Status`)
  5. `BookReturns` (`ReturnID`, `IssueID` FK, `ReturnDate`, `ConditionOnReturn`, `FineAmount`)
- **5 Data-Entry Forms** (`frmCategories`, `frmBooks`, `frmMembers`, `frmBookIssues`, `frmBookReturns`) with 5+ sample records per table.
- **5 Queries** (`qryBooksWithCategories`, `qryCurrentlyIssuedBooks`, `qryMemberBorrowingHistory`, `qryOverdueAndFines`, `qryCategoryBookCount`).
- **3 Formatted Reports** (`rptBooksInventory`, `rptIssuedBooks`, `rptMemberBorrowingSummary`).

---

## 🌐 Question 2 — Creative Technology Department Website

Live at **[https://huzaifasajjad588.github.io/Final-Term-Group-Project/](https://huzaifasajjad588.github.io/Final-Term-Group-Project/)**:

- **Interactive Particle Sculpture** — HTML5 `<canvas>` hero artwork morphing between `CT`, `</>`, `AI`, and `play`.
- **Academic Programs** — **BS Software Engineering**, **BS Artificial Intelligence**, and **BS Gaming & Multimedia** with hover-reveal curriculum & career paths.
- **Faculty Profiles** — Dean, Head of Department (HoD), Favourite Faculty Member, and Class Advisor with interactive `<dialog>` profile popups.
- **Student Auth & 5-Field Inquiry Form** — `SHA-256` password hashing (`Web Crypto API`), `localStorage` persistence, Pakistani mobile validation (`03XXXXXXXXX` / `+923XXXXXXXXX`), and **My Inquiries** tracking (`CT-2026-XXX`).
- **Responsive Design** — Media queries for desktop, tablet, and mobile screens, plus `prefers-reduced-motion` accessibility.

---

## 📁 Repository Structure

```text
Final-Term-Group-Project/
├── index.html                           # Q2: Main webpage (Home, Programs, Faculty, Inquiry, My Inquiries)
├── style.css                            # Q2: Core styles, responsive media queries & motion effects
├── enhancements.css                     # Q2: Additional component & panel styles
├── script.js                            # Q2: Auth, form validation, canvas & interactive effects
├── images/                              # Q2: Program, faculty & department graphics + favicon.svg
├── Q1-Library-Management-System/
│   └── LibraryManagementSystem.accdb    # Q1: Complete MS Access Database
├── Screenshots/                         # Q1 (Q1_01–Q1_05) & Q2 (01–07) verification screenshots
├── Report/
│   └── Final_Term_Project_Report.docx   # MS Word Project Report (Front page, Q1 & Q2 + screenshots)
└── README.md                            # Project documentation
```
