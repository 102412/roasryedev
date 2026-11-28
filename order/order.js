(() => {
  const packages = {
    Basic: { price: '$179.99 one-time build fee', hosting: ['Not decided yet', 'No hosting requested', 'Optional basic hosting — $10/month'] },
    Pro: { price: '$234.99 one-time build fee', hosting: ['Not decided yet', 'No hosting requested', 'Optional basic hosting — $10/month', 'Optional hosting with limited backend and database — $15/month'] },
    Advanced: { price: '$400 build fee + required $20/year for hosting and upkeep', hosting: ['Included hosting and upkeep — required $20/year'] },
  }
  let chosen
  try { chosen = sessionStorage.getItem('rr-order-package') } catch {}
  if (!Object.hasOwn(packages, chosen)) { location.replace('/services/'); return }
  const plan = packages[chosen]
  const form = document.querySelector('#order-form')
  const status = document.querySelector('#status')
  const steps = [...document.querySelectorAll('.step')]
  const next = document.querySelector('#next')
  const back = document.querySelector('#back')
  const submit = document.querySelector('#submit')
  const hosting = document.querySelector('#hosting')
  document.querySelector('#package-summary').innerHTML = `<strong>${chosen} package</strong><br>${plan.price}<br><a href="/services/">Change package</a>`
  if (chosen !== 'Advanced') hosting.add(new Option('Select a preference', ''))
  plan.hosting.forEach(value => hosting.add(new Option(value, value)))
  let step = 0
  const labels = {name:'Your name', business:'Business name', email:'Email', phone:'Phone', business_details:'Business and customers', service_area:'Service area', current_website:'Current website', customer_action:'Customer action', pages_features:'Pages and features', design_content:'Design and content', timing:'Preferred timing', hosting_preference:'Hosting preference'}
  function updateReview() {
    const review = document.querySelector('#review')
    review.replaceChildren()
    for (const [name, label] of Object.entries(labels)) {
      const field = form.elements.namedItem(name)
      if (!field.value.trim()) continue
      const row = document.createElement('p')
      const title = document.createElement('strong')
      title.textContent = label
      row.append(title, document.createTextNode(field.value))
      review.append(row)
    }
  }
  function showStep() {
    steps.forEach((el, i) => { el.hidden = i !== step })
    document.querySelector('#step-count').textContent = `0${step + 1} / 05`
    back.hidden = step === 0
    next.hidden = step === steps.length - 1
    submit.hidden = step !== steps.length - 1
    if (step === steps.length - 1) updateReview()
    const heading = steps[step].querySelector('h2')
    heading.tabIndex = -1
    heading.focus({preventScroll: true})
  }
  function validate(index) {
    for (const field of steps[index].querySelectorAll('input, textarea, select')) {
      if (field.required && typeof field.value === 'string' && !field.value.trim()) {
        field.setCustomValidity('Please complete this field.')
      } else field.setCustomValidity('')
      if (!field.checkValidity()) { if (!steps[index].hidden) field.reportValidity(); return false }
    }
    return true
  }
  next.addEventListener('click', () => { if (validate(step)) { step++; showStep() } })
  back.addEventListener('click', () => { if (step > 0) { step--; showStep() } })
  form.addEventListener('submit', async event => {
    event.preventDefault()
    for (let i = 0; i < steps.length; i++) {
      if (!validate(i)) { step = i; showStep(); steps[i].querySelector(':invalid')?.focus(); return }
    }
    const data = new FormData(form)
    data.set('package', chosen)
    data.set('package_pricing', plan.price)
    data.set('access_key', '__WEB3FORMS_ACCESS_KEY__')
    data.set('subject', `New ${chosen} website project request`)
    data.set('from_name', 'Roas Rye Development website')
    submit.disabled = true
    submit.textContent = 'Sending…'
    status.textContent = ''
    try {
      const response = await fetch('https://api.web3forms.com/submit', {method:'POST', body:data, headers:{Accept:'application/json'}})
      const result = await response.json()
      if (!response.ok || result.success !== true) throw new Error('Not accepted')
      form.hidden = true
      const complete = document.querySelector('#complete')
      complete.hidden = false
      complete.focus()
      try { sessionStorage.removeItem('rr-order-package') } catch {}
    } catch {
      status.textContent = 'Your request could not be sent. Please try again, or return to the contact page to call or text.'
    } finally {
      submit.disabled = false
      submit.textContent = 'Send project request →'
    }
  })
})()
