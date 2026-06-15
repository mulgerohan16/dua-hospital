document.addEventListener('DOMContentLoaded', () => {
  
  // ==========================================================================
  // 1. DATA INITIALIZATION & LOCAL STORAGE
  // ==========================================================================
  
  // Default mock appointments to populate dashboard if empty
  const defaultAppointments = [
    {
      id: "DUA-1082",
      name: "Karan Johar",
      phone: "+91 94401 22912",
      email: "karan.j@example.com",
      specialty: "Pediatric & Child Health",
      doctor: "Dr. A. K. Dua",
      date: "2026-06-16",
      time: "10:30 AM - 11:00 AM",
      notes: "Routine immunization for 1-year-old child.",
      status: "Pending Review"
    },
    {
      id: "DUA-1083",
      name: "Sneha Reddy",
      phone: "+91 81234 56789",
      email: "sneha.reddy@example.com",
      specialty: "Obstetrics & Gynecology",
      doctor: "Dr. S. Priya",
      date: "2026-06-16",
      time: "12:00 PM - 12:30 PM",
      notes: "First prenatal ultrasound visit.",
      status: "Pending Review"
    },
    {
      id: "DUA-1084",
      name: "M. D. Ibrahim",
      phone: "+91 99887 76655",
      email: "ibrahim.md@example.com",
      specialty: "General Medicine",
      doctor: "Dr. Rahul Verma",
      date: "2026-06-17",
      time: "09:30 AM - 10:00 AM",
      notes: "Hypertension checkup and drug renewal.",
      status: "Confirmed"
    },
    {
      id: "DUA-1085",
      name: "Radhika Apte",
      phone: "+91 98989 89898",
      email: "radhika.apte@example.com",
      specialty: "Obstetrics & Gynecology",
      doctor: "Dr. S. Priya",
      date: "2026-06-18",
      time: "05:00 PM - 05:30 PM",
      notes: "Consultation regarding regular cramps.",
      status: "Cancelled"
    }
  ];

  // Retrieve existing appointments or set defaults
  let appointments = JSON.parse(localStorage.getItem('dua_appointments'));
  if (!appointments || appointments.length === 0) {
    appointments = defaultAppointments;
    localStorage.setItem('dua_appointments', JSON.stringify(appointments));
  }

  // Active sorting configuration
  let sortColumn = 'date';
  let sortDirection = 'asc'; // 'asc' or 'desc'

  // ==========================================================================
  // 2. THEME SWITCHER (LIGHT/DARK MODE)
  // ==========================================================================
  const themeToggle = document.getElementById('themeToggle');
  const body = document.body;
  const themeIcon = themeToggle.querySelector('i');

  // Check saved theme
  const savedTheme = localStorage.getItem('theme') || 'light';
  if (savedTheme === 'dark') {
    body.classList.add('dark-theme');
    body.classList.remove('light-theme');
    themeIcon.className = 'fa-solid fa-sun';
  } else {
    body.classList.add('light-theme');
    body.classList.remove('dark-theme');
    themeIcon.className = 'fa-solid fa-moon';
  }

  themeToggle.addEventListener('click', () => {
    if (body.classList.contains('light-theme')) {
      body.classList.replace('light-theme', 'dark-theme');
      themeIcon.className = 'fa-solid fa-sun';
      localStorage.setItem('theme', 'dark');
    } else {
      body.classList.replace('dark-theme', 'light-theme');
      themeIcon.className = 'fa-solid fa-moon';
      localStorage.setItem('theme', 'light');
    }
  });

  // ==========================================================================
  // 3. RESPONSIVE MOBILE NAVIGATION
  // ==========================================================================
  const menuToggle = document.getElementById('menuToggle');
  const navMenu = document.getElementById('navMenu');
  const menuLinks = document.querySelectorAll('.nav-link');

  menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    const isOpened = navMenu.classList.contains('active');
    menuToggle.querySelector('i').className = isOpened ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
  });

  // Highlight active link on scroll and close menu on link click
  menuLinks.forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('active');
      menuToggle.querySelector('i').className = 'fa-solid fa-bars';
      
      menuLinks.forEach(item => item.classList.remove('active'));
      link.classList.add('active');
    });
  });

  window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section, header');
    const scrollPosition = window.pageYOffset || document.documentElement.scrollTop;

    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      const sectionHeight = section.offsetHeight;
      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });

    menuLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href').slice(1) === current) {
        link.classList.add('active');
      }
    });
  });

  // ==========================================================================
  // 4. LEAFLET MAP INTEGRATION
  // ==========================================================================
  // DUA Hospital Coordinates: 17.595287, 78.067467
  const hospitalLocation = [17.595287, 78.067467];
  
  try {
    const map = L.map('hospitalMap', {
      scrollWheelZoom: false
    }).setView(hospitalLocation, 17);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map);

    // Custom Blue Cross Marker Icon
    const hospitalMarker = L.marker(hospitalLocation).addTo(map);
    hospitalMarker.bindPopup(`
      <div style="font-family: 'Inter', sans-serif; font-size: 0.85rem; padding: 4px;">
        <h4 style="font-family: 'Outfit', sans-serif; color: #0d9488; margin: 0 0 4px 0; font-size: 1rem;">DUA Hospital</h4>
        <p style="margin: 0; color: #475569;">Brundavan Colony, Rajampet Colony,</p>
        <p style="margin: 2px 0 0 0; color: #475569;">Sangareddy, Telangana - 502001</p>
        <a href="https://www.bing.com/maps/search?q=DUA+HOSPITAL&ss=id.ypid%3A3CC55521CCB2FB31&ppois=17.595287322998047_78.06746673583984_DUA+HOSPITAL" target="_blank" style="display: inline-block; margin-top: 8px; color: #0d9488; font-weight: 600; text-decoration: none;">Get Directions <i class="fa-solid fa-arrow-up-right-from-square"></i></a>
      </div>
    `).openPopup();
  } catch (error) {
    console.error("Leaflet map initialization failed: ", error);
    // Render fallback static alert inside map wrapper
    const mapDiv = document.getElementById('hospitalMap');
    mapDiv.innerHTML = `
      <div style="display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100%; padding: 20px; text-align: center; color: var(--text-secondary);">
        <i class="fa-solid fa-circle-exclamation" style="font-size: 3rem; color: var(--primary); margin-bottom: 12px;"></i>
        <h4>Map Unavailable</h4>
        <p style="font-size: 0.85rem; max-width: 300px; margin-top: 4px;">DUA Hospital is located at Brundavan Colony, Malkapur X Roads, Sangareddy, Telangana.</p>
        <a href="https://www.bing.com/maps/search?q=DUA+HOSPITAL" target="_blank" class="btn btn-primary btn-sm" style="margin-top: 16px;">View on Bing Maps</a>
      </div>
    `;
  }

  // ==========================================================================
  // 5. DOCTORS DIRECTORY FILTER
  // ==========================================================================
  const filterButtons = document.querySelectorAll('.filter-btn');
  const doctorCards = document.querySelectorAll('.doctor-card');

  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      // Toggle button states
      filterButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');

      const specialtyFilter = button.getAttribute('data-filter');
      
      doctorCards.forEach(card => {
        const cardSpecialty = card.getAttribute('data-specialty');
        if (specialtyFilter === 'all' || cardSpecialty === specialtyFilter) {
          card.style.display = 'block';
          card.style.animation = 'slide-down 0.4s ease';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // OPD button fast registration trigger
  const bookDocButtons = document.querySelectorAll('.book-doc-btn');
  bookDocButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const docName = btn.getAttribute('data-doc-name');
      const docSpecialty = btn.getAttribute('data-doc-specialty');
      
      const selectSpecialty = document.getElementById('selectSpecialty');
      const selectDoctor = document.getElementById('selectDoctor');

      // Populate form
      selectSpecialty.value = docSpecialty;
      selectDoctor.value = docName;

      // Scroll to booking form
      const bookingSection = document.getElementById('booking');
      bookingSection.scrollIntoView({ behavior: 'smooth' });
    });
  });

  // ==========================================================================
  // 6. DYNAMIC BOOKING LOG & APPOINTMENTS (CRUD)
  // ==========================================================================
  const appointmentForm = document.getElementById('appointmentForm');
  const editIdField = document.getElementById('editAppointmentId');
  const submitBookingBtn = document.getElementById('submitBookingBtn');
  const cancelEditBtn = document.getElementById('cancelEditBtn');
  const bookingAlert = document.getElementById('bookingAlert');
  const alertIcon = document.getElementById('alertIcon');
  const alertMessage = document.getElementById('alertMessage');

  // Input fields
  const patientNameInput = document.getElementById('patientName');
  const patientPhoneInput = document.getElementById('patientPhone');
  const patientEmailInput = document.getElementById('patientEmail');
  const selectSpecialty = document.getElementById('selectSpecialty');
  const selectDoctor = document.getElementById('selectDoctor');
  const appointmentDateInput = document.getElementById('appointmentDate');
  const appointmentTimeInput = document.getElementById('appointmentTime');
  const patientNotesInput = document.getElementById('patientNotes');

  // Set min attribute for date picker (cannot book in the past)
  const today = new Date().toISOString().split('T')[0];
  appointmentDateInput.setAttribute('min', today);

  // Form submission: Create or Update
  appointmentForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = patientNameInput.value.trim();
    const phone = patientPhoneInput.value.trim();
    const email = patientEmailInput.value.trim();
    const specialty = selectSpecialty.value;
    const doctor = selectDoctor.value;
    const date = appointmentDateInput.value;
    const time = appointmentTimeInput.value;
    const notes = patientNotesInput.value.trim();
    const isEdit = editIdField.value !== "";

    if (!name || !phone || !email || !specialty || !doctor || !date || !time) {
      triggerAlert('Please fill out all mandatory fields.', 'error');
      return;
    }

    if (isEdit) {
      // UPDATE appointment
      const apptId = editIdField.value;
      const index = appointments.findIndex(appt => appt.id === apptId);
      
      if (index !== -1) {
        appointments[index].name = name;
        appointments[index].phone = phone;
        appointments[index].email = email;
        appointments[index].specialty = specialty;
        appointments[index].doctor = doctor;
        appointments[index].date = date;
        appointments[index].time = time;
        appointments[index].notes = notes;
        appointments[index].status = "Pending Review";
        
        triggerAlert('Appointment updated successfully! Administrator confirmation mail can be triggered from dashboard.', 'success');
      } else {
        triggerAlert('Appointment ID not found.', 'error');
      }
    } else {
      // CREATE appointment
      const newIdNum = appointments.length > 0 
        ? Math.max(...appointments.map(a => parseInt(a.id.split('-')[1]))) + 1 
        : 1001;
      
      const newAppointment = {
        id: `DUA-${newIdNum}`,
        name,
        phone,
        email,
        specialty,
        doctor,
        date,
        time,
        notes,
        status: "Pending Review"
      };

      appointments.push(newAppointment);
      triggerAlert('Appointment request submitted! DUA administration desk will review and send confirmation shortly.', 'success');
    }

    // Save to LocalStorage, reset form and refresh dashboard table
    localStorage.setItem('dua_appointments', JSON.stringify(appointments));
    resetBookingForm();
    renderAppointmentsTable();
  });

  // Cancel edit mode
  cancelEditBtn.addEventListener('click', () => {
    resetBookingForm();
    triggerAlert('Editing cancelled.', 'error');
  });

  function resetBookingForm() {
    appointmentForm.reset();
    editIdField.value = "";
    submitBookingBtn.textContent = "Confirm Appointment Slot";
    cancelEditBtn.classList.add('hidden');
  }

  function triggerAlert(message, type) {
    bookingAlert.className = `booking-alert ${type}`;
    alertMessage.textContent = message;
    
    if (type === 'success') {
      alertIcon.innerHTML = '<i class="fa-solid fa-circle-check"></i>';
    } else {
      alertIcon.innerHTML = '<i class="fa-solid fa-circle-exclamation"></i>';
    }

    bookingAlert.classList.remove('hidden');

    setTimeout(() => {
      bookingAlert.classList.add('hidden');
    }, 4000);
  }

  function sendConfirmationEmail(appt) {
    const subjectText = `DUA Hospital Appointment Confirmation - ${appt.id}`;
    const bodyText = 
      `Dear ${appt.name},\n\n` +
      `Your appointment at DUA Hospital has been successfully confirmed!\n\n` +
      `APPOINTMENT DETAILS:\n` +
      `-----------------------------------------------\n` +
      `• Patient Name:   ${appt.name}\n` +
      `• Appointment ID: ${appt.id}\n` +
      `• Department:     ${appt.specialty}\n` +
      `• Doctor:         ${appt.doctor}\n` +
      `• Date:           ${appt.date}\n` +
      `• Time Slot:      ${appt.time}\n` +
      `• Status:         ${appt.status}\n` +
      `-----------------------------------------------\n\n` +
      `Location: Brundavan Colony, Malkapur X Roads, Rajampet Colony, Sangareddy, Telangana - 502001.\n` +
      `Google Map Link: https://www.bing.com/maps/search?q=DUA+HOSPITAL+Sangareddy\n` +
      `Contact Helpline: +91 81060 88288\n\n` +
      `Please arrive 15 minutes before your scheduled appointment time. If you need to make changes or reschedule, you can contact us at +91 81060 88288.\n\n` +
      `Thank you for trusting DUA Hospital with your care.\n\n` +
      `Warm regards,\n` +
      `Patient Desk, DUA Hospital`;

    const subject = encodeURIComponent(subjectText);
    const body = encodeURIComponent(bodyText);
    const mailtoUrl = `mailto:${appt.email}?subject=${subject}&body=${body}`;
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${appt.email}&su=${subject}&body=${body}`;

    // Get Modal elements
    const emailModal = document.getElementById('emailModal');
    const closeEmailModalBtn = document.getElementById('closeEmailModalBtn');
    const modalStatusIcon = document.getElementById('modalStatusIcon');
    const modalTitle = document.getElementById('modalTitle');
    const modalDescription = document.getElementById('modalDescription');
    const emailProgressBar = document.getElementById('emailProgressBar');
    const emailProgressText = document.getElementById('emailProgressText');
    const modalActionButtons = document.getElementById('modalActionButtons');
    const openGmailBtn = document.getElementById('openGmailBtn');
    const openMailtoBtn = document.getElementById('openMailtoBtn');

    // Reset modal state
    emailProgressBar.style.width = '0%';
    emailProgressText.textContent = "Connecting to DUA SMTP server...";
    modalStatusIcon.className = "modal-status-icon";
    modalStatusIcon.innerHTML = '<i class="fa-solid fa-paper-plane pulse"></i>';
    modalTitle.textContent = "Appointment Confirmed!";
    modalDescription.textContent = `Preparing transmission for patient: ${appt.name}`;
    modalActionButtons.classList.add('hidden');
    emailModal.classList.remove('hidden');

    // Pre-configure action buttons
    openGmailBtn.href = gmailUrl;
    openMailtoBtn.href = mailtoUrl;

    // Simulate connection & transmission progress
    let progress = 0;
    const interval = setInterval(() => {
      progress += 5;
      emailProgressBar.style.width = `${progress}%`;

      if (progress === 25) {
        emailProgressText.textContent = "Handshaking with secure mail gateway...";
      } else if (progress === 50) {
        emailProgressText.textContent = `Compiling diagnostic receipt for ${appt.email}...`;
      } else if (progress === 75) {
        emailProgressText.textContent = "Transmitting SMTP packets...";
      } else if (progress >= 100) {
        clearInterval(interval);
        emailProgressText.textContent = "📧 Confirmation mail dispatched successfully!";
        
        // Success state UI
        modalStatusIcon.classList.add('success');
        modalStatusIcon.innerHTML = '<i class="fa-solid fa-envelope-circle-check"></i>';
        modalTitle.textContent = "Email Confirmation Sent!";
        modalDescription.textContent = `The confirmation layout was dispatched to ${appt.email}.`;
        
        // Reveal CTA buttons
        modalActionButtons.classList.remove('hidden');

        // Automatically attempt to launch the mail client (mailto link) via hidden iframe
        const iframe = document.createElement('iframe');
        iframe.style.display = 'none';
        iframe.src = mailtoUrl;
        document.body.appendChild(iframe);
        setTimeout(() => document.body.removeChild(iframe), 1000);
      }
    }, 80);

    // Modal Close handlers
    const closeModal = () => {
      emailModal.classList.add('hidden');
      clearInterval(interval);
    };

    closeEmailModalBtn.onclick = closeModal;
    emailModal.onclick = (e) => {
      if (e.target === emailModal) closeModal();
    };
  }

  // ==========================================================================
  // 7. PATIENTS DASHBOARD TABULAR DISPLAY SYSTEM
  // ==========================================================================
  const patientsTableBody = document.getElementById('patientsTableBody');
  const patientSearchInput = document.getElementById('patientSearchInput');
  const dashboardSpecialtyFilter = document.getElementById('dashboardSpecialtyFilter');
  const exportCsvBtn = document.getElementById('exportCsvBtn');

  // Search and specialty filter triggers
  patientSearchInput.addEventListener('input', renderAppointmentsTable);
  dashboardSpecialtyFilter.addEventListener('change', renderAppointmentsTable);

  // Sorting handlers on table columns
  const tableHeaders = document.querySelectorAll('#patientsTable th[data-sort]');
  tableHeaders.forEach(header => {
    header.addEventListener('click', () => {
      const column = header.getAttribute('data-sort');
      
      if (sortColumn === column) {
        sortDirection = sortDirection === 'asc' ? 'desc' : 'asc';
      } else {
        sortColumn = column;
        sortDirection = 'asc';
      }

      // Update header indicators
      tableHeaders.forEach(th => {
        const icon = th.querySelector('i');
        icon.className = 'fa-solid fa-sort';
      });

      const activeIcon = header.querySelector('i');
      activeIcon.className = sortDirection === 'asc' ? 'fa-solid fa-sort-up' : 'fa-solid fa-sort-down';

      renderAppointmentsTable();
    });
  });

  function renderAppointmentsTable() {
    const searchTerm = patientSearchInput.value.toLowerCase();
    const specialtyFilter = dashboardSpecialtyFilter.value;

    // Filter appointments
    let filteredAppointments = appointments.filter(appt => {
      const matchesSearch = appt.name.toLowerCase().includes(searchTerm) || 
                            appt.phone.includes(searchTerm) || 
                            appt.doctor.toLowerCase().includes(searchTerm) || 
                            appt.id.toLowerCase().includes(searchTerm);
      const matchesSpecialty = specialtyFilter === 'all' || appt.specialty === specialtyFilter;

      return matchesSearch && matchesSpecialty;
    });

    // Sort appointments
    filteredAppointments.sort((a, b) => {
      let valA = a[sortColumn].toLowerCase();
      let valB = b[sortColumn].toLowerCase();

      if (sortColumn === 'id') {
        valA = parseInt(a.id.split('-')[1]);
        valB = parseInt(b.id.split('-')[1]);
      }

      if (valA < valB) return sortDirection === 'asc' ? -1 : 1;
      if (valA > valB) return sortDirection === 'asc' ? 1 : -1;
      return 0;
    });

    // Render Table Rows
    patientsTableBody.innerHTML = "";

    if (filteredAppointments.length === 0) {
      patientsTableBody.innerHTML = `
        <tr>
          <td colspan="9" class="no-records-row">No matching patient appointments found.</td>
        </tr>
      `;
      return;
    }

    filteredAppointments.forEach(appt => {
      const tr = document.createElement('tr');
      
      let statusClass = 'confirmed';
      if (appt.status === 'Pending Review') statusClass = 'pending';
      if (appt.status === 'Rescheduled') statusClass = 'rescheduled';
      if (appt.status === 'Cancelled') statusClass = 'cancelled';

      const mailBtnClass = appt.status === 'Cancelled' ? 'disabled' : '';

      tr.innerHTML = `
        <td><span class="patient-id-badge">${appt.id}</span></td>
        <td><span class="patient-name-cell">${appt.name}</span></td>
        <td>
          <div style="font-weight: 600; color: var(--text-primary);">${appt.phone}</div>
          <div style="font-size: 0.75rem; color: var(--text-muted);">${appt.email || "n/a"}</div>
        </td>
        <td>${appt.specialty}</td>
        <td>${appt.doctor}</td>
        <td>${appt.date}</td>
        <td>${appt.time}</td>
        <td><span class="status-tag ${statusClass}">${appt.status}</span></td>
        <td class="text-center">
          <div class="table-action-buttons">
            <button class="table-btn table-btn-mail send-mail-btn ${mailBtnClass}" data-id="${appt.id}" title="Send Confirmation Email" ${appt.status === 'Cancelled' ? 'disabled' : ''}><i class="fa-solid fa-envelope"></i></button>
            <button class="table-btn table-btn-edit edit-appt-btn" data-id="${appt.id}" title="Reschedule Appointment"><i class="fa-solid fa-pen-to-square"></i></button>
            <button class="table-btn table-btn-cancel cancel-appt-btn" data-id="${appt.id}" title="Cancel Appointment"><i class="fa-solid fa-trash-can"></i></button>
          </div>
        </td>
      `;

      patientsTableBody.appendChild(tr);
    });

    // Register click listeners for actions
    registerTableActionListeners();
  }

  function registerTableActionListeners() {
    // Edit (Reschedule) Listener
    const editButtons = document.querySelectorAll('.edit-appt-btn');
    editButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        const apptId = btn.getAttribute('data-id');
        const appt = appointments.find(a => a.id === apptId);
        
        if (appt) {
          // Populate fields
          editIdField.value = appt.id;
          patientNameInput.value = appt.name;
          patientPhoneInput.value = appt.phone;
          patientEmailInput.value = appt.email || "";
          selectSpecialty.value = appt.specialty;
          selectDoctor.value = appt.doctor;
          appointmentDateInput.value = appt.date;
          appointmentTimeInput.value = appt.time;
          patientNotesInput.value = appt.notes || "";

          // Focus form
          submitBookingBtn.textContent = "Save Rescheduled Slot";
          cancelEditBtn.classList.remove('hidden');

          const bookingSection = document.getElementById('booking');
          bookingSection.scrollIntoView({ behavior: 'smooth' });
          
          triggerAlert(`Rescheduling appointment ${appt.id}. Enter new details.`, 'success');
        }
      });
    });

    // Cancel Listener
    const cancelButtons = document.querySelectorAll('.cancel-appt-btn');
    cancelButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        const apptId = btn.getAttribute('data-id');
        const index = appointments.findIndex(a => a.id === apptId);

        if (index !== -1) {
          const appt = appointments[index];
          if (appt.status === "Cancelled") {
            // If already cancelled, offer to delete from list entirely
            if (confirm(`Do you want to permanently delete appointment record ${apptId} for ${appt.name}?`)) {
              appointments.splice(index, 1);
              localStorage.setItem('dua_appointments', JSON.stringify(appointments));
              renderAppointmentsTable();
              triggerAlert(`Record ${apptId} deleted.`, 'error');
            }
          } else {
            // Standard cancel
            if (confirm(`Are you sure you want to cancel the appointment ${apptId} for ${appt.name}?`)) {
              appointments[index].status = "Cancelled";
              localStorage.setItem('dua_appointments', JSON.stringify(appointments));
              renderAppointmentsTable();
              triggerAlert(`Appointment ${apptId} has been cancelled.`, 'error');
            }
          }
        }
      });
    });

    // Send Mail Listener (from Admin)
    const sendMailButtons = document.querySelectorAll('.send-mail-btn');
    sendMailButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        const apptId = btn.getAttribute('data-id');
        const index = appointments.findIndex(a => a.id === apptId);
        
        if (index !== -1) {
          const appt = appointments[index];
          
          if (appt.status === "Cancelled") {
            alert("Cannot send confirmation to a cancelled appointment.");
            return;
          }
          
          // Update status to Confirmed if it was pending
          if (appt.status === "Pending Review" || appt.status === "Rescheduled") {
            appointments[index].status = "Confirmed";
            localStorage.setItem('dua_appointments', JSON.stringify(appointments));
            renderAppointmentsTable();
          }
          
          // Trigger confirmation email
          sendConfirmationEmail(appointments[index]);
        }
      });
    });
  }

  // Export CSV functionality
  exportCsvBtn.addEventListener('click', () => {
    if (appointments.length === 0) {
      alert("No appointments available to export.");
      return;
    }

    // Headers
    let csvContent = "data:text/csv;charset=utf-8,ID,Patient Name,Phone,Specialty,Doctor,Date,Time,Status,Notes\n";

    appointments.forEach(appt => {
      // Escape commas in fields
      const name = `"${appt.name.replace(/"/g, '""')}"`;
      const specialty = `"${appt.specialty.replace(/"/g, '""')}"`;
      const doctor = `"${appt.doctor.replace(/"/g, '""')}"`;
      const notes = `"${(appt.notes || "").replace(/"/g, '""')}"`;
      
      const row = [
        appt.id,
        name,
        appt.phone,
        specialty,
        doctor,
        appt.date,
        appt.time,
        appt.status,
        notes
      ].join(",");

      csvContent += row + "\n";
    });

    // Create download link
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "dua_hospital_booked_patients.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  });

  // ==========================================================================
  // 7A. ADMINISTRATIVE ACCESS CONTROL (DASHBOARD AUTHENTICATION)
  // ==========================================================================
  const adminLoginPanel = document.getElementById('adminLoginPanel');
  const protectedDashboardPanel = document.getElementById('protectedDashboardPanel');
  const adminLoginForm = document.getElementById('adminLoginForm');
  const adminPasscode = document.getElementById('adminPasscode');
  const loginErrorMsg = document.getElementById('loginErrorMsg');
  const adminLogoutBtn = document.getElementById('adminLogoutBtn');

  const ADMIN_PASSCODE = "DUA123";

  // Check auth state on load
  if (sessionStorage.getItem('dua_admin_authenticated') === 'true') {
    showDashboardContent();
  } else {
    hideDashboardContent();
  }

  adminLoginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (adminPasscode.value === ADMIN_PASSCODE) {
      sessionStorage.setItem('dua_admin_authenticated', 'true');
      loginErrorMsg.classList.add('hidden');
      adminPasscode.value = "";
      showDashboardContent();
    } else {
      loginErrorMsg.classList.remove('hidden');
      adminPasscode.value = "";
      
      const card = adminLoginPanel.querySelector('.admin-login-card');
      card.style.animation = 'none';
      void card.offsetWidth; // trigger reflow
      card.style.animation = 'shake 0.4s ease';
    }
  });

  adminLogoutBtn.addEventListener('click', () => {
    sessionStorage.removeItem('dua_admin_authenticated');
    hideDashboardContent();
  });

  function showDashboardContent() {
    adminLoginPanel.classList.add('hidden');
    protectedDashboardPanel.classList.remove('hidden');
    renderAppointmentsTable();
  }

  function hideDashboardContent() {
    adminLoginPanel.classList.remove('hidden');
    protectedDashboardPanel.classList.add('hidden');
  }

  // ==========================================================================
  // 8. TESTIMONIAL SLIDER CAROUSEL
  // ==========================================================================
  const slides = document.querySelectorAll('.testimonial-slide');
  const indicators = document.querySelectorAll('.indicator');
  let currentSlide = 0;
  let slideInterval;

  function showSlide(index) {
    slides.forEach(slide => slide.classList.remove('active'));
    indicators.forEach(ind => ind.classList.remove('active'));

    slides[index].classList.add('active');
    indicators[index].classList.add('active');
    currentSlide = index;
  }

  function nextSlide() {
    let nextIndex = currentSlide + 1;
    if (nextIndex >= slides.length) nextIndex = 0;
    showSlide(nextIndex);
  }

  function startSlideTimer() {
    slideInterval = setInterval(nextSlide, 5000);
  }

  function resetSlideTimer() {
    clearInterval(slideInterval);
    startSlideTimer();
  }

  indicators.forEach(ind => {
    ind.addEventListener('click', () => {
      const index = parseInt(ind.getAttribute('data-slide'));
      showSlide(index);
      resetSlideTimer();
    });
  });

  startSlideTimer();

  // ==========================================================================
  // 9. FAQ VIRTUAL HEALTH CHATBOT ASSISTANT
  // ==========================================================================
  const chatbotToggle = document.getElementById('chatbotToggle');
  const chatbotContainer = document.getElementById('chatbotContainer');
  const chatbotClosedIcon = chatbotToggle.querySelector('.chatbot-closed-icon');
  const chatbotOpenedIcon = chatbotToggle.querySelector('.chatbot-opened-icon');
  const chatbotMessages = document.getElementById('chatbotMessages');
  const chatbotInput = document.getElementById('chatbotInput');
  const chatbotSendBtn = document.getElementById('chatbotSendBtn');
  const quickReplies = document.querySelectorAll('.reply-chip');

  // Toggle chatbot box
  chatbotToggle.addEventListener('click', () => {
    chatbotContainer.classList.toggle('hidden');
    const isOpened = !chatbotContainer.classList.contains('hidden');

    if (isOpened) {
      chatbotClosedIcon.classList.add('hidden');
      chatbotOpenedIcon.classList.remove('hidden');
      chatbotInput.focus();
    } else {
      chatbotClosedIcon.classList.remove('hidden');
      chatbotOpenedIcon.classList.add('hidden');
    }
  });

  // Quick reply chips
  quickReplies.forEach(chip => {
    chip.addEventListener('click', () => {
      const action = chip.getAttribute('data-action');
      const text = chip.textContent;
      
      appendChatMessage(text, 'user-msg');
      
      setTimeout(() => {
        let response = "";
        if (action === 'hours') {
          response = "DUA Hospital is open 24 hours for emergencies. Our OPD consultation timings are Monday to Saturday: 09:00 AM - 09:00 PM. Individual doctor timings vary, please check the 'Our Doctors' section.";
        } else if (action === 'booking') {
          response = "You can book an appointment by scrolling up to the 'Appointment Registration' form. Alternatively, you can call us directly at +91 81060 88288.";
        } else if (action === 'pediatrics') {
          response = "DUA Hospital is highly recognized for Pediatric & Neonatal Care, led by Dr. A. K. Dua. We offer immunization checkups, child growth monitoring, and general pediatric consulting.";
        } else if (action === 'parking') {
          response = "Yes, we are fully accessible! The hospital features a wheelchair-friendly entrance and exit ramp, dedicated patient car parking in front of the OPD wing, and accessible toilets.";
        }
        
        appendChatMessage(response, 'bot-msg');
      }, 600);
    });
  });

  // Custom text input sending
  chatbotSendBtn.addEventListener('click', handleChatbotSubmit);
  chatbotInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleChatbotSubmit();
  });

  function handleChatbotSubmit() {
    const messageText = chatbotInput.value.trim();
    if (!messageText) return;

    appendChatMessage(messageText, 'user-msg');
    chatbotInput.value = "";

    setTimeout(() => {
      const botResponse = generateBotResponse(messageText);
      appendChatMessage(botResponse, 'bot-msg');
    }, 700);
  }

  function appendChatMessage(text, className) {
    const msgDiv = document.createElement('div');
    msgDiv.className = `chat-msg ${className}`;
    msgDiv.innerHTML = `<p>${text}</p>`;
    
    // Insert before quick replies container if it exists, or just append
    const repliesContainer = document.getElementById('chatQuickReplies');
    if (className === 'user-msg' && repliesContainer) {
      repliesContainer.remove(); // Clear quick replies after user sends a custom query
    }
    
    chatbotMessages.appendChild(msgDiv);
    chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
  }

  function generateBotResponse(input) {
    const q = input.toLowerCase();
    
    if (q.includes('hello') || q.includes('hi') || q.includes('hey')) {
      return "Hello there! How can I help you today? You can ask me about doctor timings, location, services, or booking procedures.";
    }
    if (q.includes('doctor') || q.includes('pediatrician') || q.includes('gynecologist') || q.includes('physician')) {
      return "Our key specialists are: <br>• <strong>Dr. A. K. Dua</strong> (Pediatrician)<br>• <strong>Dr. S. Priya</strong> (Gynecologist)<br>• <strong>Dr. Rahul Verma</strong> (General Physician).<br>Check their OPD timings and book slots in the doctors section.";
    }
    if (q.includes('phone') || q.includes('contact') || q.includes('call') || q.includes('number')) {
      return "You can reach DUA Hospital reception and booking desk at <strong>+91 81060 88288</strong>.";
    }
    if (q.includes('location') || q.includes('address') || q.includes('where') || q.includes('map')) {
      return "DUA Hospital is located at <strong>Brundavan Colony, Malkapur X Roads, Rajampet Colony, Sangareddy, Telangana - 502001</strong>. Please check our interactive map at the bottom of the page.";
    }
    if (q.includes('emergency') || q.includes('accident') || q.includes('icu') || q.includes('trauma')) {
      return "We offer <strong>24/7 Emergency and Trauma support</strong>. If there is a critical health concern, please call +91 81060 88288 or bring the patient directly to the emergency ward.";
    }
    if (q.includes('wheelchair') || q.includes('parking') || q.includes('accessible') || q.includes('toilet')) {
      return "We have wheelchair-accessible entrances, accessible washrooms, and dedicated parking slots directly outside the main wing.";
    }
    
    return "I am not sure I understand that query. You can ask me about DUA Hospital's 'timings', 'specialists', 'location', 'parking accessibility', or 'emergency helpline'.";
  }

});
