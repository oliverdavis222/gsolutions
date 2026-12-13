/* Contact form: validation, optional POST to a form service, and an
   email-app fallback when no endpoint is configured. */
(function () {
  'use strict';
  var form = document.getElementById('contact-form');
  if (!form) return;

  var endpoint = form.getAttribute('data-endpoint') || '';
  var email = form.getAttribute('data-email') || '';
  form.noValidate = true;
  var statusEl = document.getElementById('form-status');
  var submitBtn = document.getElementById('form-submit');
  var success = document.getElementById('form-success');

  // Pre-select a service from ?service=<slug>
  try {
    var wanted = new URLSearchParams(window.location.search).get('service');
    if (wanted) {
      var box = form.querySelector('input[name="services"][data-slug="' + wanted.replace(/[^a-z0-9-]/gi, '') + '"]');
      if (box) {
        box.checked = true;
        var options = box.closest('.form-options');
        if (options) options.open = true;
      }
    }
  } catch (e) { /* ignore */ }

  var emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function setError(input, bad) {
    var field = input.closest('.field');
    if (!field) return;
    field.classList.toggle('has-error', bad);
    var err = document.getElementById(input.id + '-err');
    if (bad) {
      input.setAttribute('aria-invalid', 'true');
      if (err) input.setAttribute('aria-describedby', err.id);
    } else {
      input.removeAttribute('aria-invalid');
      if (err) input.removeAttribute('aria-describedby');
    }
  }

  function validate() {
    var firstBad = null;
    ['f-name', 'f-email', 'f-company', 'f-message', 'f-consent'].forEach(function (id) {
      var el = document.getElementById(id);
      if (!el) return;
      var bad;
      if (el.type === 'checkbox') bad = !el.checked;
      else if (el.type === 'email') bad = !emailRe.test(el.value.trim());
      else bad = !el.value.trim();
      setError(el, bad);
      if (bad && !firstBad) firstBad = el;
    });
    if (firstBad) firstBad.focus();
    return !firstBad;
  }

  form.addEventListener('input', function (e) {
    var t = e.target;
    if (t.closest && t.closest('.field.has-error')) {
      var ok = t.type === 'checkbox' ? t.checked : t.type === 'email' ? emailRe.test(t.value.trim()) : !!t.value.trim();
      if (ok) setError(t, false);
    }
  });
  form.addEventListener('change', function (e) {
    if (e.target.id === 'f-consent' && e.target.checked) setError(e.target, false);
  });

  function showStatus(kind, html) {
    statusEl.className = 'form-status is-visible form-status--' + kind;
    statusEl.innerHTML = html;
  }

  function collect() {
    var fd = new FormData(form);
    var services = fd.getAll('services');
    return {
      fd: fd,
      name: (fd.get('name') || '').toString().trim(),
      email: (fd.get('email') || '').toString().trim(),
      company: (fd.get('company') || '').toString().trim(),
      role: (fd.get('role') || '').toString().trim(),
      website: (fd.get('website') || '').toString().trim(),
      services: services.join(', '),
      budget: (fd.get('budget') || '').toString(),
      timeline: (fd.get('timeline') || '').toString(),
      message: (fd.get('message') || '').toString().trim(),
    };
  }

  function done() {
    form.hidden = true;
    success.hidden = false;
    success.focus();
  }

  var escapeHtml = function (s) {
    return s.replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; });
  };
  var mailLink = '<a class="text-link" href="mailto:' + escapeHtml(email) + '">' + escapeHtml(email) + '</a>';

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    statusEl.className = 'form-status';
    if (!validate()) return;

    var hp = form.querySelector('[name="_gotcha"]');
    if (hp && hp.value) { done(); return; } // bot

    var d = collect();

    if (!endpoint) {
      // No form service configured: open the visitor's email app, pre-filled.
      var details = [
        'Name: ' + d.name,
        'Email: ' + d.email,
        'Company: ' + d.company,
        d.role && 'Job title: ' + d.role,
        d.website && 'Website: ' + d.website,
        d.services && 'Interested in: ' + d.services,
        d.budget && 'Monthly budget: ' + d.budget,
        d.timeline && 'Timeline: ' + d.timeline,
      ].filter(Boolean);
      var body = details.join('\n') + '\n\n' + d.message;
      var subject = 'Enquiry from ' + d.name + (d.company ? ' (' + d.company + ')' : '');
      window.location.href = 'mailto:' + email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
      showStatus('info', 'Your email app should open with your message ready to send. If it does not, please email us directly at ' + mailLink + '.');
      return;
    }

    submitBtn.disabled = true;
    showStatus('info', 'Sending…');
    fetch(endpoint, { method: 'POST', body: d.fd, headers: { Accept: 'application/json' } })
      .then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        statusEl.className = 'form-status';
        done();
      })
      .catch(function () {
        submitBtn.disabled = false;
        showStatus('err', 'Sorry, your message could not be sent. Please try again, or email us directly at ' + mailLink + '.');
      });
  });
})();
