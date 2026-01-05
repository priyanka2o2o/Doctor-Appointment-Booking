const form = document.getElementById('appointmentForm');
const table = document.getElementById('appointmentTable');

document.addEventListener('DOMContentLoaded', loadAppointments);

form.addEventListener('submit', function(e) {
  e.preventDefault();

  const appointment = {
    patient: patientName.value,
    age: age.value,
    gender: gender.value,
    doctor: doctor.value,
    date: date.value,
    time: time.value
  };

  addAppointment(appointment);
  saveAppointment(appointment);
  form.reset();
});

function addAppointment(app) {
  const row = document.createElement('tr');
  row.innerHTML = `
    <td>${app.patient}</td>
    <td>${app.age}</td>
    <td>${app.gender}</td>
    <td>${app.doctor}</td>
    <td>${app.date}</td>
    <td>${app.time}</td>
    <td><button class="delete-btn">Delete</button></td>
  `;

  row.querySelector('.delete-btn').onclick = () => {
    row.remove();
    removeAppointment(app);
  };

  table.appendChild(row);
}

function saveAppointment(app) {
  const data = JSON.parse(localStorage.getItem('appointments')) || [];
  data.push(app);
  localStorage.setItem('appointments', JSON.stringify(data));
}

function loadAppointments() {
  const data = JSON.parse(localStorage.getItem('appointments')) || [];
  data.forEach(addAppointment);
}

function removeAppointment(app) {
  let data = JSON.parse(localStorage.getItem('appointments')) || [];
  data = data.filter(a => JSON.stringify(a) !== JSON.stringify(app));
  localStorage.setItem('appointments', JSON.stringify(data));
}
