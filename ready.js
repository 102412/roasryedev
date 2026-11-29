(() => {
  // Render the real builder markup and stylesheet inside the phone-shaped preview.
  const phone = document.querySelector('.phone-screen')
  if (phone && document.querySelector('[data-view="home"]:not([hidden])')) {
    fetch('/demos/jjs-mobile-detailing/').then(response => { if (!response.ok) throw new Error(); return response.text() }).then(html => {
      const builder = new DOMParser().parseFromString(html, 'text/html').querySelector('.builder-shell')
      if (!builder) return
      const shadow = phone.attachShadow({mode:'open'})
      const css = document.createElement('link'); css.rel = 'stylesheet'; css.href = '/demos/jjs-mobile-detailing/detail.css'
      const fit = document.createElement('style'); fit.textContent = `:host{display:block;--ink:#111d23;--lime:#d1fa58;--muted:#66757a;--paper:#f1f3ef;font-family:Arial,sans-serif;color:#111d23}.builder-shell{display:flex!important;flex-direction:column-reverse!important;box-shadow:none!important}.builder-main{padding:14px!important}.estimate{position:static!important;padding:14px!important}.estimate h3,.estimate>p,.estimate-lines,.estimate-toggle{display:none!important}.estimate-heading .eyebrow{margin:0!important}.total{margin:8px 0 0!important}.total strong{font-size:28px!important}.builder-top{font-size:9px!important}.progress-track{margin:10px 0 14px!important}.step h3{font-size:23px!important}.step>p:not(.eyebrow){font-size:10px!important;margin:0 0 10px!important}.choice-list{gap:4px!important}.choice-list label{padding:7px!important;gap:5px!important;font-size:10px!important}.choice-list small{font-size:8px!important}.choice-list b{font-size:10px!important}.choice-list input{width:12px!important;height:12px!important}.wizard-actions{margin-top:10px!important}.wizard-actions .btn{min-height:32px!important;padding:7px 10px!important;font-size:10px!important}.step{animation:none!important}`
      builder.inert = true; shadow.append(css, fit, builder)
    }).catch(() => {})
  }
  const form = document.querySelector('#ready-form')
  const ready = new URLSearchParams(location.search).get('offer') === 'ready'
  if (!form || !ready) return
  document.body.classList.add('ready-contact')
  const existing = document.querySelector('#contact-form')
  existing.hidden = true
  form.hidden = false
  document.querySelector('.contact__intro h1').textContent = 'Start your $299 website.'
  document.querySelector('.contact__intro > p:not(.kicker)').textContent = 'Send one paragraph about your business and what you want customers to do. I’ll follow up using your phone number or email.'
  const field = form.elements.namedItem('contact'), status = document.querySelector('#ready-status'), button = form.querySelector('[type=submit]')
  form.addEventListener('submit', async event => {
    event.preventDefault()
    const contact = field.value.trim()
    const emailOK = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact)
    const phoneOK = /^[+()\d.\-\s]+$/.test(contact) && contact.replace(/\D/g,'').length >= 7
    field.setCustomValidity(emailOK || phoneOK ? '' : 'Enter a valid phone number or email address.')
    for (const name of ['business','message']) {const input = form.elements.namedItem(name);input.setCustomValidity(input.value.trim() ? '' : 'Please complete this field.')}
    if (!form.reportValidity()) return
    if (!formEndpoint || !web3FormsAccessKey) { status.textContent = 'The form is unavailable. Please call or text (502) 343-7977.'; return }
    const data = new FormData(form)
    data.set('access_key', web3FormsAccessKey)
    data.set('subject', 'New $299 Ready-to-Use Website inquiry')
    data.set('from_name', 'Roas Rye Development website')
    data.set(emailOK ? 'email' : 'phone', contact)
    button.disabled = true; button.textContent = 'Sending…'; status.textContent = ''
    try {
      const response = await fetch(formEndpoint, { method:'POST', body:data, headers:{Accept:'application/json'} })
      const result = await response.json()
      if (!response.ok || result.success !== true) throw new Error('Submission not accepted')
      form.reset(); status.textContent = 'Thanks! Your paragraph was sent. I’ll be in touch.'; status.className = 'form-message success'
    } catch {
      status.textContent = 'Could not send your paragraph. Your message is still here; try again or call or text (502) 343-7977.'; status.className = 'form-message error'
    } finally { button.disabled = false; button.textContent = 'Send my paragraph' }
  })
})()
