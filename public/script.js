document.getElementById('add-btn').addEventListener('click', function () {
  const subject = document.getElementById('subject').value.trim();
  const day = document.getElementById('day').value.trim();
  const startTime = document.getElementById('start-time').value;
  const endTime = document.getElementById('end-time').value;

  if (!subject || !day || !startTime || !endTime) {
    alert('Please fill all fields');
    return;
  }

  const routineList = document.getElementById('routine-list');

  const listItem = document.createElement('li');
  listItem.textContent = `${day}: ${subject} from ${startTime} to ${endTime}`;

  routineList.appendChild(listItem);

  // Clear inputs
  document.getElementById('subject').value = '';
  document.getElementById('day').value = '';
  document.getElementById('start-time').value = '';
  document.getElementById('end-time').value = '';
});
