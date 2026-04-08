// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Mobile Navigation Toggle
    const mobileMenu = document.getElementById('mobile-menu');
    const navMenu = document.querySelector('.nav-menu');

    mobileMenu.addEventListener('click', function() {
        mobileMenu.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close mobile menu when clicking on a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Smooth Scrolling for Navigation Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offsetTop = target.offsetTop - 80; // Account for fixed navbar
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Navbar Background on Scroll
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(255, 255, 255, 0.98)';
            navbar.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.15)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
        }
    });

    // Intersection Observer for Fade-in Animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                // Add stagger effect for cards in grids
                const parent = entry.target.closest('.features-grid, .tech-grid, .future-grid, .steps-container');
                if (parent) {
                    const cards = parent.querySelectorAll('.fade-in');
                    cards.forEach((card, index) => {
                        if (card.classList.contains('visible')) {
                            card.style.transitionDelay = `${index * 0.1}s`;
                        }
                    });
                }
            }
        });
    }, observerOptions);

    // Observe all fade-in elements
    document.querySelectorAll('.fade-in').forEach(el => {
        observer.observe(el);
    });

    // Parallax Effect for Hero Section
    const hero = document.querySelector('.hero');
    const heroGraphic = document.querySelector('.hero-graphic');
    
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const parallaxSpeed = 0.5;
        
        if (heroGraphic) {
            heroGraphic.style.transform = `translateY(${scrolled * parallaxSpeed}px)`;
        }
    });

    // Add hover effects to cards
    document.querySelectorAll('.feature-card, .tech-card, .future-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Button Click Effects
    document.querySelectorAll('.btn').forEach(button => {
        button.addEventListener('click', function(e) {
            // Create ripple effect
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });

    // Add ripple effect styles
    const style = document.createElement('style');
    style.textContent = `
        .btn {
            position: relative;
            overflow: hidden;
        }
        
        .ripple {
            position: absolute;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.6);
            transform: scale(0);
            animation: ripple-animation 0.6s ease-out;
            pointer-events: none;
        }
        
        @keyframes ripple-animation {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
        
        .fade-in.visible {
            opacity: 1;
            transform: translateY(0);
        }
    `;
    document.head.appendChild(style);

    // Typing Effect for Hero Title
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        const originalText = heroTitle.textContent;
        heroTitle.textContent = '';
        let charIndex = 0;
        
        function typeWriter() {
            if (charIndex < originalText.length) {
                heroTitle.textContent += originalText.charAt(charIndex);
                charIndex++;
                setTimeout(typeWriter, 50);
            }
        }
        
        // Start typing effect after page load
        setTimeout(typeWriter, 500);
    }

    // Counter Animation for Stats
    function animateCounter(element, target, duration = 2000) {
        const start = 0;
        const increment = target / (duration / 16);
        let current = start;
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            
            if (element.textContent.includes('%')) {
                element.textContent = Math.floor(current) + '%';
            } else if (element.textContent.includes('x')) {
                element.textContent = current.toFixed(1) + 'x';
            } else {
                element.textContent = Math.floor(current) + '%';
            }
        }, 16);
    }

    // Observe stats for counter animation
    const statsObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
                const statValue = entry.target.querySelector('h3');
                if (statValue) {
                    const text = statValue.textContent;
                    let target = parseInt(text);
                    
                    if (text.includes('95')) target = 95;
                    else if (text.includes('40')) target = 40;
                    else if (text.includes('3')) target = 3;
                    
                    animateCounter(statValue, target);
                    entry.target.classList.add('animated');
                }
            }
        });
    }, { threshold: 0.5 });

    document.querySelectorAll('.stat').forEach(stat => {
        statsObserver.observe(stat);
    });

    // Add floating animation to hero cards
    const floatingCards = document.querySelectorAll('.floating-card');
    floatingCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 2}s`;
    });

    // Form validation (for future contact forms)
    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }

    // Add smooth reveal for sections
    const sections = document.querySelectorAll('section');
    const sectionObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });

    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        sectionObserver.observe(section);
    });

    // Performance optimization: Throttle scroll events
    let scrollTimer;
    window.addEventListener('scroll', function() {
        if (scrollTimer) {
            clearTimeout(scrollTimer);
        }
        scrollTimer = setTimeout(function() {
            // Scroll-based animations here
        }, 100);
    });

    // Form Handling
    let subjectCount = 1;
    const maxSubjects = 10;

    // Set minimum date for deadline input to today
    const deadlineInput = document.getElementById('deadline');
    if (deadlineInput) {
        const today = new Date().toISOString().split('T')[0];
        deadlineInput.min = today;
    }

    // Add subject functionality
    const addSubjectBtn = document.getElementById('add-subject');
    const subjectsContainer = document.getElementById('subjects-container');

    if (addSubjectBtn && subjectsContainer) {
        addSubjectBtn.addEventListener('click', function() {
            if (subjectCount >= maxSubjects) {
                alert('Maximum 10 subjects allowed');
                return;
            }

            subjectCount++;
            const newSubjectItem = document.createElement('div');
            newSubjectItem.className = 'subject-item fade-in';
            newSubjectItem.innerHTML = `
                <div class="form-row">
                    <div class="form-group">
                        <label for="subject-${subjectCount}">Subject *</label>
                        <input type="text" id="subject-${subjectCount}" name="subject-${subjectCount}" required placeholder="e.g., Mathematics, Physics, Chemistry">
                        <span class="error-message"></span>
                    </div>
                    <div class="form-group">
                        <label for="difficulty-${subjectCount}">Difficulty Level *</label>
                        <select id="difficulty-${subjectCount}" name="difficulty-${subjectCount}" required>
                            <option value="">Select difficulty</option>
                            <option value="beginner">Beginner</option>
                            <option value="intermediate">Intermediate</option>
                            <option value="advanced">Advanced</option>
                            <option value="expert">Expert</option>
                        </select>
                        <span class="error-message"></span>
                    </div>
                    <div class="form-group">
                        <label for="goal-${subjectCount}">Learning Goal</label>
                        <input type="text" id="goal-${subjectCount}" name="goal-${subjectCount}" placeholder="e.g., Pass exam, Master concepts">
                    </div>
                </div>
                <button type="button" class="remove-subject-btn" onclick="removeSubject(this)">
                    <i class="fas fa-times"></i> Remove
                </button>
            `;

            subjectsContainer.appendChild(newSubjectItem);
            
            // Add fade-in animation
            setTimeout(() => {
                newSubjectItem.classList.add('visible');
            }, 100);

            // Update button visibility
            if (subjectCount >= maxSubjects) {
                addSubjectBtn.style.display = 'none';
            }
        });
    }

    // Remove subject function
    window.removeSubject = function(button) {
        const subjectItem = button.closest('.subject-item');
        subjectItem.style.opacity = '0';
        subjectItem.style.transform = 'translateX(-20px)';
        
        setTimeout(() => {
            subjectItem.remove();
            subjectCount--;
            
            // Update button visibility
            const addBtn = document.getElementById('add-subject');
            if (addBtn && subjectCount < maxSubjects) {
                addBtn.style.display = 'block';
            }
        }, 300);
    };

    // Form validation and submission
    const studyForm = document.getElementById('study-plan-form');
    const formResult = document.getElementById('form-result');

    if (studyForm) {
        studyForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Clear previous errors
            document.querySelectorAll('.form-group').forEach(group => {
                group.classList.remove('error');
            });
            
            // Validate form
            let isValid = true;
            const formData = new FormData(studyForm);
            
            // Validate required fields
            const requiredFields = ['name', 'grade'];
            requiredFields.forEach(fieldName => {
                const field = formData.get(fieldName);
                if (!field || field.trim() === '') {
                    showFieldError(fieldName, 'This field is required');
                    isValid = false;
                }
            });

            // Validate subjects
            for (let i = 1; i <= subjectCount; i++) {
                const subject = formData.get(`subject-${i}`);
                const difficulty = formData.get(`difficulty-${i}`);
                
                if (!subject || subject.trim() === '') {
                    showFieldError(`subject-${i}`, 'Subject name is required');
                    isValid = false;
                }
                
                if (!difficulty) {
                    showFieldError(`difficulty-${i}`, 'Difficulty level is required');
                    isValid = false;
                }
            }

            if (!isValid) {
                // Scroll to first error
                const firstError = document.querySelector('.form-group.error');
                if (firstError) {
                    firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
                return;
            }

            // Collect form data
            const studyData = {
                name: formData.get('name'),
                grade: formData.get('grade'),
                subjects: [],
                preferences: {
                    studyTime: formData.get('study-time'),
                    studyStyle: formData.get('study-style'),
                    deadline: formData.get('deadline')
                }
            };

            // Collect subjects
            for (let i = 1; i <= subjectCount; i++) {
                const subject = formData.get(`subject-${i}`);
                const difficulty = formData.get(`difficulty-${i}`);
                const goal = formData.get(`goal-${i}`);
                
                if (subject && difficulty) {
                    studyData.subjects.push({
                        name: subject,
                        difficulty: difficulty,
                        goal: goal || 'Improve understanding'
                    });
                }
            }

            // Simulate form submission
            submitStudyPlan(studyData);
        });
    }

    function showFieldError(fieldName, message) {
        const field = document.getElementById(fieldName);
        if (field) {
            const formGroup = field.closest('.form-group');
            formGroup.classList.add('error');
            const errorMessage = formGroup.querySelector('.error-message');
            if (errorMessage) {
                errorMessage.textContent = message;
            }
        }
    }

    function submitStudyPlan(data) {
        // Show loading state
        const submitBtn = studyForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Generating Plan...';
        submitBtn.disabled = true;

        // Simulate API call
        setTimeout(() => {
            console.log('Study Plan Data:', data);
            
            // Generate detailed timetable
            const timetable = generateTimetable(data);
            
            // Update the result content with timetable
            const resultContent = formResult.querySelector('.result-content');
            resultContent.innerHTML = `
                <i class="fas fa-check-circle"></i>
                <h3>Your Personalized Study Timetable</h3>
                <div class="plan-summary">
                    <h4>Study Schedule for ${data.name}</h4>
                    <p><strong>Grade Level:</strong> ${data.grade}</p>
                    <p><strong>Daily Study Time:</strong> ${data.preferences.studyTime} hours</p>
                    <p><strong>Learning Style:</strong> ${data.preferences.studyStyle}</p>
                    ${data.preferences.deadline ? `<p><strong>Target Deadline:</strong> ${data.preferences.deadline}</p>` : ''}
                    
                    <div class="timetable-container">
                        <h5>Your Weekly Study Timetable</h5>
                        <div class="timetable-grid">
                            ${generateTimetableHTML(timetable)}
                        </div>
                    </div>
                    
                    <div class="download-section">
                        <button class="btn btn-primary download-btn" onclick="downloadTimetable('${encodeURIComponent(JSON.stringify(data))}', '${encodeURIComponent(JSON.stringify(timetable))}')">
                            <i class="fas fa-download"></i> Download Timetable (PDF)
                        </button>
                        <button class="btn btn-secondary" onclick="downloadTimetableCSV('${encodeURIComponent(JSON.stringify(data))}', '${encodeURIComponent(JSON.stringify(timetable))}')">
                            <i class="fas fa-file-csv"></i> Download as CSV
                        </button>
                    </div>
                    
                    <div class="next-steps">
                        <p><strong>Study Tips:</strong></p>
                        <ul>
                            <li>Follow the timetable consistently for best results</li>
                            <li>Take short breaks between study sessions</li>
                            <li>Review difficult topics more frequently</li>
                            <li>Adjust timing based on your energy levels</li>
                        </ul>
                    </div>
                </div>
                <button class="btn btn-primary" onclick="resetForm()">Create Another Plan</button>
            `;
            
            // Hide form and show result
            studyForm.style.display = 'none';
            formResult.style.display = 'block';
            formResult.style.opacity = '0';
            formResult.style.transform = 'translateY(20px)';
            
            // Add fade-in animation to result
            setTimeout(() => {
                formResult.style.transition = 'all 0.5s ease';
                formResult.style.opacity = '1';
                formResult.style.transform = 'translateY(0)';
            }, 100);

            // Reset button
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;

            // In a real application, you would send this data to your backend
            // and receive a generated study plan
        }, 2000);
    }

    function generateTimetable(data) {
        const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
        const dailyHours = parseInt(data.preferences.studyTime);
        const subjects = data.subjects;
        const timetable = {};
        
        // Generate time slots based on daily study hours
        const timeSlots = generateTimeSlots(dailyHours);
        
        days.forEach(day => {
            timetable[day] = [];
            
            // Distribute subjects across the week
            subjects.forEach((subject, index) => {
                const dayIndex = (index + days.indexOf(day)) % days.length;
                if (dayIndex === 0) { // Current day gets this subject
                    timeSlots.forEach((slot, slotIndex) => {
                        timetable[day].push({
                            time: slot,
                            subject: subject.name,
                            difficulty: subject.difficulty,
                            goal: subject.goal,
                            type: slotIndex === 0 ? 'Study' : 'Practice',
                            duration: dailyHours * 60 / timeSlots.length // minutes
                        });
                    });
                }
            });
            
            // Add review sessions on weekends
            if (day === 'Saturday' || day === 'Sunday') {
                timetable[day].push({
                    time: '10:00 AM - 11:00 AM',
                    subject: 'Review Session',
                    difficulty: 'Mixed',
                    goal: 'Weekly Review',
                    type: 'Review',
                    duration: 60
                });
            }
        });
        
        return timetable;
    }

    function generateTimeSlots(dailyHours) {
        const slots = [];
        const startHour = 9; // 9 AM start
        
        if (dailyHours === 1) {
            slots.push('9:00 AM - 10:00 AM');
        } else if (dailyHours === 2) {
            slots.push('9:00 AM - 10:00 AM', '2:00 PM - 3:00 PM');
        } else if (dailyHours === 3) {
            slots.push('9:00 AM - 10:00 AM', '2:00 PM - 3:00 PM', '6:00 PM - 7:00 PM');
        } else if (dailyHours === 4) {
            slots.push('9:00 AM - 10:30 AM', '11:00 AM - 12:30 PM', '2:00 PM - 3:30 PM', '4:00 PM - 5:30 PM');
        } else {
            slots.push('9:00 AM - 10:30 AM', '11:00 AM - 12:30 PM', '2:00 PM - 3:30 PM', '4:00 PM - 5:30 PM', '6:00 PM - 7:30 PM');
        }
        
        return slots;
    }

    function generateTimetableHTML(timetable) {
        let html = '<div class="timetable-table">';
        
        Object.keys(timetable).forEach(day => {
            html += `<div class="day-section">
                <h6>${day}</h6>
                <div class="day-slots">`;
            
            timetable[day].forEach(slot => {
                html += `
                    <div class="time-slot">
                        <div class="time">${slot.time}</div>
                        <div class="subject-info">
                            <div class="subject-name">${slot.subject}</div>
                            <div class="subject-details">
                                <span class="type">${slot.type}</span> | 
                                <span class="difficulty">${slot.difficulty}</span> | 
                                <span class="duration">${slot.duration} min</span>
                            </div>
                            <div class="goal">${slot.goal}</div>
                        </div>
                    </div>
                `;
            });
            
            html += '</div></div>';
        });
        
        html += '</div>';
        return html;
    }

    // Download functions
    window.downloadTimetable = function(userData, timetableData) {
        const data = JSON.parse(decodeURIComponent(userData));
        const timetable = JSON.parse(decodeURIComponent(timetableData));
        
        // Create HTML content for PDF-like display
        const htmlContent = generateTimetableHTMLContent(data, timetable);
        
        // Create and download file
        const blob = new Blob([htmlContent], { type: 'text/html' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${data.name.replace(/\s+/g, '_')}_Study_Timetable.html`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);
    };

    window.downloadTimetableCSV = function(userData, timetableData) {
        const data = JSON.parse(decodeURIComponent(userData));
        const timetable = JSON.parse(decodeURIComponent(timetableData));
        
        let csvContent = 'Day,Time,Subject,Type,Difficulty,Duration (min),Goal\n';
        
        Object.keys(timetable).forEach(day => {
            timetable[day].forEach(slot => {
                csvContent += `"${day}","${slot.time}","${slot.subject}","${slot.type}","${slot.difficulty}","${slot.duration}","${slot.goal}"\n`;
            });
        });
        
        const blob = new Blob([csvContent], { type: 'text/csv' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${data.name.replace(/\s+/g, '_')}_Study_Timetable.csv`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);
    };

    function generateTimetableHTMLContent(data, timetable) {
        return `
<!DOCTYPE html>
<html>
<head>
    <title>Study Timetable - ${data.name}</title>
    <style>
        body { font-family: Arial, sans-serif; margin: 20px; }
        .header { text-align: center; margin-bottom: 30px; }
        .header h1 { color: #2563eb; }
        .info { background: #f0f9ff; padding: 15px; border-radius: 8px; margin-bottom: 20px; }
        .timetable { width: 100%; border-collapse: collapse; }
        .timetable th, .timetable td { border: 1px solid #ddd; padding: 12px; text-align: left; }
        .timetable th { background: #2563eb; color: white; }
        .timetable tr:nth-child(even) { background: #f9fafb; }
        .subject-name { font-weight: bold; color: #1e293b; }
        .type { color: #059669; }
        .difficulty { color: #7c3aed; }
        .goal { font-style: italic; color: #64748b; font-size: 0.9em; }
    </style>
</head>
<body>
    <div class="header">
        <h1>Personalized Study Timetable</h1>
        <h2>${data.name} - ${data.grade}</h2>
    </div>
    
    <div class="info">
        <p><strong>Daily Study Time:</strong> ${data.preferences.studyTime} hours</p>
        <p><strong>Learning Style:</strong> ${data.preferences.studyStyle}</p>
        ${data.preferences.deadline ? `<p><strong>Target Deadline:</strong> ${data.preferences.deadline}</p>` : ''}
    </div>
    
    <table class="timetable">
        <thead>
            <tr>
                <th>Day</th>
                <th>Time</th>
                <th>Subject</th>
                <th>Type</th>
                <th>Difficulty</th>
                <th>Duration</th>
                <th>Goal</th>
            </tr>
        </thead>
        <tbody>
            ${Object.keys(timetable).map(day => 
                timetable[day].map(slot => `
                    <tr>
                        <td>${day}</td>
                        <td>${slot.time}</td>
                        <td class="subject-name">${slot.subject}</td>
                        <td class="type">${slot.type}</td>
                        <td class="difficulty">${slot.difficulty}</td>
                        <td>${slot.duration} min</td>
                        <td class="goal">${slot.goal}</td>
                    </tr>
                `).join('')
            ).join('')}
        </tbody>
    </table>
    
    <div style="margin-top: 30px; text-align: center; color: #64748b;">
        <p>Generated by AI Study Planner on ${new Date().toLocaleDateString()}</p>
    </div>
</body>
</html>`;
    }

    function generatePlanDisplay(data) {
        // Generate a simple study plan based on the input data
        const plan = {
            totalSubjects: data.subjects.length,
            dailyHours: data.preferences.studyTime,
            difficulty: data.subjects.map(s => s.difficulty).join(', '),
            estimatedWeeks: Math.ceil(data.subjects.length * 2) // Simple estimation
        };
        
        return plan;
    }

    // Reset form function
    window.resetForm = function() {
        studyForm.style.display = 'block';
        formResult.style.display = 'none';
        formResult.classList.remove('visible');
        studyForm.reset();
        
        // Reset subject count and remove extra subjects
        subjectCount = 1;
        const subjectItems = subjectsContainer.querySelectorAll('.subject-item');
        subjectItems.forEach((item, index) => {
            if (index > 0) {
                item.remove();
            }
        });

        // Clear all errors
        document.querySelectorAll('.form-group').forEach(group => {
            group.classList.remove('error');
        });

        // Scroll to form
        document.getElementById('get-started').scrollIntoView({ behavior: 'smooth' });
    };

    // Add loading animation
    window.addEventListener('load', function() {
        document.body.style.opacity = '0';
        document.body.style.transition = 'opacity 0.5s ease';
        
        setTimeout(() => {
            document.body.style.opacity = '1';
        }, 100);
    });

    // Add CSS for remove button and form result
    const removeButtonStyles = document.createElement('style');
    removeButtonStyles.textContent = `
        .remove-subject-btn {
            position: absolute;
            top: 1rem;
            right: 1rem;
            background: #ef4444;
            color: white;
            border: none;
            border-radius: 8px;
            padding: 0.5rem 1rem;
            font-size: 0.875rem;
            cursor: pointer;
            transition: all 0.3s ease;
            display: flex;
            align-items: center;
            gap: 0.5rem;
        }
        
        .remove-subject-btn:hover {
            background: #dc2626;
            transform: scale(1.05);
        }
        
        .subject-item {
            position: relative;
        }
        
        .form-result {
            display: none;
        }
        
        .form-result.visible {
            display: block;
            opacity: 1;
            transform: translateY(0);
        }
        
        .plan-summary {
            background: #f8fafc;
            border-radius: 12px;
            padding: 1.5rem;
            margin: 1.5rem 0;
            border: 1px solid #e2e8f0;
        }
        
        .plan-summary h4 {
            color: #1e293b;
            font-size: 1.25rem;
            font-weight: 600;
            margin-bottom: 1rem;
            text-align: center;
        }
        
        .plan-summary p {
            margin-bottom: 0.75rem;
            color: #374151;
            line-height: 1.6;
        }
        
        .plan-summary strong {
            color: #1e293b;
            font-weight: 600;
        }
        
        .subjects-plan {
            margin: 1.5rem 0;
            padding: 1rem;
            background: white;
            border-radius: 8px;
            border: 1px solid #e5e7eb;
        }
        
        .subjects-plan h5 {
            color: #1e293b;
            font-size: 1.1rem;
            font-weight: 600;
            margin-bottom: 1rem;
        }
        
        .subject-plan-item {
            padding: 0.75rem;
            margin-bottom: 0.5rem;
            background: #f0f9ff;
            border-radius: 6px;
            border-left: 4px solid #3b82f6;
        }
        
        .subject-plan-item:last-child {
            margin-bottom: 0;
        }
        
        .subject-plan-item em {
            color: #64748b;
            font-size: 0.9rem;
        }
        
        .next-steps {
            margin-top: 1.5rem;
            padding: 1rem;
            background: #f0fdf4;
            border-radius: 8px;
            border: 1px solid #dcfce7;
        }
        
        .next-steps p {
            color: #1e293b;
            font-weight: 600;
            margin-bottom: 0.75rem;
        }
        
        .next-steps ul {
            margin: 0;
            padding-left: 1.5rem;
        }
        
        .next-steps li {
            color: #374151;
            margin-bottom: 0.5rem;
            line-height: 1.5;
        }
        
        .next-steps li:last-child {
            margin-bottom: 0;
        }
        
        .timetable-container {
            margin: 2rem 0;
        }
        
        .timetable-container h5 {
            color: #1e293b;
            font-size: 1.25rem;
            font-weight: 600;
            margin-bottom: 1.5rem;
            text-align: center;
        }
        
        .timetable-table {
            background: white;
            border-radius: 12px;
            padding: 1.5rem;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
            border: 1px solid #e5e7eb;
        }
        
        .day-section {
            margin-bottom: 2rem;
        }
        
        .day-section:last-child {
            margin-bottom: 0;
        }
        
        .day-section h6 {
            color: #2563eb;
            font-size: 1.1rem;
            font-weight: 600;
            margin-bottom: 1rem;
            padding-bottom: 0.5rem;
            border-bottom: 2px solid #e0e7ff;
        }
        
        .day-slots {
            display: flex;
            flex-direction: column;
            gap: 0.75rem;
        }
        
        .time-slot {
            display: flex;
            align-items: flex-start;
            gap: 1rem;
            padding: 1rem;
            background: #f8fafc;
            border-radius: 8px;
            border-left: 4px solid #3b82f6;
            transition: all 0.3s ease;
        }
        
        .time-slot:hover {
            background: #f0f9ff;
            transform: translateX(4px);
        }
        
        .time {
            min-width: 140px;
            font-weight: 600;
            color: #1e293b;
            font-size: 0.95rem;
        }
        
        .subject-info {
            flex: 1;
        }
        
        .subject-name {
            font-weight: 600;
            color: #1e293b;
            font-size: 1rem;
            margin-bottom: 0.25rem;
        }
        
        .subject-details {
            font-size: 0.875rem;
            color: #64748b;
            margin-bottom: 0.5rem;
        }
        
        .subject-details .type {
            color: #059669;
            font-weight: 500;
        }
        
        .subject-details .difficulty {
            color: #7c3aed;
            font-weight: 500;
        }
        
        .subject-details .duration {
            color: #ea580c;
            font-weight: 500;
        }
        
        .goal {
            font-style: italic;
            color: #64748b;
            font-size: 0.9rem;
        }
        
        .download-section {
            display: flex;
            gap: 1rem;
            justify-content: center;
            margin: 2rem 0;
            flex-wrap: wrap;
        }
        
        .download-btn {
            display: flex;
            align-items: center;
            gap: 0.5rem;
        }
        
        @media (max-width: 768px) {
            .time-slot {
                flex-direction: column;
                gap: 0.5rem;
            }
            
            .time {
                min-width: auto;
            }
            
            .download-section {
                flex-direction: column;
            }
            
            .download-btn {
                width: 100%;
                justify-content: center;
            }
        }
    `;
    document.head.appendChild(removeButtonStyles);

    // Console Easter egg
    console.log('%c? AI Study Planner', 'font-size: 20px; font-weight: bold; color: #3b82f6;');
    console.log('%cTransform your learning journey with AI-powered personalized study plans!', 'font-size: 14px; color: #64748b;');
});

// Utility functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Add CSS for additional animations
const additionalStyles = document.createElement('style');
additionalStyles.textContent = `
    @keyframes slideInLeft {
        from {
            opacity: 0;
            transform: translateX(-50px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
    
    @keyframes slideInRight {
        from {
            opacity: 0;
            transform: translateX(50px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
    
    .slide-in-left {
        animation: slideInLeft 0.6s ease forwards;
    }
    
    .slide-in-right {
        animation: slideInRight 0.6s ease forwards;
    }
`;
document.head.appendChild(additionalStyles);
