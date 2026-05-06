const expectedAnswers = {
  q1: '23/05/2004',
  q2: '1701165388',
  q3: 'gctu',
};

const studentProfile = {
  name: 'KWOFIE ESSUMAN EUGENE',
  level: 'IT 300',
  semester: 'Second',
  department: 'Information Technology',
  studentId: '1701165388',
  wardClass: 'IT-300 GROUP D',
  phone: '+1(608) 907 1108',
  email: 'adusei.mensah@gmail.edu.gh',
};

const billingItems = [
  { item: 'Computer Architecture Textbook', description: 'Core textbook for computer architecture course', amount: 300 },
  { item: 'Software Subscription', description: 'CAD tools and simulation software access', amount: 250 },
  { item: 'Project Hardware Kit', description: 'Components for computer architecture projects', amount: 400 },
  { item: 'Online Learning Platform Access', description: 'Subscription for e-learning resources', amount: 150 },
  { item: 'Lab Materials', description: 'Consumables and tools for lab work', amount: 200 },
  { item: 'Student Photo and ID Card', description: 'Official photo and ID card processing', amount: 135 },
];

const securityForm = document.getElementById('security-form');
const errorMsg = document.getElementById('error-msg');
const profileSection = document.getElementById('profile-section');
const securitySection = document.getElementById('security-section');
const profileDetails = document.getElementById('profile-details');
const billingTableBody = document.querySelector('#billing-table tbody');
const totalAmount = document.getElementById('total-amount');
const resetBtn = document.getElementById('reset-btn');

securityForm.addEventListener('submit', (event) => {
  event.preventDefault();
  errorMsg.textContent = '';

  const q1 = document.getElementById('q1').value.trim();
  const q2 = document.getElementById('q2').value.trim();
  const q3 = document.getElementById('q3').value.trim();

  const valid = q1.toLowerCase() === expectedAnswers.q1.toLowerCase()
    && q2.toUpperCase() === expectedAnswers.q2.toUpperCase()
    && q3.toLowerCase() === expectedAnswers.q3.toLowerCase();

  if (!valid) {
    errorMsg.textContent = 'Security verification failed. Please check your answers and try again.';
    return;
  }

  showStudentProfile();
});

function showStudentProfile() {
  securitySection.classList.add('hidden');
  profileSection.classList.remove('hidden');

  profileDetails.innerHTML = `
    <img src="passport.jpg" alt="Student Passport Picture" style="width: 150px; height: 200px; border-radius: 8px; margin-bottom: 16px;" />
    <p><strong>Name:</strong> ${studentProfile.name}</p>
    <p><strong>Level:</strong> ${studentProfile.level}</p>
    <p><strong>Semester:</strong> ${studentProfile.semester}</p>
    <p><strong>Department:</strong> ${studentProfile.department}</p>
    <p><strong>Student ID:</strong> ${studentProfile.studentId}</p>
    <p><strong>Class:</strong> ${studentProfile.wardClass}</p>
    <p><strong>Contact:</strong> ${studentProfile.phone}</p>
    <p><strong>Email:</strong> ${studentProfile.email}</p>
  `;

  billingTableBody.innerHTML = billingItems.map((row) => `
    <tr>
      <td>${row.item}</td>
      <td>${row.description}</td>
      <td>${row.amount.toFixed(2)}</td>
    </tr>
  `).join('');

  const total = billingItems.reduce((sum, item) => sum + item.amount, 0);
  totalAmount.textContent = total.toFixed(2);
}

resetBtn.addEventListener('click', () => {
  document.getElementById('q1').value = '';
  document.getElementById('q2').value = '';
  document.getElementById('q3').value = '';
  errorMsg.textContent = '';
  profileSection.classList.add('hidden');
  securitySection.classList.remove('hidden');
});
