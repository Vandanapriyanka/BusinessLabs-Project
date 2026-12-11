
const pageContent = document.getElementById("pageContent");
const pageTitle = document.getElementById("pageTitle");

const data = {
    Events: ["Music Fest", "Business Conference", "Art Exhibition", "Tech Summit"],
    Attendees: ["Rahul Sharma", "Priya Reddy", "Arjun Kumar", "Sneha Rao"],
    Bookings: ["BK101 - Music Fest", "BK102 - Tech Summit", "BK103 - Art Exhibition"],
    Vendors: ["Creative Events", "Sound Masters", "Royal Catering"],
    Budget: ["Venue - ₹50,000", "Food - ₹30,000", "Decoration - ₹20,000"],
    Tasks: ["Book event venue", "Confirm catering", "Send invitations"],
    Team: ["Vandana - Admin", "Rahul - Manager", "Priya - Coordinator"],
    Reports: ["Total Events - 24", "Total Bookings - 856", "Revenue - ₹4,85,000"],
    Settings: ["Profile Settings", "Account Details", "Notification Preferences"]
};

function showPage(page, element) {
    pageTitle.innerText = page;

    document.querySelectorAll(".sidebar a").forEach(link => {
        link.classList.remove("active");
    });

    if (element) {
        element.classList.add("active");
    } else {
        document.querySelectorAll(".sidebar a").forEach(link => {
            if (link.innerText === page) {
                link.classList.add("active");
            }
        });
    }

    if (page === "Dashboard") {
        location.reload();
        return;
    }

    if (page === "Calendar") {
        pageContent.innerHTML = `
            <div class="page-card">
                <h3>December 2026</h3>
                <p>15 December - Music Fest</p>
                <p>20 December - Business Conference</p>
                <p>28 December - Art Exhibition</p>
            </div>`;
        return;
    }

    if (page === "Events") {
        pageContent.innerHTML = `
            <div class="page-card">
                <h3>All Events</h3>
                <input id="search" placeholder="Search events..." oninput="searchItems()">
                <button onclick="alert('Demo: Create Event')">+ Create Event</button>
                <div id="items"></div>
            </div>`;
    } else {
        pageContent.innerHTML = `
            <div class="page-card">
                <h3>${page} Overview</h3>
                <input id="search" placeholder="Search ${page}..." oninput="searchItems()">
                <div id="items"></div>
            </div>`;
    }

    displayItems(page);
}

function displayItems(page) {
    const items = data[page] || [];
    const container = document.getElementById("items");

    if (!container) return;

    container.innerHTML = `
        <table>
            <tr>
                <th>Name / Details</th>
                <th>Status</th>
            </tr>
            ${items.map(item => `
                <tr>
                    <td>${item}</td>
                    <td><span class="status green">Active</span></td>
                </tr>
            `).join("")}
        </table>`;
}

function searchItems() {
    const search = document.getElementById("search").value.toLowerCase();
    const page = pageTitle.innerText;

    const items = (data[page] || []).filter(item =>
        item.toLowerCase().includes(search)
    );

    const container = document.getElementById("items");

    container.innerHTML = items.map(item => `
        <div style="padding:15px;border-bottom:1px solid #eee">
            ${item}
        </div>
    `).join("");
}
