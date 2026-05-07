const form = document.getElementById('formularioRegistro');
const nombre = document.getElementById('nombre');
const correo = document.getElementById('correo');
const contrasena = document.getElementById('contrasena');
const toggleBtn = document.getElementById('togglePassword');
const mensajeExito = document.getElementById('mensajeExito');

const errorNombre = document.getElementById('error-nombre');
const errorCorreo = document.getElementById('error-correo');
const errorContrasena = document.getElementById('error-contrasena');

const reqLong = document.getElementById('req-longitud');
const reqMay = document.getElementById('req-mayuscula');
const reqNum = document.getElementById('req-numero');
const reqEsp = document.getElementById('req-especial');

const PAT = {
    correo: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    mayus: /[A-Z]/,
    num: /[0-9]/,
    esp: /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/,
    nombre: /^[a-záéíóúñ\s]+$/i
};

const MSG = {
    nombre: { vacio: 'El nombre es requerido', corto: 'Mínimo 3 caracteres', invalido: 'Solo letras y espacios' },
    correo: { vacio: 'El correo es requerido', invalido: 'Correo inválido' },
    pass: {
        vacio: 'La contraseña es requerida',
        long: 'Mínimo 8 caracteres',
        may: 'AL menos una mayúscula',
        num: 'Al menos un número',
        esp: 'Al menos un carácter especial'
    }
};

function validarNombre(val) {
    val = val.trim();
    if (!val) return {valido: false, msg: MSG.nombre.vacio};
    if (val.length < 3) return {valido: false, msg: MSG.nombre.corto};
    if (!PAT.nombre.test(val)) return {valido: false, msg: MSG.nombre.invalido};
    return {valido: true, msg: ''};
}

function validarCorreo(val) {
    val = val.trim();
    if (!val) return {valido: false, msg: MSG.correo.vacio};
    if (!PAT.correo.test(val)) return {valido: false, msg: MSG.correo.invalido};
    return {valido: true, msg: ''};
}

function validarPass(pass) {
    const r = {long: false, may: false, num: false, esp: false};
    if (!pass) return {valido: false, msg: MSG.pass.vacio, req: r};

    if (pass.length >= 8) r.long = true;
    if (PAT.mayus.test(pass)) r.may = true;
    if (PAT.num.test(pass)) r.num = true;
    if (PAT.esp.test(pass)) r.esp = true;

    const valido = r.long && r.may && r.num && r.esp;
    let msg = '';
    if (!valido) {
        if (!r.long) msg = MSG.pass.long;
        else if (!r.may) msg = MSG.pass.may;
        else if (!r.num) msg = MSG.pass.num;
        else if (!r.esp) msg = MSG.pass.esp;
    }
    return {valido, msg, req: r};
}

function actualizarCampo(input, errorEl, res) {
    const group = input.closest('.form-group');
    if (res.valido) {
        group.classList.remove('error');
        group.classList.add('valid');
        errorEl.textContent = '';
        errorEl.classList.remove('mostrar');
    } else {
        group.classList.add('error');
        group.classList.remove('valid');
        errorEl.textContent = res.msg;
        errorEl.classList.add('mostrar');
    }
}



function actualizarRequisitos(req) {
    const checks = [
        {el: reqLong, ok: req.long},
        {el: reqMay, ok: req.may},
        {el: reqNum, ok: req.num},
        {el: reqEsp, ok: req.esp}
    ];
    checks.forEach(({el, ok}) => {
        el.classList.toggle('cumplido', ok);
        el.querySelector('.icono').textContent = ok ? '✓' : '○';
    });
}

// ==================== TOGGLE CONTRASEÑA PROFESIONAL ====================
toggleBtn.addEventListener('click', () => {
    const isPassword = contrasena.type === 'password';
    
    contrasena.type = isPassword ? 'text' : 'password';
    
    if (isPassword) {
        // Icono de ojo tachado (contraseña oculta)
        toggleBtn.innerHTML = `
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-10-7-10-7a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 10 7 10 7a18.45 18.45 0 0 1-2.47 3.53"></path>
                <line x1="2" y1="2" x2="22" y2="22"></line>
            </svg>
        `;
    } else {
        // Icono de ojo normal (contraseña visible)
        toggleBtn.innerHTML = `
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7z"></path>
                <circle cx="12" cy="12" r="3"></circle>
            </svg>
        `;
    }
});

// Eventos de validación
nombre.addEventListener('blur', () => actualizarCampo(nombre, errorNombre, validarNombre(nombre.value)));
nombre.addEventListener('input', () => nombre.closest('.form-group').classList.remove('error','valid'));

correo.addEventListener('blur', () => actualizarCampo(correo, errorCorreo, validarCorreo(correo.value)));
correo.addEventListener('input', () => correo.closest('.form-group').classList.remove('error','valid'));

contrasena.addEventListener('input', () => {
    const res = validarPass(contrasena.value);
    actualizarRequisitos(res.req);
    contrasena.closest('.form-group').classList.remove('error');
});

contrasena.addEventListener('blur', () => {
    const res = validarPass(contrasena.value);
    if (contrasena.value && !res.valido) actualizarCampo(contrasena, errorContrasena, res);
});

// Submit
form.addEventListener('submit', e => {
    e.preventDefault();
    const vN = validarNombre(nombre.value);
    const vC = validarCorreo(correo.value);
    const vP = validarPass(contrasena.value);

    actualizarCampo(nombre, errorNombre, vN);
    actualizarCampo(correo, errorCorreo, vC);
    actualizarCampo(contrasena, errorContrasena, vP);
    if (contrasena.value) actualizarRequisitos(vP.req);

    if (vN.valido && vC.valido && vP.valido) {
        mensajeExito.classList.add('mostrar');
        alert(`¡Registro exitoso!\n\nNombre: ${nombre.value}\nCorreo: ${correo.value}`);
        
        setTimeout(() => {
            form.reset();
            contrasena.type = 'password';
            // Resetear icono a ojo normal
            toggleBtn.innerHTML = `
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7z"></path>
                    <circle cx="12" cy="12" r="3"></circle>
                </svg>
            `;
            document.querySelectorAll('.form-group').forEach(g => g.classList.remove('error','valid'));
            document.querySelectorAll('.error-message').forEach(e => e.classList.remove('mostrar'));
            document.querySelectorAll('.requisito').forEach(r => {
                r.classList.remove('cumplido');
                r.querySelector('.icono').textContent = '○';
            });
            mensajeExito.classList.remove('mostrar');
        }, 2000);
    } else {
        const err = !vN.valido ? vN.msg : !vC.valido ? vC.msg : vP.msg;
        alert(` ${err}`);
    }
});

form.addEventListener('reset', () => {
    setTimeout(() => {
        document.querySelectorAll('.form-group').forEach(g => g.classList.remove('error','valid'));
        document.querySelectorAll('.error-message').forEach(e => { e.classList.remove('mostrar'); e.textContent = ''; });
        document.querySelectorAll('.requisito').forEach(r => {
            r.classList.remove('cumplido');
            r.querySelector('.icono').textContent = '○';
        });
        mensajeExito.classList.remove('mostrar');
        
        // Resetear icono de contraseña
        toggleBtn.innerHTML = `
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7z"></path>
                <circle cx="12" cy="12" r="3"></circle>
            </svg>
        `;
    }, 10);
});