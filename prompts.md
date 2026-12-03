# Digital Panchayat Library — Development Prompts

A structured prompt guide for building the **Digital Panchayat Library** web application (based on the VTU Community Project *"Creation of Panchayat Library"*).

## Table of Contents

- [Prompt 1 – Create the UI and application structure](#prompt-1--create-the-ui-and-application-structure)
- [Prompt 2 – Build the book catalogue and add-book functionality](#prompt-2--build-the-book-catalogue-and-add-book-functionality)
- [Prompt 3 – Add LocalStorage and book management](#prompt-3--add-localstorage-and-book-management)
- [Prompt 4 – Implement borrowing, returning and search](#prompt-4--implement-borrowing-returning-and-search)
- [Prompt 5 – Final design, testing and documentation](#prompt-5--final-design-testing-and-documentation)
- [Prompt 6 – Build the Flask backend and SQLite database](#prompt-6--build-the-flask-backend-and-sqlite-database)
- [Prompt 7 – Connect the existing frontend to Flask APIs](#prompt-7--connect-the-existing-frontend-to-flask-apis)

---

## Prompt 1 – Create the UI and application structure

I want to build a web application called **"Digital Panchayat Library"**.

This application is based on the VTU Community Project titled **"Creation of Panchayat Library"**.

The objective is to help a Panchayat library maintain a digital catalogue of its books, monitor book availability and track library usage.

### Technology Restrictions
- Use only HTML, CSS and vanilla JavaScript.
- Do not use React, Angular, Vue or any other framework.
- Do not use Node.js or backend technologies.
- Do not use databases or external APIs.
- Create exactly three files: `index.html`, `style.css` and `script.js`.
- The application must run directly in a web browser.

### Design Requirements

Create a professional and modern library management dashboard.

#### 1. Sidebar
- Digital Panchayat Library logo and name.
- Dashboard.
- Book Catalogue.
- Add New Book.
- Borrowing Records.
- Library Statistics.

#### 2. Top Navigation
- Current page title.
- Welcome message.
- Simple profile/avatar placeholder.

#### 3. Dashboard
Create four statistics cards:
- Total Books.
- Available Books.
- Borrowed Books.
- Borrowing Requests.

#### 4. Recently Added Books
Display a section containing sample book cards with:
- Book cover placeholder.
- Book title.
- Author.
- Category.
- Availability status.

#### 5. Quick Actions
- Add a Book.
- View Catalogue.
- View Borrowing Records.

#### 6. Visual Design
- Professional library-themed interface.
- Light background.
- Dark blue and green accent colors.
- Clean typography.
- Rounded cards.
- Subtle shadows.
- Consistent spacing.
- Responsive sidebar and content layout.

Use sample static book data for now.

> **IMPORTANT:** Do not implement the actual book management functionality yet. Focus on creating a complete and attractive UI. Ensure all three files are properly connected and the application works in a browser.

---

## Prompt 2 – Build the book catalogue and add-book functionality

Continue working on the existing Digital Panchayat Library application.

Do not redesign the existing dashboard or remove any existing sections.

Now implement the Book Catalogue and Add New Book functionality.

### 1. Add Book Form
Create a form containing:
- Book Title.
- Author Name.
- ISBN (optional).
- Category.
- Publisher (optional).
- Publication Year (optional).
- Number of Copies.
- Short Description.

**Category dropdown options:**
- Science.
- Technology.
- Mathematics.
- History.
- Literature.
- Agriculture.
- General Knowledge.
- Children's Books.
- Other.

### 2. Form Functionality
- Validate required fields.
- Show appropriate validation messages.
- Create a JavaScript object for every new book.
- Automatically generate a unique book ID.
- Set the initial available copies equal to total copies.
- Display a success notification after submission.
- Clear the form after successful submission.

### 3. Book Catalogue
Display all books as attractive cards or rows.

Each book should display:
- Title.
- Author.
- Category.
- Publisher.
- Total copies.
- Available copies.
- Availability status.

### 4. Navigation
Make the sidebar navigation functional.

When users click:
- **Dashboard:** show dashboard.
- **Book Catalogue:** show all books.
- **Add New Book:** show the book form.

Use JavaScript to switch between application sections without reloading the page.

### 5. Sample Data
Include at least 8 sample books from different categories so the catalogue looks populated.

- Keep the implementation beginner-friendly.
- Use only HTML, CSS and vanilla JavaScript.
- Do not introduce any backend, database, framework or external API.
- Ensure all existing dashboard elements remain functional.

---

## Prompt 3 – Add LocalStorage and book management

Continue developing the existing Digital Panchayat Library application.

Now implement persistent book management using JavaScript LocalStorage.

### 1. LocalStorage
- Save all book records in browser LocalStorage.
- Load saved books when the application starts.
- If this is the first visit and no saved catalogue exists, load the 8 sample books.
- If the user deletes all books, do not automatically restore the sample books.
- Save every new book immediately.
- Ensure book records remain available after refreshing the browser.

**Use:**
- `localStorage.setItem()`
- `localStorage.getItem()`
- `JSON.stringify()`
- `JSON.parse()`

### 2. Edit Book
Add an **Edit** button to every book record.

When clicked:
- Open the existing Add Book form in edit mode.
- Prepopulate the form with the selected book's information.
- Allow users to modify the details.
- Save the updated information.
- Update LocalStorage.

### 3. Delete Book
Add a **Delete** button to every book record.

When clicked:
- Ask the user for confirmation.
- Delete the selected book.
- Update LocalStorage.
- Refresh the catalogue and dashboard statistics.

> Do not allow a book with active borrowing records to be deleted.

### 4. Book Availability
Display the availability of each book based on its available copies.
- If available copies are greater than zero, show **Available**.
- If available copies are zero, show **Currently Unavailable**.

### 5. Dashboard
Update these statistics dynamically:
- **Total Books:** Sum of all copies across all book records.
- **Available Books:** Sum of available copies.
- **Borrowed Books:** Total copies currently borrowed.
- **Borrowing Requests:** Number of pending borrowing requests.

All dashboard values must update whenever book records change.

- Use reusable JavaScript functions and avoid unnecessary code duplication.
- Keep all existing functionality intact.
- Do not use any backend, database, framework or external API.

---

## Prompt 4 – Implement borrowing, returning and search

Continue developing the existing Digital Panchayat Library application.

Now implement borrowing management, book returns, search and filters.

Do not redesign the application or remove existing functionality.

### 1. Borrowing Requests
Allow users to request a book from the catalogue.

When the user clicks **"Request Book"**, open a form containing:
- Borrower's Name.
- Contact Number (optional).
- Selected Book.
- Request Date.

When submitted:
- Generate a unique request ID.
- Create a borrowing request with status `"Pending"`.
- Save it in LocalStorage.
- Show a success notification.

> Do not allow requests for books with zero available copies.

### 2. Borrowing Records
Create a Borrowing Records section.

Display:
- Request ID.
- Borrower's Name.
- Book Title.
- Request Date.
- Status.

Provide two actions:
- **Approve Request.**
- **Reject Request.**

When a request is **approved**:
- Change its status to `"Borrowed"`.
- Reduce the available copies of the selected book by one.
- Update the dashboard.

When **rejected**:
- Change the status to `"Rejected"`.
- Do not change book availability.

### 3. Return Books
For approved borrowing records:
- Display a **Return Book** button.
- When clicked, change the borrowing status to `"Returned"`.
- Increase the available copies of that book by one.
- Update the dashboard and catalogue immediately.

> Prevent the same borrowing record from being returned multiple times.

### 4. Search
Add a search box to the Book Catalogue.

Allow users to search by:
- Book title.
- Author name.
- ISBN.

Update results as the user types.

### 5. Category Filter
Allow users to filter books by category.

Add a **clear filters** option.

### 6. Library Statistics
Create a simple statistics section showing:
- Total book copies.
- Available copies.
- Currently borrowed copies.
- Total borrowing requests.
- Most popular book category based on borrowing records.

Use simple calculations from the existing JavaScript arrays.

### 7. Data Consistency
Every change must be saved in LocalStorage.

Ensure that:
- Borrowing a book updates its availability.
- Returning a book restores its availability.
- Rejecting a request does not affect availability.
- Dashboard statistics update automatically.
- Search and filters work together.

- Use vanilla JavaScript and reusable functions.
- Do not introduce authentication, user accounts, backend services, databases or external APIs.

---

## Prompt 5 – Final design, testing and documentation

Perform the final improvement and testing of the existing Digital Panchayat Library application.

Do not change the core functionality or introduce new complex features.

### 1. Design Polish
- Improve typography, spacing and alignment.
- Improve dashboard cards and book catalogue.
- Use consistent colors and buttons.
- Make status badges visually distinct.
- Add appropriate hover effects.
- Ensure all pages have a consistent design.

### 2. Responsive Design
- Make the application work on desktop, tablet and mobile.
- Make the sidebar responsive.
- Ensure book cards and forms fit mobile screens.
- Prevent horizontal scrolling.

### 3. User Experience
- Add success and error notifications.
- Add confirmation before deleting books.
- Add meaningful empty states.
- Ensure all buttons have clear labels.
- Make forms easy to use.

### 4. Functional Testing
Test the following:
- Dashboard loads correctly.
- Sample books appear on the first visit.
- New books can be added.
- Existing books can be edited.
- Books can be deleted when no active borrowing records exist.
- Catalogue search works.
- Category filters work.
- Borrowing requests can be submitted.
- Requests can be approved or rejected.
- Approved books can be returned.
- Book availability updates correctly.
- Dashboard statistics update correctly.
- Data remains after refreshing the browser.

Fix any broken functionality and JavaScript console errors.

### 5. Code Quality
- Remove unnecessary duplicate code.
- Add comments to important JavaScript functions.
- Ensure the three files are properly connected.
- Ensure there are no non-functional buttons.

### 6. Create `README.md`
Include:
- Project title: Creation of Panchayat Library.
- Application name: Digital Panchayat Library.
- Project description.
- Problem statement.
- Objectives.
- Features.
- Technologies used.
- How to run the application.
- How LocalStorage is used.
- Limitations of the application.
- Expected community benefits.

Clearly state that this is a frontend-only academic prototype. Data is stored in the individual browser and is not shared across different users or devices.

Do not add authentication, cloud storage, backend services, databases or external APIs.

Preserve all existing functionality.

---

## Prompt 6 – Build the Flask backend and SQLite database

I have already developed a complete frontend web application using HTML, CSS and vanilla JavaScript.

I now want to convert this existing frontend-only application into a full-stack application.

Build a backend using **Python**, **Flask** and **SQLite**.

> **IMPORTANT:** This is a generic instruction. Do not assume that my application is a library, student portal, inventory system or any other specific type of application.

First, inspect my entire existing project.

### Step 1 – Understand the Existing Application
- Examine all existing HTML, CSS and JavaScript files.
- Identify the main data entities managed by the application.
- Identify all fields associated with each entity.
- Understand how records are currently created, displayed, edited and deleted.
- Identify relationships between different entities, if any.
- Examine how LocalStorage is currently being used.
- Understand the existing application functionality before designing the backend.

> Do not invent unrelated entities or features.

### Step 2 – Create the Backend
Create a `backend/` folder containing:

```text
backend/
    app.py
    database.py
    requirements.txt
    schema.sql
```

You may create additional Python files only when genuinely necessary.

**Use:**
- Python 3
- Flask
- SQLite
- Python's built-in `sqlite3` module
- `Flask-CORS` for frontend-backend communication when required

> Do not use Django, FastAPI, SQLAlchemy or any other backend framework or ORM.

### Step 3 – Database Design
Based on the existing frontend data structures:
- Design appropriate SQLite tables.
- Use meaningful table and column names.
- Assign primary keys.
- Add foreign keys wherever relationships exist.
- Use appropriate data types.
- Define sensible default values.
- Add necessary constraints.
- Avoid unnecessary database tables.

Create the database automatically when the backend starts for the first time.

> Do not create a database that is specific to an example project. The database must represent my actual application's data.

### Step 4 – Create REST API Endpoints
Implement appropriate REST API endpoints for all major data entities identified in my existing application.

Support the following operations wherever applicable:
- **GET:**
  - Retrieve all records.
  - Retrieve a specific record by ID.
- **POST:**
  - Create a new record.
- **PUT:**
  - Update an existing record.
- **DELETE:**
  - Delete a record.

Also provide:
- `GET /api/health` — This endpoint should confirm that the backend is running and the database is accessible.

Use appropriate HTTP methods and status codes. Return responses in JSON format.

### Step 5 – Validation and Error Handling
- Validate incoming request data.
- Check required fields.
- Validate data types and values.
- Handle missing records.
- Handle invalid requests.
- Handle database errors.
- Return meaningful JSON error messages.
- Use parameterized SQL queries to prevent SQL injection.

Ensure that related operations maintain database consistency.

### Step 6 – Project Safety
- Do not delete or overwrite my existing frontend files.
- Do not remove existing application features.
- Do not introduce authentication or user accounts.
- Do not add cloud services or external APIs.
- Do not hardcode example application data into the backend.
- Keep the backend beginner-friendly and readable.

### Step 7 – Documentation
Provide:
- The final backend folder structure.
- A description of each database table.
- A list of API endpoints with HTTP methods.
- Sample JSON request and response formats.
- Installation instructions.
- Commands to start the Flask server.

Update `requirements.txt` with the required Python dependencies.

The backend must be functional and ready to connect to my existing frontend.

Before finishing, test the database initialization and all API endpoints.

---

## Prompt 7 – Connect the existing frontend to Flask APIs

Now connect my existing frontend application to the Flask backend and SQLite database created in the previous step.

> **IMPORTANT:** My application may belong to any domain. Do not assume a particular project type.

Inspect the existing frontend and backend before making changes.

### Step 1 – Understand the Existing Implementation
- Examine all frontend files.
- Examine the Flask API routes.
- Examine the database schema.
- Identify how each frontend feature currently manages its data.
- Map the existing frontend data operations to the corresponding backend API endpoints.

> Do not redesign the application.

### Step 2 – Replace LocalStorage with Backend Communication
The application currently uses JavaScript and LocalStorage to manage its data.

Replace the LocalStorage-based data operations with actual API requests wherever application records are involved.

Use JavaScript's built-in `fetch()` function.

Implement:

1. **Read Data:**
   - Fetch records from the Flask backend.
   - Display the retrieved records in the existing interface.
   - Load data when the application starts.
   - Retrieve updated records whenever necessary.
2. **Create Data:**
   - Send new form submissions to the appropriate `POST` API.
   - Receive the server response.
   - Update the frontend after successful creation.
3. **Update Data:**
   - Send modified records using `PUT` requests.
   - Refresh the relevant frontend components after successful updates.
4. **Delete Data:**
   - Send `DELETE` requests to the backend.
   - Remove deleted records from the interface after successful deletion.
5. **Related Operations:**
   - Connect all existing related operations to their appropriate backend APIs.
   - Ensure that changes in one entity are reflected in related frontend components.

### Step 3 – Frontend User Experience
Preserve the existing design and functionality.

Add:
- Loading indicators while fetching data.
- Success notifications after successful operations.
- Error notifications when API requests fail.
- Appropriate empty states when no records exist.
- Confirmation before destructive operations.

Disable or prevent duplicate submissions while a request is processing.

Do not silently ignore API errors.

### Step 4 – Configuration
- Use a clearly defined `API_BASE_URL` configuration.
- Set it to `http://127.0.0.1:5000` by default.
- Ensure `Flask-CORS` is configured if the frontend and backend run on separate local development ports.
- Do not hardcode API URLs throughout multiple JavaScript functions.

### Step 5 – Data Consistency
- SQLite must become the main source of truth.
- Do not continue using LocalStorage as the primary database.
- Do not save new application records exclusively in LocalStorage.
- Ensure refreshing the browser retrieves the latest records from SQLite through the APIs.
- Do not overwrite existing backend records with frontend sample data.
- If existing LocalStorage records contain useful user-created data, preserve them and explain how to migrate them before removing the old storage logic.

### Step 6 – Test the Complete Application
Test the following:
- Frontend loads correctly.
- Backend connects successfully.
- Database records are retrieved and displayed.
- New records can be created.
- Existing records can be updated.
- Records can be deleted.
- All existing application features continue working.
- Data persists after browser refresh.
- API failures are handled gracefully.
- Related records remain consistent.

### Step 7 – Final Documentation
Update `README.md` with:
- Application architecture.
- Frontend technologies.
- Backend technologies.
- Database information.
- API communication flow.
- Installation instructions.
- How to start the backend.
- How to start the frontend.
- How to test the application.

Do not introduce React, additional frameworks, authentication, cloud services or unrelated features.

The final result must be my original frontend application fully connected to a working Flask backend and SQLite database.
