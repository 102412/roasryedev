(() => {
  const services={exterior:{name:'Outside refresh',price:79},interior:{name:'Inside reset',price:119},complete:{name:'The full detail',price:179}}
  const sizes={car:{name:'Car / small crossover',price:0},suv:{name:'SUV / minivan',price:25},truck:{name:'Truck / large SUV',price:35}}
  const extras={pet:{name:'Pet hair removal',price:30},seats:{name:'Seat shampoo',price:35},wax:{name:'Spray wax protection',price:25},headlights:{name:'Headlight restoration',price:40}}
  const form=document.querySelector('#wash-form'),steps=[...document.querySelectorAll('.step')],back=document.querySelector('#back'),next=document.querySelector('#next'),finish=document.querySelector('#finish'),error=document.querySelector('#form-error'),lines=document.querySelector('#estimate-lines'),total=document.querySelector('#total')
  let current=0
  const money=value=>new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:2}).format(value)
  const get=name=>form.elements.namedItem(name)?.value || ''
  const date=form.elements.namedItem('date'),now=new Date(),localDate=new Date(now.getTime()-now.getTimezoneOffset()*60000).toISOString().slice(0,10);date.min=localDate
  function getEstimate(){
    const selected=[];let sum=0
    const service=services[get('service')];if(service){selected.push([service.name,service.price]);sum+=service.price}else selected.push(['Choose a service',null])
    const size=sizes[get('size')];if(size){selected.push([size.name,size.price]);sum+=size.price}
    form.querySelectorAll('[name=extras]:checked').forEach(input=>{const item=extras[input.value];if(item){selected.push([item.name,item.price]);sum+=item.price}})
    const milesField=form.elements.namedItem('miles'),miles=Number(milesField.value)
    if(milesField.value!=='' && Number.isFinite(miles) && miles>=0){const charge=Math.round(Math.max(0,miles-25)*500)/100;selected.push([`Travel (${miles} mi one-way)`,charge]);sum+=charge}
    return {selected,sum:Math.round(sum*100)/100}
  }
  const toggle=document.querySelector('#estimate-toggle');toggle.addEventListener('click',()=>{const open=toggle.getAttribute('aria-expanded')==='true';toggle.setAttribute('aria-expanded',String(!open));toggle.textContent=open?'View breakdown':'Hide breakdown';document.querySelector('.estimate').classList.toggle('expanded',!open)})
  function updateEstimate(){const data=getEstimate();lines.replaceChildren();data.selected.forEach(([label,value])=>{const row=document.createElement('div');row.className='estimate-line';const name=document.createElement('span'),price=document.createElement('b');name.textContent=label;price.textContent=value===null?'—':value===0?'Included':money(value);row.append(name,price);lines.append(row)});total.textContent=money(data.sum)}
  function showStep(focus=true){steps.forEach((s,i)=>{s.hidden=i!==current});document.querySelector('#progress-text').textContent=`0${current+1} / 05`;document.querySelector('#progress-fill').style.width=`${(current+1)*20}%`;back.hidden=current===0;next.hidden=current===4;finish.hidden=current!==4;error.textContent='';if(focus){const h=steps[current].querySelector('h3');h.tabIndex=-1;h.focus({preventScroll:true});if(window.matchMedia('(max-width: 760px)').matches)document.querySelector('.builder-main').scrollIntoView({behavior:'smooth',block:'start'})}}
  function validStep(index){
    for(const field of steps[index].querySelectorAll('input,textarea,select')){
      if(field.type==='radio' || field.type==='checkbox')continue
      field.setCustomValidity(field.required && !field.value.trim() ? 'Please complete this field.' : '')
      if(!field.checkValidity()){current=index;showStep(false);field.reportValidity();return false}
    }
    if(index===0&&!get('service')){error.textContent='Choose a service to continue.';steps[0].querySelector('input').focus();return false}
    return true
  }
  form.addEventListener('input',updateEstimate);form.addEventListener('change',updateEstimate)
  next.addEventListener('click',()=>{if(validStep(current)){current++;showStep()}})
  back.addEventListener('click',()=>{if(current>0){current--;showStep()}})
  document.querySelectorAll('.offer[data-service]').forEach(button=>button.addEventListener('click',()=>{const input=form.querySelector(`[name=service][value="${button.dataset.service}"]`);input.checked=true;current=0;updateEstimate();showStep(false);document.querySelector('#builder').scrollIntoView({behavior:'smooth'})}))
  form.addEventListener('submit',event=>{event.preventDefault();for(let i=0;i<steps.length;i++)if(!validStep(i))return;const service=services[get('service')],estimate=getEstimate(),confirmation=document.querySelector('#confirmation');document.querySelector('#confirmation-details').textContent=`${service.name} · ${get('year')} ${get('make')} ${get('model')}\n${get('date')} · ${get('time')}\nEstimated total: ${money(estimate.sum)}`;form.hidden=true;confirmation.hidden=false;confirmation.focus()})
  document.querySelector('#restart').addEventListener('click',()=>{form.reset();current=0;document.querySelector('#confirmation').hidden=true;form.hidden=false;updateEstimate();showStep()})
  updateEstimate();showStep(false)
})()
