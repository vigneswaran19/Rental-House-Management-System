const API_URL = "http://127.0.0.1:5000";

// ================= APARTMENTS =================

async function loadApartments() {
  const table = document.getElementById("apartmentTable");

  if (!table) return;

  const response = await fetch(`${API_URL}/get-apartments`);
  const apartments = await response.json();

  table.innerHTML = "";

  apartments.forEach((apt) => {
    table.innerHTML += `
      <tr>
        <td>${apt.apartment_name}</td>
        <td>${apt.room_number}</td>
        <td>₹${apt.rent_amount}</td>
        <td>
          <span class="status ${apt.status.toLowerCase()}">
            ${apt.status}
          </span>
        </td>
        <td>No Action</td>
      </tr>
    `;
  });
}

const apartmentForm = document.getElementById("apartmentForm");

if (apartmentForm) {
  apartmentForm.addEventListener("submit", async function (e) {
    e.preventDefault();

    const name = document.getElementById("apartmentName").value.trim();
    const room = document.getElementById("roomNumber").value.trim();
    const rent = document.getElementById("rentAmount").value.trim();
    const status = document.getElementById("apartmentStatus").value;

    if (name === "") {
      alert("Apartment name is required");
      return;
    }

    if (room === "") {
      alert("Room number is required");
      return;
    }

    if (rent <= 0) {
      alert("Rent amount must be greater than 0");
      return;
    }

    const apartmentData = {
      name: name,
      room: room,
      rent: rent,
      status: status
    };

    const response = await fetch(`${API_URL}/add-apartment`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(apartmentData)
    });

    const result = await response.json();

    alert(result.message);

    apartmentForm.reset();

    loadApartments();
  });
}

loadApartments();


// ================= TENANTS =================

const tenantForm = document.getElementById("tenantForm");

if (tenantForm) {
  tenantForm.addEventListener("submit", async function (e) {
    e.preventDefault();

    const name = document.getElementById("tenantName").value.trim();
    const phone = document.getElementById("tenantPhone").value.trim();
    const apartment = document.getElementById("tenantApartment").value.trim();

    if (name === "") {
      alert("Tenant name is required");
      return;
    }

    if (!/^[0-9]{10}$/.test(phone)) {
      alert("Phone number must be exactly 10 digits");
      return;
    }

    if (apartment === "") {
      alert("Apartment assigned is required");
      return;
    }

    const tenantData = {
      name: name,
      phone: phone,
      apartment: apartment
    };

    const response = await fetch(`${API_URL}/add-tenant`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(tenantData)
    });

    const result = await response.json();

    alert(result.message);

    tenantForm.reset();
  });
}


// ================= PAYMENTS =================

const paymentForm = document.getElementById("paymentForm");

if (paymentForm) {
  paymentForm.addEventListener("submit", async function (e) {
    e.preventDefault();

    const tenant = document.getElementById("paymentTenant").value.trim();
    const amount = document.getElementById("paymentAmount").value.trim();
    const month = document.getElementById("paymentMonth").value;

    if (tenant === "") {
      alert("Tenant name is required");
      return;
    }

    if (amount <= 0) {
      alert("Payment amount must be greater than 0");
      return;
    }

    if (month === "") {
      alert("Payment month is required");
      return;
    }

    const paymentData = {
      tenant: tenant,
      amount: amount,
      month: month
    };

    const response = await fetch(`${API_URL}/add-payment`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(paymentData)
    });

    const result = await response.json();

    alert(result.message);

    paymentForm.reset();
  });
}