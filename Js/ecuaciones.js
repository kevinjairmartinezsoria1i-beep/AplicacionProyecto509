/* eslint-disable no-console */
document.addEventListener('DOMContentLoaded', () => {
  const formulas = {
    // key: {label, vars: [ {name, unit, label} ...], compute: function(varsObj) returning {value,work}}
    F_ma: {
      label: 'F = m · a',
      tex: 'F = m \\cdot a',
      vars: [
        {name:'F', label:'Fuerza', unit:'N'},
        {name:'m', label:'Masa', unit:'kg'},
        {name:'a', label:'Aceleración', unit:'m/s²'}
      ],
      solve(variable, values) {
        // values: {m,a,F}
        let v,work='';
        if (variable==='F') {
          v = values.m * values.a;
          work = `F = m·a = ${values.m}·${values.a} = ${v} N`;
        } else if (variable==='m') {
          v = values.F / values.a;
          work = `m = F/a = ${values.F}/${values.a} = ${v} kg`;
        } else { // a
          v = values.F / values.m;
          work = `a = F/m = ${values.F}/${values.m} = ${v} m/s²`;
        }
        return {value:v,work};
      }
    },

    v_dt: {
      label: 'v = d / t',
      tex:'v = \\dfrac{d}{t}',
      vars:[
        {name:'v',label:'Velocidad',unit:'m/s'},
        {name:'d',label:'Distancia',unit:'m'},
        {name:'t',label:'Tiempo',unit:'s'}
      ],
      solve(variable, values) {
        let v,work='';
        if(variable==='v'){
          v = values.d / values.t;
          work = `v = d/t = ${values.d}/${values.t} = ${v} m/s`;
        } else if(variable==='d'){
          v = values.v * values.t;
          work = `d = v·t = ${values.v}·${values.t} = ${v} m`;
        } else {
          v = values.d / values.v;
          work = `t = d/v = ${values.d}/${values.v} = ${v} s`;
        }
        return {value:v,work};
      }
    },

    Ek: {
      label: 'E_k = 1/2 · m · v²',
      tex:'E_k = \\tfrac{1}{2} m v^2',
      vars:[
        {name:'Ek',label:'Energía cinética',unit:'J'},
        {name:'m',label:'Masa',unit:'kg'},
        {name:'v',label:'Velocidad',unit:'m/s'}
      ],
      solve(variable, values) {
        let v,work='';
        if(variable==='Ek'){
          v = 0.5 * values.m * Math.pow(values.v,2);
          work = `E_k = 1/2 · m · v² = 0.5·${values.m}·${values.v}² = ${v} J`;
        } else if(variable==='m'){
          v = (2*values.Ek) / Math.pow(values.v,2);
          work = `m = 2E_k/v² = 2·${values.Ek}/${values.v}² = ${v} kg`;
        } else {
          v = Math.sqrt((2*values.Ek)/values.m);
          work = `v = sqrt(2E_k/m) = sqrt(2·${values.Ek}/${values.m}) = ${v} m/s`;
        }
        return {value:v,work};
      }
    },

    p_mv: {
      label: 'p = m · v',
      tex:'p = m\\cdot v',
      vars:[
        {name:'p',label:'Cantidad de movimiento',unit:'kg·m/s'},
        {name:'m',label:'Masa',unit:'kg'},
        {name:'v',label:'Velocidad',unit:'m/s'}
      ],
      solve(variable, values) {
        let v,work='';
        if(variable==='p'){
          v = values.m * values.v;
          work = `p = m·v = ${values.m}·${values.v} = ${v} kg·m/s`;
        } else if(variable==='m'){
          v = values.p / values.v;
          work = `m = p/v = ${values.p}/${values.v} = ${v} kg`;
        } else {
          v = values.p / values.m;
          work = `v = p/m = ${values.p}/${values.m} = ${v} m/s`;
        }
        return {value:v,work};
      }
    },

    W_Fd: {
      label: 'W = F · d',
      tex:'W = F\\cdot d',
      vars:[
        {name:'W',label:'Trabajo',unit:'J'},
        {name:'F',label:'Fuerza',unit:'N'},
        {name:'d',label:'Desplazamiento',unit:'m'}
      ],
      solve(variable, values) {
        let v,work='';
        if(variable==='W'){ v=values.F*values.d; work=`W=F·d=${values.F}·${values.d}=${v} J`; }
        else if(variable==='F'){ v=values.W/values.d; work=`F=W/d=${values.W}/${values.d}=${v} N`; }
        else { v=values.W/values.F; work=`d=W/F=${values.W}/${values.F}=${v} m`; }
        return {value:v,work};
      }
    },

    Q_mcdt: {
      label: 'Q = m · c · ΔT',
      tex:'Q = m\\cdot c\\cdot \\Delta T',
      vars:[
        {name:'Q',label:'Calor',unit:'J'},
        {name:'m',label:'Masa',unit:'kg'},
        {name:'c',label:'Calor específico',unit:'J/(kg·K)'},
        {name:'dT',label:'ΔT',unit:'K'}
      ],
      solve(variable, values) {
        let v,work='';
        if(variable==='Q'){
          v = values.m * values.c * values.dT;
          work = `Q = m·c·ΔT = ${values.m}·${values.c}·${values.dT} = ${v} J`;
        } else if(variable==='m'){
          v = values.Q / (values.c * values.dT);
          work = `m = Q/(c·ΔT) = ${values.Q}/(${values.c}·${values.dT}) = ${v} kg`;
        } else if(variable==='c'){
          v = values.Q / (values.m * values.dT);
          work = `c = Q/(m·ΔT) = ${values.Q}/(${values.m}·${values.dT}) = ${v} J/(kg·K)`;
        } else {
          v = values.Q / (values.m * values.c);
          work = `ΔT = Q/(m·c) = ${values.Q}/(${values.m}·${values.c}) = ${v} K`;
        }
        return {value:v,work};
      }
    }
  };

  // elements
  const formulaSelect = document.getElementById('formulaSelect');
  const unknownSelect = document.getElementById('unknownSelect');
  const inputsContainer = document.getElementById('inputsContainer');
  const calcBtn = document.getElementById('calcBtn');
  const clearBtn = document.getElementById('clearBtn');
  const resultRender = document.getElementById('resultRender');
  const workout = document.getElementById('workout');

  function populateUnknowns(formKey){
    unknownSelect.innerHTML = '';
    const vars = formulas[formKey].vars;
    vars.forEach(v=>{
      const opt = document.createElement('option');
      opt.value = v.name;
      opt.textContent = `${v.name} — ${v.label} (${v.unit})`;
      unknownSelect.appendChild(opt);
    });
  }

  function renderInputs(formKey){
    inputsContainer.innerHTML = '';
    const vars = formulas[formKey].vars;
    vars.forEach(v=>{
      const block = document.createElement('div');
      block.className = 'input-block';
      block.dataset.var = v.name;

      const label = document.createElement('label');
      label.textContent = `${v.label} (${v.unit})`;
      const input = document.createElement('input');
      input.type = 'number';
      input.step = 'any';
      input.className = 'value-input';
      input.dataset.var = v.name;
      input.placeholder = v.unit;

      block.appendChild(label);
      block.appendChild(input);
      inputsContainer.appendChild(block);
    });
  }

  function showOnlyKnowns(){
    // hide input for unknown variable
    const unknown = unknownSelect.value;
    document.querySelectorAll('.input-block').forEach(b=>{
      if (b.dataset.var === unknown){
        b.style.display = 'none';
      } else {
        b.style.display = 'flex';
      }
    });
  }

  // initial
  populateUnknowns(formulaSelect.value);
  renderInputs(formulaSelect.value);
  showOnlyKnowns();

  formulaSelect.addEventListener('change', e=>{
    const key = e.target.value;
    populateUnknowns(key);
    renderInputs(key);
    showOnlyKnowns();
    resultRender.innerHTML = '—';
    workout.textContent = '';
  });

  unknownSelect.addEventListener('change', ()=>{
    showOnlyKnowns();
  });

  clearBtn.addEventListener('click', ()=>{
    document.querySelectorAll('.value-input').forEach(i=>i.value='');
    resultRender.textContent = '—';
    workout.textContent = '';
  });

  calcBtn.addEventListener('click', ()=>{
    const formKey = formulaSelect.value;
    const unknown = unknownSelect.value;
    const formula = formulas[formKey];

    // collect inputs
    const vals = {};
    let ok = true;
    formula.vars.forEach(v=>{
      const el = document.querySelector(`.value-input[data-var="${v.name}"]`);
      if (!el) return;
      const raw = el.value.trim();
      if (v.name === unknown) return; // skip unknown
      if (raw === ''){
        ok = false;
        el.style.border = '1px solid ' + 'rgba(255,80,80,0.9)';
      } else {
        el.style.border = '';
        vals[v.name] = parseFloat(raw);
      }
    });

    if(!ok){
      alert('Por favor llena los valores conocidos (deja vacío la variable que quieres despejar).');
      return;
    }

    // For consistency: ensure required keys exist
    // For formulas with different variable names (e.g. Ek -> Ek vs E_k), we use the mapped names
    try {
      const res = formula.solve(unknown, vals);
      const rounded = (typeof res.value === 'number' && isFinite(res.value)) ? Number(res.value.toFixed(6)) : res.value;
      resultRender.innerHTML = `<div style="font-size:1.05rem"><strong>${unknown} = ${rounded}</strong></div>`;
      workout.textContent = res.work;
      // typeset math if present
      if (window.MathJax) {
        MathJax.typesetPromise && MathJax.typesetPromise();
      }
    } catch(err){
      console.error(err);
      alert('Error al calcular. Revisa los valores ingresados.');
    }
  });

  // Problems interactions (check + reveal)
  document.querySelectorAll('.problem').forEach(problem => {
    const checkBtn = problem.querySelector('.check');
    const revealBtn = problem.querySelector('.reveal');
    const ansInput = problem.querySelector('.ans');
    const solDiv = problem.querySelector('.solution');

    checkBtn.addEventListener('click', () => {
      const correct = parseFloat(ansInput.dataset.answer);
      const val = parseFloat(ansInput.value);
      if (isNaN(val)) {
        checkBtn.textContent = 'Introduce un número';
        setTimeout(()=>checkBtn.textContent = 'Comprobar',1000);
        return;
      }
      // allow small relative tolerance
      const tol = Math.max(1e-3, Math.abs(correct)*0.02); // 2% or small
      if (Math.abs(val - correct) <= tol) {
        checkBtn.textContent = '✔ Correcto';
        checkBtn.style.background = 'linear-gradient(90deg,#7bd389,#4bbf75)';
        setTimeout(()=>{ checkBtn.textContent='Comprobar'; checkBtn.style.background=''; },1400);
      } else {
        checkBtn.textContent = '✖ Incorrecto';
        checkBtn.style.background = 'linear-gradient(90deg,#ff8a80,#ff5252)';
        setTimeout(()=>{ checkBtn.textContent='Comprobar'; checkBtn.style.background=''; },1400);
      }
    });

    revealBtn.addEventListener('click', () => {
      solDiv.style.display = solDiv.style.display === 'block' ? 'none' : 'block';
      revealBtn.textContent = solDiv.style.display === 'block' ? 'Ocultar solución' : 'Mostrar solución';
    });
  });

});
