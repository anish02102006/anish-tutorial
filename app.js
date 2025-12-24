(() => {
  const metaApiBase = document.querySelector('meta[name="api-base-url"]')?.content;
  const storedApiBase = localStorage.getItem('ENGINOW_API_BASE');
  const configuredApiBase = window.API_BASE_URL;
  const API_BASE_URL = (metaApiBase || configuredApiBase || storedApiBase || 'http://localhost:4000').replace(/\/$/, '');

  const contactForm = document.querySelector('#contact-form');
  const statusBox = contactForm ? contactForm.querySelector('.form-status') : null;
  const submitButton = contactForm ? contactForm.querySelector('button[type="submit"]') : null;

  const setStatus = (type, message) => {
    if (!statusBox) return;
    statusBox.textContent = message;
    statusBox.className = `form-status ${type}`;
  };

  const validateContact = ({ name, email, phone, message }) => {
    const errors = [];
    if (!name || name.trim().length < 2) {
      errors.push('Name must be at least 2 characters.');
    }
    const emailRegex = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;
    if (!email || !emailRegex.test(email.trim())) {
      errors.push('Please provide a valid email.');
    }
    if (!message || message.trim().length < 10) {
      errors.push('Message must be at least 10 characters.');
    }
    if (phone && phone.trim() && !/^[0-9]{10,15}$/.test(phone.trim())) {
      errors.push('Phone number should be 10-15 digits.');
    }
    return errors;
  };

  const handleContactSubmit = async (event) => {
    event.preventDefault();
    if (!contactForm) return;

    const formData = {
      name: contactForm.name.value,
      email: contactForm.email.value,
      phone: contactForm.phone.value,
      message: contactForm.message.value,
    };

    const errors = validateContact(formData);
    if (errors.length) {
      setStatus('error', errors.join(' '));
      return;
    }

    try {
      submitButton.disabled = true;
      setStatus('info', 'Sending...');

      const response = await fetch(`${API_BASE_URL}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const result = await response.json();
      if (!response.ok || !result.success) {
        const message = result?.errors?.join(' ') || result?.message || 'Failed to send your message.';
        setStatus('error', message);
        return;
      }

      setStatus('success', result.message || 'Message submitted successfully!');
      contactForm.reset();
    } catch (error) {
      setStatus('error', 'Something went wrong. Please try again.');
    } finally {
      submitButton.disabled = false;
    }
  };

  if (contactForm) {
    contactForm.addEventListener('submit', handleContactSubmit);
  }

  // Admin dashboard: load submissions
  const submissionsTableBody = document.querySelector('#submissions-body');
  const emptyState = document.querySelector('#submissions-empty');
  const loadingState = document.querySelector('#submissions-loading');

  const renderRows = (submissions) => {
    if (!submissionsTableBody) return;
    submissionsTableBody.innerHTML = '';

    submissions.forEach((submission) => {
      const row = document.createElement('tr');
      row.innerHTML = `
        <td>${submission.name}</td>
        <td>${submission.email}</td>
        <td>${submission.phone || '—'}</td>
        <td>${submission.message}</td>
        <td>${new Date(submission.createdAt).toLocaleString()}</td>
      `;
      submissionsTableBody.appendChild(row);
    });
  };

  const fetchSubmissions = async () => {
    if (!submissionsTableBody) return;
    loadingState?.classList.remove('hidden');
    emptyState?.classList.add('hidden');
    submissionsTableBody.innerHTML = '';

    try {
      const response = await fetch(`${API_BASE_URL}/api/contact`);
      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || 'Unable to fetch submissions.');
      }

      const submissions = result.data || [];
      if (!submissions.length) {
        emptyState?.classList.remove('hidden');
        return;
      }

      renderRows(submissions);
    } catch (error) {
      emptyState?.classList.remove('hidden');
      if (emptyState) {
        emptyState.textContent = 'Unable to load submissions. Check API URL and network.';
      }
    } finally {
      loadingState?.classList.add('hidden');
    }
  };

  const refreshButton = document.querySelector('#refresh-submissions');
  if (refreshButton) {
    refreshButton.addEventListener('click', fetchSubmissions);
  }

  if (submissionsTableBody) {
    fetchSubmissions();
  }
})();

