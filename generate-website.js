const fs = require('fs');

const talksData = [
    {
        title: 'Opening Keynote: The Future of AI in Software Engineering',
        speakers: ['Dr. Alice Johnson'],
        category: ['AI', 'Keynote', 'Software Engineering'],
        duration: 60,
        description: 'An insightful look into the evolving role of artificial intelligence in shaping the future of software development, from automated code generation to intelligent testing systems.'
    },
    {
        title: 'Demystifying Microservices with Node.js',
        speakers: ['Bob Williams', 'Carol Davis'],
        category: ['Backend', 'Node.js', 'Microservices'],
        duration: 60,
        description: 'A deep dive into building scalable and resilient microservices using Node.js, covering best practices, common pitfalls, and deployment strategies.'
    },
    {
        title: 'Interactive Frontend with Vue.js 3 and TypeScript',
        speakers: ['David Lee'],
        category: ['Frontend', 'Vue.js', 'TypeScript'],
        duration: 60,
        description: 'Learn how to build dynamic and robust user interfaces with Vue.js 3, enhanced by the power of TypeScript for better code maintainability and scalability.'
    },
    {
        type: 'break',
        title: 'Lunch Break',
        duration: 60
    },
    {
        title: 'Containerization with Docker and Kubernetes for Developers',
        speakers: ['Eve Martinez'],
        category: ['DevOps', 'Containers', 'Kubernetes'],
        duration: 60,
        description: 'A practical guide to containerizing your applications with Docker and orchestrating them with Kubernetes, tailored for developers looking to streamline their workflow.'
    },
    {
        title: 'Advanced State Management in React Applications',
        speakers: ['Frank White', 'Grace Hall'],
        category: ['Frontend', 'React', 'State Management'],
        duration: 60,
        description: 'Explore advanced patterns and libraries for managing complex state in large-scale React applications, moving beyond basic useState and useContext.'
    },
    {
        title: 'Securing Your APIs: A Practical Approach',
        speakers: ['Henry King'],
        category: ['Security', 'API', 'Backend'],
        duration: 60,
        description: 'Understand the essential principles and practical techniques for securing your RESTful and GraphQL APIs against common vulnerabilities.'
    }
];

function generateHtmlContent() {
    return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Tech Talks Event Schedule</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            margin: 0;
            padding: 20px;
            background-color: #f4f4f4;
            color: #333;
        }
        .container {
            max-width: 1000px;
            margin: 0 auto;
            background-color: #fff;
            padding: 20px;
            border-radius: 8px;
            box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
        }
        h1 {
            text-align: center;
            color: #0056b3;
            margin-bottom: 30px;
        }
        .search-container {
            margin-bottom: 20px;
            text-align: center;
        }
        .search-container input[type="text"] {
            padding: 10px;
            width: 300px;
            border: 1px solid #ddd;
            border-radius: 4px;
            margin-right: 10px;
        }
        .search-container button {
            padding: 10px 15px;
            background-color: #007bff;
            color: white;
            border: none;
            border-radius: 4px;
            cursor: pointer;
            font-size: 16px;
        }
        .search-container button:hover {
            background-color: #0056b3;
        }
        .schedule {
            display: grid;
            gap: 20px;
        }
        .event-card {
            background-color: #e9ecef;
            padding: 15px;
            border-radius: 5px;
            border-left: 5px solid #007bff;
            display: flex;
            flex-direction: column;
        }
        .event-card.talk {
            border-left-color: #28a745; /* Green for talks */
        }
        .event-card.break {
            border-left-color: #ffc107; /* Yellow for breaks */
            background-color: #fff3cd;
        }
        .event-card h3 {
            margin-top: 0;
            color: #0056b3;
        }
        .event-card p {
            margin: 5px 0;
        }
        .event-card .time {
            font-weight: bold;
            color: #6c757d;
        }
        .event-card .speakers {
            font-style: italic;
            color: #495057;
        }
        .event-card .category {
            font-size: 0.8em;
            color: #007bff;
            margin-top: 10px;
        }
        .event-card .category span {
            background-color: #e0f7fa;
            border-radius: 3px;
            padding: 3px 6px;
            margin-right: 5px;
            display: inline-block;
            margin-bottom: 5px;
        }
        .no-results {
            text-align: center;
            color: #6c757d;
            font-size: 1.2em;
            padding: 30px;
        }
    </style>
</head>
<body>
    <div class="container">
        <h1>Tech Talks Event Schedule</h1>

        <div class="search-container">
            <input type="text" id="categorySearch" placeholder="Search by category...">
            <button id="searchButton">Search</button>
        </div>

        <div id="schedule" class="schedule">
            <!-- Schedule will be rendered here by JavaScript -->
        </div>
    </div>

    <script>
        const talksData = ${JSON.stringify(talksData, null, 4)};
        const eventStartTime = new Date();
        eventStartTime.setHours(10, 0, 0, 0); // Event starts at 10:00 AM

        function calculateSchedule(data) {
            let currentTime = new Date(eventStartTime);
            const schedule = [];

            data.forEach(item => {
                const startTime = new Date(currentTime);
                const endTime = new Date(currentTime);
                endTime.setMinutes(currentTime.getMinutes() + item.duration);

                schedule.push({
                    ...item,
                    startTime: startTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                    endTime: endTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                });

                currentTime = new Date(endTime);
                // Add transition time if it's a talk and not the very last event
                if (item.type !== 'break' && data.indexOf(item) < data.length -1) {
                    currentTime.setMinutes(currentTime.getMinutes() + 10); // 10 min transition
                }
            });
            return schedule;
        }

        function renderSchedule(dataToRender) {
            const scheduleContainer = document.getElementById('schedule');
            scheduleContainer.innerHTML = ''; // Clear previous results

            if (dataToRender.length === 0) {
                scheduleContainer.innerHTML = '<p class="no-results">No talks found matching your search criteria.</p>';
                return;
            }

            dataToRender.forEach(item => {
                const eventCard = document.createElement('div');
                eventCard.classList.add('event-card');
                eventCard.classList.add(item.type === 'break' ? 'break' : 'talk');

                let content = '<p class="time">' + item.startTime + ' - ' + item.endTime + '</p>';

                if (item.type === 'break') {
                    content += '<h3>' + item.title + '</h3>';
                } else {
                    content += '<h3>' + item.title + '</h3>' +
                               '<p class="speakers">Speakers: ' + item.speakers.join(', ') + '</p>' +
                               '<p>' + item.description + '</p>';
                    if (item.category && item.category.length > 0) {
                        content += '<p class="category">';
                        item.category.forEach(cat => {
                            content += '<span>' + cat + '</span>';
                        });
                        content += '</p>';
                    }
                }
                eventCard.innerHTML = content;
                scheduleContainer.appendChild(eventCard);
            });
        }

        function filterSchedule() {
            const searchTerm = document.getElementById('categorySearch').value.toLowerCase();
            const fullSchedule = calculateSchedule(talksData); // Recalculate schedule to reset current time correctly

            if (!searchTerm) {
                renderSchedule(fullSchedule);
                return;
            }

            const filteredTalks = fullSchedule.filter(item => {
                if (item.type === 'break') {
                    return false; // Breaks are not searchable by category
                }
                return item.category && item.category.some(cat => cat.toLowerCase().includes(searchTerm));
            });

            renderSchedule(filteredTalks);
        }

        document.addEventListener('DOMContentLoaded', () => {
            filterSchedule(); // Initial render of the full schedule

            document.getElementById('searchButton').addEventListener('click', filterSchedule);
            document.getElementById('categorySearch').addEventListener('keypress', (event) => {
                if (event.key === 'Enter') {
                    filterSchedule();
                }
            });
        });
    </script>
</body>
</html>
`;
}

const htmlContent = generateHtmlContent();

fs.writeFile('index.html', htmlContent, (err) => {
    if (err) {
        console.error('Error writing index.html:', err);
    } else {
        console.log('index.html generated successfully!');
    }
});
