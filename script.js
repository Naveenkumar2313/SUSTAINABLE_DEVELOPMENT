const BOOKS_STORAGE_KEY = "digital_panchayat_library_books";
const BORROWING_STORAGE_KEY = "digital_panchayat_library_borrowing_records";
const MODE_STORAGE_KEY = "digital_panchayat_library_mode";

const DEFAULT_SAMPLE_BOOKS = [
  {
    id: "BK-1001",
    title: "Sustainable Rural Agriculture",
    author: "Dr. M. S. Swaminathan",
    isbn: "978-81-7018-501-1",
    category: "Agriculture",
    publisher: "National Book Trust",
    year: 2021,
    totalCopies: 5,
    availableCopies: 4,
    description: "Practical guide to sustainable farming and crop rotation for rural communities.",
    coverClass: "cover-green"
  },
  {
    id: "BK-1002",
    title: "Malgudi Days",
    author: "R. K. Narayan",
    isbn: "978-81-85986-17-3",
    category: "Literature",
    publisher: "Indian Thought Publications",
    year: 2018,
    totalCopies: 4,
    availableCopies: 4,
    description: "Classic collection of short stories set in the fictional town of Malgudi.",
    coverClass: "cover-blue"
  },
  {
    id: "BK-1003",
    title: "Wings of Fire",
    author: "A. P. J. Abdul Kalam",
    isbn: "978-81-7371-146-6",
    category: "Science",
    publisher: "Universities Press",
    year: 2015,
    totalCopies: 6,
    availableCopies: 5,
    description: "Autobiography of Dr. A. P. J. Abdul Kalam, inspiring youth in science and innovation.",
    coverClass: "cover-indigo"
  },
  {
    id: "BK-1004",
    title: "Introduction to Modern Computing",
    author: "V. Rajaraman",
    isbn: "978-81-203-4890-2",
    category: "Technology",
    publisher: "PHI Learning",
    year: 2022,
    totalCopies: 3,
    availableCopies: 3,
    description: "Beginner-friendly introduction to computer fundamentals and digital literacy.",
    coverClass: "cover-teal"
  },
  {
    id: "BK-1005",
    title: "Vedic Mathematics Made Easy",
    author: "Dhaval Bathia",
    isbn: "978-81-7992-407-5",
    category: "Mathematics",
    publisher: "Jaico Publishing House",
    year: 2020,
    totalCopies: 4,
    availableCopies: 4,
    description: "Fast mental calculation techniques for students and competitive exam aspirants.",
    coverClass: "cover-blue"
  },
  {
    id: "BK-1006",
    title: "The Discovery of India",
    author: "Jawaharlal Nehru",
    isbn: "978-01-4303-103-1",
    category: "History",
    publisher: "Penguin India",
    year: 2017,
    totalCopies: 1,
    availableCopies: 0,
    description: "Comprehensive journey through Indian history, culture, and heritage.",
    coverClass: "cover-indigo"
  },
  {
    id: "BK-1007",
    title: "General Knowledge & Rural Awareness",
    author: "Manohar Pandey",
    isbn: "978-93-257-9120-4",
    category: "General Knowledge",
    publisher: "Arihant Publications",
    year: 2025,
    totalCopies: 5,
    availableCopies: 5,
    description: "Current affairs, civics, and general studies reference for village readers.",
    coverClass: "cover-green"
  },
  {
    id: "BK-1008",
    title: "Panchatantra Illustrated Tales",
    author: "Vishnu Sharma",
    isbn: "978-81-7224-882-6",
    category: "Children's Books",
    publisher: "Children's Book Trust",
    year: 2019,
    totalCopies: 6,
    availableCopies: 6,
    description: "Moral stories with illustrations for school children.",
    coverClass: "cover-teal"
  }
];

const DEFAULT_BORROWING_RECORDS = [
  {
    id: "REQ-1001",
    bookId: "BK-1006",
    borrowerName: "Ramesh Gowda",
    contact: "9845011223",
    bookTitle: "The Discovery of India",
    category: "History",
    requestDate: "2026-11-18",
    status: "Borrowed"
  },
  {
    id: "REQ-1002",
    bookId: "BK-1003",
    borrowerName: "Lakshmi Devi",
    contact: "9900123456",
    bookTitle: "Wings of Fire",
    category: "Science",
    requestDate: "2026-11-20",
    status: "Borrowed"
  },
  {
    id: "REQ-1003",
    bookId: "BK-1001",
    borrowerName: "Suresh Patil",
    contact: "",
    bookTitle: "Sustainable Rural Agriculture",
    category: "Agriculture",
    requestDate: "2026-11-21",
    status: "Borrowed"
  },
  {
    id: "REQ-1004",
    bookId: "BK-1007",
    borrowerName: "Kiran Kumar",
    contact: "9741234567",
    bookTitle: "General Knowledge & Rural Awareness",
    category: "General Knowledge",
    requestDate: "2026-11-25",
    status: "Pending"
  },
  {
    id: "REQ-1005",
    bookId: "BK-1002",
    borrowerName: "Anitha Shetty",
    contact: "",
    bookTitle: "Malgudi Days",
    category: "Literature",
    requestDate: "2026-11-05",
    status: "Returned"
  }
];

const COVER_CLASSES = ["cover-blue", "cover-green", "cover-teal", "cover-indigo"];

/**
 * Load an array from LocalStorage. Seeds default data only on the first visit
 * (when the storage key does not exist yet).
 */
function loadFromStorage(storageKey, defaultItems) {
  const saved = localStorage.getItem(storageKey);
  if (saved === null) {
    const initialData = defaultItems.map((item) => ({ ...item }));
    saveToStorage(storageKey, initialData);
    return initialData;
  }

  try {
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    return [];
  }
}

/**
 * Persist an array or object to LocalStorage as JSON.
 */
function saveToStorage(storageKey, data) {
  localStorage.setItem(storageKey, JSON.stringify(data));
}

let books = loadFromStorage(BOOKS_STORAGE_KEY, DEFAULT_SAMPLE_BOOKS);
let borrowingRecords = loadFromStorage(BORROWING_STORAGE_KEY, DEFAULT_BORROWING_RECORDS);
let editingBookId = null;
let currentMode = localStorage.getItem(MODE_STORAGE_KEY) === "admin" ? "admin" : "user";

document.addEventListener("DOMContentLoaded", () => {
  const sidebar = document.getElementById("sidebar");
  const sidebarOverlay = document.getElementById("sidebar-overlay");
  const menuToggleBtn = document.getElementById("menu-toggle-btn");
  const sidebarCloseBtn = document.getElementById("sidebar-close-btn");
  const pageTitleEl = document.getElementById("page-title");
  const navItems = document.querySelectorAll(".nav-item");
  const viewSections = document.querySelectorAll(".view-section");
  const toastEl = document.getElementById("toast");

  const modeButtons = document.querySelectorAll(".mode-btn");
  const welcomeMessageEl = document.getElementById("welcome-message");
  const profileAvatarEl = document.getElementById("profile-avatar");
  const profileNameEl = document.getElementById("profile-name");
  const profileRoleEl = document.getElementById("profile-role");
  const borrowingSubtitleEl = document.getElementById("borrowing-subtitle");

  const searchInput = document.getElementById("catalogue-search-input");
  const categoryFilter = document.getElementById("catalogue-category-filter");
  const clearFiltersBtn = document.getElementById("clear-filters-btn");

  const addBookForm = document.getElementById("add-book-form");
  const formTitleEl = document.getElementById("book-form-title");
  const formSubtitleEl = document.getElementById("book-form-subtitle");
  const formPillEl = document.getElementById("book-form-pill");
  const submitBookBtn = document.getElementById("submit-book-btn");
  const cancelEditBtn = document.getElementById("cancel-edit-btn");

  const requestModal = document.getElementById("request-modal");
  const requestForm = document.getElementById("request-book-form");
  const closeRequestModalBtn = document.getElementById("close-request-modal");
  const cancelRequestBtn = document.getElementById("cancel-request-btn");

  /**
   * Escape special HTML characters to prevent injection when rendering user input.
   */
  function escapeHTML(str) {
    const div = document.createElement("div");
    div.textContent = String(str ?? "");
    return div.innerHTML;
  }

  /**
   * Generate a sequential unique ID with the given prefix (e.g., BK-1009, REQ-1006).
   */
  function generateNextId(items, prefix, startNumber) {
    let maxNum = startNumber;
    items.forEach((item) => {
      const match = String(item.id).match(/\d+/);
      if (match) {
        const num = parseInt(match[0], 10);
        if (num > maxNum) maxNum = num;
      }
    });
    return `${prefix}-${maxNum + 1}`;
  }

  function getAvailabilityInfo(availableCopies) {
    if (availableCopies > 0) {
      return { label: "Available", badgeClass: "status-available" };
    }
    return { label: "Currently Unavailable", badgeClass: "status-unavailable" };
  }

  /**
   * Check whether a book has borrowed copies or pending/active borrowing records.
   */
  function hasActiveBorrowingRecords(book) {
    const hasBorrowedCopies = book.totalCopies - book.availableCopies > 0;
    const hasActiveRecord = borrowingRecords.some(
      (rec) =>
        (rec.bookId === book.id || rec.bookTitle === book.title) &&
        (rec.status === "Borrowed" || rec.status === "Pending")
    );
    return hasBorrowedCopies || hasActiveRecord;
  }

  function createBookCardHTML(book, showFullControls) {
    const statusInfo = getAvailabilityInfo(book.availableCopies);
    const publisherText = book.publisher ? escapeHTML(book.publisher) : "Not specified";
    const isUnavailable = book.availableCopies <= 0;

    const detailsMarkup = showFullControls
      ? `
        <div class="book-meta-list">
          <div class="book-meta-row">
            <span>Publisher:</span>
            <strong>${publisherText}</strong>
          </div>
          <div class="book-meta-row">
            <span>Total Copies:</span>
            <strong>${book.totalCopies}</strong>
          </div>
          <div class="book-meta-row">
            <span>Available Copies:</span>
            <strong>${book.availableCopies}</strong>
          </div>
        </div>
      `
      : "";

    const adminButtonsMarkup =
      currentMode === "admin"
        ? `
          <button type="button" class="btn-card btn-edit" data-action="edit" data-id="${escapeHTML(book.id)}">Edit</button>
          <button type="button" class="btn-card btn-delete" data-action="delete" data-id="${escapeHTML(book.id)}">Delete</button>
        `
        : "";

    const actionsMarkup = showFullControls
      ? `
        <div class="book-actions">
          <button
            type="button"
            class="btn-card btn-request"
            data-action="request"
            data-id="${escapeHTML(book.id)}"
            ${isUnavailable ? "disabled" : ""}
          >
            ${isUnavailable ? "Currently Unavailable" : "Request Book"}
          </button>
          ${adminButtonsMarkup}
        </div>
      `
      : "";

    return `
      <article class="book-card">
        <div class="book-cover ${book.coverClass || "cover-blue"}">
          <span class="book-cover-tag">${escapeHTML(book.category)}</span>
          <span class="book-cover-title">${escapeHTML(book.title)}</span>
        </div>
        <div class="book-body">
          <h3 class="book-title">${escapeHTML(book.title)}</h3>
          <p class="book-author">by ${escapeHTML(book.author)}</p>
          ${detailsMarkup}
          <div class="book-footer">
            <span class="book-category">${escapeHTML(book.category)}</span>
            <span class="status-badge ${statusInfo.badgeClass}">${statusInfo.label}</span>
          </div>
          ${actionsMarkup}
        </div>
      </article>
    `;
  }

  function renderRecentBooks() {
    const recentGrid = document.getElementById("recent-books-grid");
    if (!recentGrid) return;

    if (books.length === 0) {
      recentGrid.innerHTML = `<div class="empty-state">No books in the library yet. Add a book to get started.</div>`;
      return;
    }

    recentGrid.innerHTML = books
      .slice(0, 4)
      .map((book) => createBookCardHTML(book, false))
      .join("");
  }

  /**
   * Render Book Catalogue cards filtered by search query (title, author, ISBN) and category.
   */
  function renderCatalogue() {
    const catalogueGrid = document.getElementById("catalogue-books-grid");
    if (!catalogueGrid) return;

    const query = searchInput ? searchInput.value.trim().toLowerCase() : "";
    const selectedCategory = categoryFilter ? categoryFilter.value : "all";

    const filteredBooks = books.filter((book) => {
      const matchesCategory = selectedCategory === "all" || book.category === selectedCategory;
      const matchesQuery =
        book.title.toLowerCase().includes(query) ||
        book.author.toLowerCase().includes(query) ||
        (book.isbn && book.isbn.toLowerCase().includes(query));
      return matchesCategory && matchesQuery;
    });

    if (filteredBooks.length === 0) {
      catalogueGrid.innerHTML = `
        <div class="empty-state">
          ${books.length === 0 ? "Your library catalogue is empty. Click 'Add New Book' to add records." : "No books match your search or category filter."}
        </div>
      `;
      return;
    }

    catalogueGrid.innerHTML = filteredBooks
      .map((book) => createBookCardHTML(book, true))
      .join("");
  }

  function getLibraryTotals() {
    const totalCopies = books.reduce((sum, book) => sum + Number(book.totalCopies || 0), 0);
    const availableCopies = books.reduce((sum, book) => sum + Number(book.availableCopies || 0), 0);
    const borrowedCopies = totalCopies - availableCopies;
    const pendingRequests = borrowingRecords.filter((rec) => rec.status === "Pending").length;
    const totalRequests = borrowingRecords.length;

    return { totalCopies, availableCopies, borrowedCopies, pendingRequests, totalRequests };
  }

  function updateDashboardStats() {
    const { totalCopies, availableCopies, borrowedCopies, pendingRequests } = getLibraryTotals();

    const totalEl = document.querySelector(".stat-total .stat-value");
    const availableEl = document.querySelector(".stat-available .stat-value");
    const borrowedEl = document.querySelector(".stat-borrowed .stat-value");
    const requestsEl = document.querySelector(".stat-requests .stat-value");

    if (totalEl) totalEl.textContent = totalCopies;
    if (availableEl) availableEl.textContent = availableCopies;
    if (borrowedEl) borrowedEl.textContent = borrowedCopies;
    if (requestsEl) requestsEl.textContent = pendingRequests;
  }

  function getStatusBadgeClass(status) {
    if (status === "Borrowed") return "status-borrowed";
    if (status === "Returned") return "status-returned";
    if (status === "Rejected") return "status-rejected";
    return "status-pending";
  }

  function renderBorrowingRecords() {
    const tbody = document.getElementById("borrowing-table-body");
    if (!tbody) return;

    if (borrowingRecords.length === 0) {
      const colCount = currentMode === "admin" ? 6 : 5;
      tbody.innerHTML = `
        <tr>
          <td colspan="${colCount}" style="text-align:center; color: var(--text-muted); padding: 24px;">
            No borrowing records found.
          </td>
        </tr>
      `;
      return;
    }

    tbody.innerHTML = borrowingRecords
      .map((rec) => {
        let actionsCellHTML = "";
        if (currentMode === "admin") {
          let actionsHTML = `<span class="muted-text">Completed</span>`;

          if (rec.status === "Pending") {
            actionsHTML = `
              <div class="table-actions">
                <button type="button" class="btn-table btn-approve" data-borrow-action="approve" data-id="${escapeHTML(rec.id)}">Approve Request</button>
                <button type="button" class="btn-table btn-reject" data-borrow-action="reject" data-id="${escapeHTML(rec.id)}">Reject Request</button>
              </div>
            `;
          } else if (rec.status === "Borrowed") {
            actionsHTML = `
              <div class="table-actions">
                <button type="button" class="btn-table btn-return" data-borrow-action="return" data-id="${escapeHTML(rec.id)}">Return Book</button>
              </div>
            `;
          }
          actionsCellHTML = `<td>${actionsHTML}</td>`;
        }

        return `
          <tr>
            <td><strong>${escapeHTML(rec.id)}</strong></td>
            <td>${escapeHTML(rec.borrowerName)}</td>
            <td>${escapeHTML(rec.bookTitle)}</td>
            <td>${escapeHTML(rec.requestDate)}</td>
            <td><span class="status-badge ${getStatusBadgeClass(rec.status)}">${escapeHTML(rec.status)}</span></td>
            ${actionsCellHTML}
          </tr>
        `;
      })
      .join("");
  }

  function getMostPopularCategory() {
    if (borrowingRecords.length === 0) return "No borrowing data yet";

    const counts = {};
    borrowingRecords.forEach((rec) => {
      const book = books.find((b) => b.id === rec.bookId);
      const category = rec.category || (book ? book.category : null);
      if (category) {
        counts[category] = (counts[category] || 0) + 1;
      }
    });

    let topCategory = "No borrowing data yet";
    let topCount = 0;
    Object.keys(counts).forEach((cat) => {
      if (counts[cat] > topCount) {
        topCount = counts[cat];
        topCategory = `${cat} (${topCount} requests)`;
      }
    });

    return topCategory;
  }

  function renderLibraryStatistics() {
    const { totalCopies, availableCopies, borrowedCopies, totalRequests } = getLibraryTotals();

    const totalEl = document.getElementById("stat-lib-total");
    const availEl = document.getElementById("stat-lib-available");
    const borrowedEl = document.getElementById("stat-lib-borrowed");
    const requestsEl = document.getElementById("stat-lib-requests");
    const popularEl = document.getElementById("stat-lib-popular-cat");
    const subtitleEl = document.getElementById("category-stats-subtitle");
    const container = document.getElementById("category-stats-list");

    if (totalEl) totalEl.textContent = totalCopies;
    if (availEl) availEl.textContent = availableCopies;
    if (borrowedEl) borrowedEl.textContent = borrowedCopies;
    if (requestsEl) requestsEl.textContent = totalRequests;
    if (popularEl) popularEl.textContent = getMostPopularCategory();
    if (subtitleEl) subtitleEl.textContent = `Distribution of ${totalCopies} total copies across categories`;

    if (!container) return;

    if (books.length === 0 || totalCopies === 0) {
      container.innerHTML = `<div class="empty-state">No books available to compute category statistics.</div>`;
      return;
    }

    const categoryCounts = {};
    books.forEach((book) => {
      categoryCounts[book.category] = (categoryCounts[book.category] || 0) + Number(book.totalCopies || 0);
    });

    const sortedCategories = Object.entries(categoryCounts).sort((a, b) => b[1] - a[1]);

    container.innerHTML = sortedCategories
      .map(([name, count]) => {
        const percent = Math.round((count / totalCopies) * 100);
        return `
          <div class="cat-row">
            <div class="cat-row-top">
              <span>${escapeHTML(name)}</span>
              <span>${count} copies (${percent}%)</span>
            </div>
            <div class="cat-track">
              <div class="cat-fill" style="width: ${percent}%"></div>
            </div>
          </div>
        `;
      })
      .join("");
  }

  /**
   * Re-render all dynamic views and statistics after any state change.
   */
  function refreshAllViews() {
    renderRecentBooks();
    renderCatalogue();
    updateDashboardStats();
    renderBorrowingRecords();
    renderLibraryStatistics();
  }

  function switchView(viewId, titleText) {
    viewSections.forEach((section) => {
      section.classList.toggle("active", section.id === `view-${viewId}`);
    });

    navItems.forEach((item) => {
      item.classList.toggle("active", item.dataset.view === viewId);
    });

    if (titleText && pageTitleEl) {
      pageTitleEl.textContent = titleText;
    }

    closeSidebar();
  }

  function navigateTo(viewId, titleText) {
    if (viewId === "add-book") {
      if (currentMode !== "admin") {
        showToast("Switch to Admin Mode to add or edit books.", "info");
        return;
      }
      setFormMode(null);
    }
    switchView(viewId, titleText);
  }

  /**
   * Switch between User Mode (reader view) and Admin Mode (librarian management).
   */
  function setAppMode(mode, notify = false) {
    currentMode = mode === "admin" ? "admin" : "user";
    localStorage.setItem(MODE_STORAGE_KEY, currentMode);

    document.body.classList.toggle("mode-user", currentMode === "user");
    document.body.classList.toggle("mode-admin", currentMode === "admin");

    modeButtons.forEach((btn) => {
      const isActive = btn.dataset.mode === currentMode;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });

    if (currentMode === "admin") {
      if (welcomeMessageEl) {
        welcomeMessageEl.textContent = "Welcome back, Gram Panchayat Librarian \u2022 Admin Controls Enabled";
      }
      if (profileAvatarEl) profileAvatarEl.textContent = "GP";
      if (profileNameEl) profileNameEl.textContent = "Librarian";
      if (profileRoleEl) profileRoleEl.textContent = "Panchayat Admin";
      if (borrowingSubtitleEl) {
        borrowingSubtitleEl.textContent = "Manage borrowing requests, approvals, and book returns";
      }
    } else {
      if (welcomeMessageEl) {
        welcomeMessageEl.textContent = "Welcome, Village Reader \u2022 Digital Panchayat Library";
      }
      if (profileAvatarEl) profileAvatarEl.textContent = "VM";
      if (profileNameEl) profileNameEl.textContent = "Reader";
      if (profileRoleEl) profileRoleEl.textContent = "Village Member";
      if (borrowingSubtitleEl) {
        borrowingSubtitleEl.textContent = "View borrowing requests and current book status";
      }

      const addBookSection = document.getElementById("view-add-book");
      if (addBookSection && addBookSection.classList.contains("active")) {
        setFormMode(null);
        switchView("dashboard", "Dashboard");
      }
    }

    refreshAllViews();

    if (notify) {
      showToast(
        currentMode === "admin"
          ? "Switched to Admin Mode: Librarian management features enabled."
          : "Switched to User Mode: Showing reader features only.",
        "info"
      );
    }
  }

  function setFormMode(bookToEdit) {
    if (!addBookForm) return;
    clearAllErrors(["book-title", "book-author", "book-category", "book-year", "book-copies"]);

    if (bookToEdit) {
      editingBookId = bookToEdit.id;
      formTitleEl.textContent = "Edit Book Details";
      formSubtitleEl.textContent = `Updating record ${bookToEdit.id}`;
      formPillEl.textContent = "Edit Mode";
      submitBookBtn.textContent = "Update Book";
      if (cancelEditBtn) cancelEditBtn.hidden = false;

      document.getElementById("book-title").value = bookToEdit.title || "";
      document.getElementById("book-author").value = bookToEdit.author || "";
      document.getElementById("book-isbn").value = bookToEdit.isbn || "";
      document.getElementById("book-category").value = bookToEdit.category || "";
      document.getElementById("book-publisher").value = bookToEdit.publisher || "";
      document.getElementById("book-year").value = bookToEdit.year || "";
      document.getElementById("book-copies").value = bookToEdit.totalCopies;
      document.getElementById("book-notes").value = bookToEdit.description || "";
    } else {
      editingBookId = null;
      formTitleEl.textContent = "Register a New Book";
      formSubtitleEl.textContent = "Add a new book to the Digital Panchayat Library catalogue";
      formPillEl.textContent = "Catalogue Entry";
      submitBookBtn.textContent = "Save Book to Catalogue";
      if (cancelEditBtn) cancelEditBtn.hidden = true;
      addBookForm.reset();
    }
  }

  function startEditBook(bookId) {
    if (currentMode !== "admin") return;
    const book = books.find((item) => item.id === bookId);
    if (!book) return;
    setFormMode(book);
    switchView("add-book", "Edit Book");
  }

  function deleteBook(bookId) {
    if (currentMode !== "admin") return;
    const book = books.find((item) => item.id === bookId);
    if (!book) return;

    if (hasActiveBorrowingRecords(book)) {
      showToast(`Cannot delete "${book.title}" because it has active borrowing records.`, "error");
      return;
    }

    const confirmed = window.confirm(
      `Are you sure you want to delete "${book.title}" (${book.id}) from the catalogue?`
    );
    if (!confirmed) return;

    books = books.filter((item) => item.id !== bookId);
    saveToStorage(BOOKS_STORAGE_KEY, books);

    if (editingBookId === bookId) {
      setFormMode(null);
    }

    refreshAllViews();
    showToast(`"${book.title}" has been deleted from the catalogue.`, "success");
  }

  function openRequestModal(bookId) {
    const book = books.find((item) => item.id === bookId);
    if (!book) return;

    if (book.availableCopies <= 0) {
      showToast(`"${book.title}" has zero available copies and cannot be requested.`, "error");
      return;
    }

    clearAllErrors(["req-borrower-name", "req-date"]);
    requestForm.reset();

    document.getElementById("req-book-id").value = book.id;
    document.getElementById("req-book-title").value = `${book.title} (${book.id})`;
    document.getElementById("req-date").value = new Date().toISOString().split("T")[0];

    requestModal.hidden = false;
    requestModal.setAttribute("aria-hidden", "false");
    document.getElementById("req-borrower-name").focus();
  }

  function closeRequestModal() {
    requestModal.hidden = true;
    requestModal.setAttribute("aria-hidden", "true");
  }

  /**
   * Approve a pending borrowing request and decrement available copies by 1.
   */
  function approveRequest(requestId) {
    if (currentMode !== "admin") return;
    const record = borrowingRecords.find((rec) => rec.id === requestId);
    if (!record || record.status !== "Pending") return;

    const book = books.find((b) => b.id === record.bookId);
    if (!book || book.availableCopies <= 0) {
      showToast("Cannot approve: no available copies of this book remain.", "error");
      return;
    }

    record.status = "Borrowed";
    book.availableCopies -= 1;

    saveToStorage(BOOKS_STORAGE_KEY, books);
    saveToStorage(BORROWING_STORAGE_KEY, borrowingRecords);
    refreshAllViews();
    showToast(`Request ${record.id} approved. "${book.title}" marked as Borrowed.`, "success");
  }

  /**
   * Reject a pending borrowing request without changing book availability.
   */
  function rejectRequest(requestId) {
    if (currentMode !== "admin") return;
    const record = borrowingRecords.find((rec) => rec.id === requestId);
    if (!record || record.status !== "Pending") return;

    record.status = "Rejected";
    saveToStorage(BORROWING_STORAGE_KEY, borrowingRecords);
    refreshAllViews();
    showToast(`Request ${record.id} has been rejected.`, "info");
  }

  /**
   * Mark a borrowed book as returned and restore 1 available copy.
   */
  function returnBook(requestId) {
    if (currentMode !== "admin") return;
    const record = borrowingRecords.find((rec) => rec.id === requestId);
    if (!record || record.status !== "Borrowed") return;

    record.status = "Returned";
    const book = books.find((b) => b.id === record.bookId);
    if (book && book.availableCopies < book.totalCopies) {
      book.availableCopies += 1;
    }

    saveToStorage(BOOKS_STORAGE_KEY, books);
    saveToStorage(BORROWING_STORAGE_KEY, borrowingRecords);
    refreshAllViews();
    showToast(`"${record.bookTitle}" returned. Available copies updated.`, "success");
  }

  navItems.forEach((item) => {
    item.addEventListener("click", () => {
      navigateTo(item.dataset.view, item.dataset.title);
    });
  });

  document.querySelectorAll("[data-navigate]").forEach((btn) => {
    btn.addEventListener("click", () => {
      navigateTo(btn.dataset.navigate, btn.dataset.title);
    });
  });

  const catalogueGridEl = document.getElementById("catalogue-books-grid");
  if (catalogueGridEl) {
    catalogueGridEl.addEventListener("click", (e) => {
      const actionBtn = e.target.closest("[data-action]");
      if (!actionBtn) return;

      const { action, id } = actionBtn.dataset;
      if (action === "request") {
        openRequestModal(id);
      } else if (action === "edit") {
        startEditBook(id);
      } else if (action === "delete") {
        deleteBook(id);
      }
    });
  }

  const borrowingTableBody = document.getElementById("borrowing-table-body");
  if (borrowingTableBody) {
    borrowingTableBody.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-borrow-action]");
      if (!btn) return;

      const { borrowAction, id } = btn.dataset;
      if (borrowAction === "approve") {
        approveRequest(id);
      } else if (borrowAction === "reject") {
        rejectRequest(id);
      } else if (borrowAction === "return") {
        returnBook(id);
      }
    });
  }

  if (closeRequestModalBtn) closeRequestModalBtn.addEventListener("click", closeRequestModal);
  if (cancelRequestBtn) cancelRequestBtn.addEventListener("click", closeRequestModal);
  if (requestModal) {
    requestModal.addEventListener("click", (e) => {
      if (e.target === requestModal) closeRequestModal();
    });
  }

  if (requestForm) {
    requestForm.addEventListener("submit", (e) => {
      e.preventDefault();
      clearAllErrors(["req-borrower-name", "req-date"]);

      const bookId = document.getElementById("req-book-id").value;
      const borrowerName = document.getElementById("req-borrower-name").value.trim();
      const contact = document.getElementById("req-contact").value.trim();
      const requestDate = document.getElementById("req-date").value;

      let isValid = true;
      if (!borrowerName) {
        setFieldError("req-borrower-name", "Please enter the borrower's name.");
        isValid = false;
      }
      if (!requestDate) {
        setFieldError("req-date", "Please select a request date.");
        isValid = false;
      }

      if (!isValid) {
        showToast("Please fill in all required request fields.", "error");
        return;
      }

      const book = books.find((b) => b.id === bookId);
      if (!book || book.availableCopies <= 0) {
        showToast("This book is currently unavailable for borrowing.", "error");
        closeRequestModal();
        return;
      }

      const newRequest = {
        id: generateNextId(borrowingRecords, "REQ", 1000),
        bookId: book.id,
        borrowerName: borrowerName,
        contact: contact,
        bookTitle: book.title,
        category: book.category,
        requestDate: requestDate,
        status: "Pending"
      };

      borrowingRecords.unshift(newRequest);
      saveToStorage(BORROWING_STORAGE_KEY, borrowingRecords);
      refreshAllViews();
      closeRequestModal();
      showToast(`Borrowing request ${newRequest.id} submitted for "${book.title}".`, "success");
    });
  }

  function openSidebar() {
    sidebar.classList.add("open");
    sidebarOverlay.classList.add("show");
  }

  function closeSidebar() {
    sidebar.classList.remove("open");
    sidebarOverlay.classList.remove("show");
  }

  if (menuToggleBtn) menuToggleBtn.addEventListener("click", openSidebar);
  if (sidebarCloseBtn) sidebarCloseBtn.addEventListener("click", closeSidebar);
  if (sidebarOverlay) sidebarOverlay.addEventListener("click", closeSidebar);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (requestModal && !requestModal.hidden) {
        closeRequestModal();
      }
      closeSidebar();
    }
  });

  let toastTimer;
  function showToast(message, type = "info") {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.remove("success", "error");
    if (type === "success") toastEl.classList.add("success");
    if (type === "error") toastEl.classList.add("error");
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("show");
    }, 3200);
  }

  function setFieldError(inputId, message) {
    const input = document.getElementById(inputId);
    const errorEl = document.getElementById(`error-${inputId}`);
    if (input) input.classList.toggle("invalid", Boolean(message));
    if (errorEl) errorEl.textContent = message || "";
  }

  function clearAllErrors(fieldIds) {
    fieldIds.forEach((id) => setFieldError(id, ""));
  }

  if (cancelEditBtn) {
    cancelEditBtn.addEventListener("click", () => {
      setFormMode(null);
      switchView("catalogue", "Book Catalogue");
    });
  }

  if (addBookForm) {
    addBookForm.addEventListener("submit", (e) => {
      e.preventDefault();
      clearAllErrors(["book-title", "book-author", "book-category", "book-year", "book-copies"]);

      const title = document.getElementById("book-title").value.trim();
      const author = document.getElementById("book-author").value.trim();
      const isbn = document.getElementById("book-isbn").value.trim();
      const category = document.getElementById("book-category").value;
      const publisher = document.getElementById("book-publisher").value.trim();
      const yearRaw = document.getElementById("book-year").value.trim();
      const copiesRaw = document.getElementById("book-copies").value.trim();
      const description = document.getElementById("book-notes").value.trim();

      let isValid = true;

      if (!title) {
        setFieldError("book-title", "Please enter the book title.");
        isValid = false;
      }

      if (!author) {
        setFieldError("book-author", "Please enter the author's name.");
        isValid = false;
      }

      if (!category) {
        setFieldError("book-category", "Please select a book category.");
        isValid = false;
      }

      if (yearRaw) {
        const yearNum = Number(yearRaw);
        if (!Number.isInteger(yearNum) || yearNum < 1800 || yearNum > 2100) {
          setFieldError("book-year", "Enter a valid year between 1800 and 2100.");
          isValid = false;
        }
      }

      const totalCopies = parseInt(copiesRaw, 10);
      if (!copiesRaw || Number.isNaN(totalCopies) || totalCopies < 1) {
        setFieldError("book-copies", "Number of copies must be at least 1.");
        isValid = false;
      }

      const existingBook = editingBookId
        ? books.find((item) => item.id === editingBookId)
        : null;

      if (existingBook) {
        const borrowedCount = existingBook.totalCopies - existingBook.availableCopies;
        if (!Number.isNaN(totalCopies) && totalCopies < borrowedCount) {
          setFieldError(
            "book-copies",
            `Cannot be less than ${borrowedCount} (currently borrowed copies).`
          );
          isValid = false;
        }
      }

      if (!isValid) {
        showToast("Please fix the highlighted errors before saving.", "error");
        return;
      }

      if (existingBook) {
        const borrowedCount = existingBook.totalCopies - existingBook.availableCopies;
        existingBook.title = title;
        existingBook.author = author;
        existingBook.isbn = isbn;
        existingBook.category = category;
        existingBook.publisher = publisher;
        existingBook.year = yearRaw ? parseInt(yearRaw, 10) : null;
        existingBook.totalCopies = totalCopies;
        existingBook.availableCopies = totalCopies - borrowedCount;
        existingBook.description = description;

        saveToStorage(BOOKS_STORAGE_KEY, books);
        refreshAllViews();
        setFormMode(null);
        switchView("catalogue", "Book Catalogue");
        showToast(`"${existingBook.title}" (${existingBook.id}) updated successfully!`, "success");
      } else {
        const newBook = {
          id: generateNextId(books, "BK", 1000),
          title: title,
          author: author,
          isbn: isbn,
          category: category,
          publisher: publisher,
          year: yearRaw ? parseInt(yearRaw, 10) : null,
          totalCopies: totalCopies,
          availableCopies: totalCopies,
          description: description,
          coverClass: COVER_CLASSES[books.length % COVER_CLASSES.length]
        };

        books.unshift(newBook);
        saveToStorage(BOOKS_STORAGE_KEY, books);
        refreshAllViews();
        setFormMode(null);
        showToast(`"${newBook.title}" (${newBook.id}) added to the catalogue!`, "success");
      }
    });

    addBookForm.addEventListener("reset", () => {
      setTimeout(
        () => clearAllErrors(["book-title", "book-author", "book-category", "book-year", "book-copies"]),
        0
      );
    });
  }

  if (searchInput) {
    searchInput.addEventListener("input", renderCatalogue);
  }
  if (categoryFilter) {
    categoryFilter.addEventListener("change", renderCatalogue);
  }
  if (clearFiltersBtn) {
    clearFiltersBtn.addEventListener("click", () => {
      if (searchInput) searchInput.value = "";
      if (categoryFilter) categoryFilter.value = "all";
      renderCatalogue();
    });
  }

  const datePill = document.getElementById("current-date-pill");
  if (datePill) {
    const today = new Date();
    datePill.textContent = today.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric"
    });
  }

  modeButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (btn.dataset.mode !== currentMode) {
        setAppMode(btn.dataset.mode, true);
      }
    });
  });

  setAppMode(currentMode, false);
});
