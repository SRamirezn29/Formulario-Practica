const empleados = [
  { id: 1, nombre: 'George', apellido: 'Bluth', correo: 'george.bluth@technova.com', foto: 'https://reqres.in/img/faces/1-image.jpg', puesto: 'Desarrollador Backend', departamento: 'Tecnología', tipoEmpleado: 'TIEMPO_COMPLETO', fechaIngreso: '2022-03-14', salario: 32000, moneda: 'HNL', saldo: 4500.75, activo: true },
  { id: 2, nombre: 'Janet', apellido: 'Weaver', correo: 'janet.weaver@technova.com', foto: 'https://reqres.in/img/faces/2-image.jpg', puesto: 'Diseñadora UX', departamento: 'Diseño', tipoEmpleado: 'TIEMPO_COMPLETO', fechaIngreso: '2021-08-02', salario: 1800, moneda: 'USD', saldo: 920.5, activo: true },
  { id: 3, nombre: 'Emma', apellido: 'Wong', correo: 'emma.wong@technova.com', foto: 'https://reqres.in/img/faces/3-image.jpg', puesto: 'Analista de RRHH', departamento: 'Recursos Humanos', tipoEmpleado: 'MEDIO_TIEMPO', fechaIngreso: '2023-01-09', salario: 15000, moneda: 'HNL', saldo: 1250, activo: true },
  { id: 4, nombre: 'Eve', apellido: 'Holt', correo: 'eve.holt@technova.com', foto: 'https://reqres.in/img/faces/4-image.jpg', puesto: 'Project Manager', departamento: 'Operaciones', tipoEmpleado: 'TIEMPO_COMPLETO', fechaIngreso: '2020-05-18', salario: 2500, moneda: 'USD', saldo: 3100.25, activo: true },
  { id: 5, nombre: 'Charles', apellido: 'Morris', correo: 'charles.morris@technova.com', foto: 'https://reqres.in/img/faces/5-image.jpg', puesto: 'Desarrollador Frontend', departamento: 'Tecnología', tipoEmpleado: 'CONTRATISTA', fechaIngreso: '2024-02-26', salario: 28000, moneda: 'HNL', saldo: 0, activo: true },
  { id: 6, nombre: 'Tracey', apellido: 'Ramos', correo: 'tracey.ramos@technova.com', foto: 'https://reqres.in/img/faces/6-image.jpg', puesto: 'Practicante de QA', departamento: 'Tecnología', tipoEmpleado: 'PRACTICANTE', fechaIngreso: '2025-09-01', salario: 8000, moneda: 'HNL', saldo: 350, activo: true },
  { id: 7, nombre: 'Michael', apellido: 'Lawson', correo: 'michael.lawson@technova.com', foto: 'https://reqres.in/img/faces/7-image.jpg', puesto: 'DevOps', departamento: 'Infraestructura', tipoEmpleado: 'TIEMPO_COMPLETO', fechaIngreso: '2019-11-11', salario: 3200, moneda: 'USD', saldo: 5400, activo: false }
];

const formulario = document.getElementById('formulario-empleado');
const cuerpoTabla = document.getElementById('cuerpoTabla');
const contador = document.getElementById('contador');


function renderizarTabla() {
    cuerpoTabla.innerHTML = '';
    contador.textContent = empleados.length;

    empleados.forEach(empleado =>{
        const fila = document.createElement('tr');
        fila.innerHTML = `
        <td>
            <div class="celda-usuario">
            <img src="${empleado.foto}" alt="${empleado.nombre}" class="foto-perfil">
            <div>
                <strong>${empleado.nombre} ${empleado.apellido}</strong><br>
                <small>${empleado.correo}</small>
            </div>
            </div>
        </td>
        <td>${empleado.puesto}<br><small>${empleado.departamento}</small></td>
        <td>${empleado.tipoEmpleado}</td>
        <td>${empleado.moneda} ${empleado.salario.toLocaleString()}</td>
        <td>
            <span class="etiqueta ${empleado.activo ? 'etiqueta-activo' : 'etiqueta-inactivo'}">
            ${empleado.activo ? 'Activo' : 'Inactivo'}
            </span>
        </td>
        `;
    cuerpoTabla.appendChild(fila);
    });
}

formulario.addEventListener('submit', evento => {
  evento.preventDefault();

  const datosFormulario = new FormData(formulario);

  // Construir el objeto con los mismos nombres de propiedad que el arreglo
  const nuevoEmpleado = {
    id: empleados.length + 1,
    nombre: datosFormulario.get('nombre').trim(),
    apellido: datosFormulario.get('apellido').trim(),
    correo: datosFormulario.get('correo').trim(),
    foto: `https://reqres.in/img/faces/${(empleados.length % 12) + 1}-image.jpg`,
    puesto: datosFormulario.get('puesto').trim(),
    departamento: datosFormulario.get('departamento'),
    tipoEmpleado: datosFormulario.get('tipoEmpleado'),
    fechaIngreso: datosFormulario.get('fechaIngreso'),
    salario: Number(datosFormulario.get('salario')),
    moneda: datosFormulario.get('moneda'),
    saldo: 0,
    activo: document.getElementById('activo').checked
  };

  empleados.push(nuevoEmpleado);
  renderizarTabla();
  formulario.reset();
});

renderizarTabla();