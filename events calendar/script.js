const calendar = document.getElementById('calendar');

const currentDate = new Date();

const firstDay = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1);

const lastDay = new Date(currentDate.getFullYear(), currentDate.getMonth() +1,0);

const header = document.createElement('div');
header.innerHTML =`
<h2>${currentDate.toDateString()} </h2>`;

calendar.appendChild(header);


const weekdayRow = document.createElement('div');
weekdayRow.className = 'weekday-row';
const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
weekdays.forEach((weekday)=>{
	const weekdayCell = document.createElement('div');
	weekdayCell.className = 'weekday';
	weekdayCell.textContent = weekday;
	weekdayRow.appendChild(weekdayCell);
});

calendar.appendChild(weekdayRow);

const daysRow = document.createElement('div');
daysRow.className = 'days-row';
for (let i = 1; i <= lastDay.getDate(); i++) {
	const dayCell = document.createElement('div');
	dayCell.className = 'day';
	dayCell.textContent = i;
	daysRow.appendChild(dayCell);
}
calendar.appendChild(daysRow);

const events = [
	{ date: '2024-10-15', title: 'Swimming' },
	{ date: '2024-10-20', title: 'Ballet' },
	{ date: '2024-10-25', title: 'Art Class' },
	
];

events.forEach((event) => {
	const eventDate = new Date(event.date);
	const dayCell = daysRow.children[eventDate.getDate() - 1];
	const eventElement = document.createElement('div');
	eventElement.className = 'event';
	eventElement.textContent = event.title;
	dayCell.appendChild(eventElement);
});


const prevMonthBtn = document.createElement('div');
prevMonthBtn.textContent = '<';
prevMonthBtn.addEventListener('click', () =>{
	currentDate.setMonth(currentDate.getMonth() - 1);
	renderCalendar();
	});

const nextMonthBtn = document.createElement('div');
nextMonthBtn.textContent = '>';
nextMonthBtn.addEventListener('click', () =>{
	currentDate.setMonth(currentDate.getMonth() + 1);
	renderCalendar;
	});

daysRow.addEventListener('click', (e) => {
	if (e.target.classList.contains('day')) {
		const dayNumber = e.target.textContent;
		const selectedDate = new Date(currentDate.getFullYear(), currentDate.getMonth(), dayNumber);
		console.log(`Selected Date: ${selectedDate.toLocaleString()}`);
	}
});



