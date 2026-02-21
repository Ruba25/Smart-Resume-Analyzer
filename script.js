// DOM Elements
const uploadArea = document.getElementById('uploadArea');
const fileInput = document.getElementById('fileInput');
const analyzeBtn = document.getElementById('analyzeBtn');
const resultsSection = document.getElementById('resultsSection');

let selectedFile = null;

// Upload Area Click Handler
uploadArea.addEventListener('click', () => {
    fileInput.click();
});

// Drag and Drop Handlers
uploadArea.addEventListener('dragover', (e) => {
    e.preventDefault();
    uploadArea.classList.add('dragover');
});

uploadArea.addEventListener('dragleave', () => {
    uploadArea.classList.remove('dragover');
});

uploadArea.addEventListener('drop', (e) => {
    e.preventDefault();
    uploadArea.classList.remove('dragover');
    
    const files = e.dataTransfer.files;
    if (files.length > 0) {
        handleFileSelect(files[0]);
    }
});

// File Input Change Handler
fileInput.addEventListener('change', (e) => {
    if (e.target.files.length > 0) {
        handleFileSelect(e.target.files[0]);
    }
});

// Handle File Selection
function handleFileSelect(file) {
    const validTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    
    if (!validTypes.includes(file.type)) {
        alert('Please upload a PDF, DOC, or DOCX file.');
        return;
    }
    
    selectedFile = file;
    uploadArea.querySelector('.upload-content p').textContent = `Selected: ${file.name}`;
    analyzeBtn.disabled = false;
}

// Analyze Button Click Handler
analyzeBtn.addEventListener('click', async () => {
    if (!selectedFile) return;
    
    analyzeBtn.disabled = true;
    analyzeBtn.innerHTML = '<span class="loading"></span> Analyzing...';
    
    // Simulate AWS services processing
    await simulateResumeAnalysis();
    
    analyzeBtn.innerHTML = 'Analyze Resume';
    analyzeBtn.disabled = false;
});

// Simulate Resume Analysis (Demo)
async function simulateResumeAnalysis() {
    // Simulate AWS Textract processing
    await delay(1500);
    
    // Simulate AWS Comprehend processing
    await delay(1000);
    
    // Display mock results
    displayResults();
    
    // Scroll to results
    resultsSection.style.display = 'block';
    resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// Display Analysis Results
function displayResults() {
    // Mock extracted information
    document.getElementById('candidateName').textContent = 'John Doe';
    document.getElementById('candidateEmail').textContent = 'john.doe@email.com';
    document.getElementById('candidatePhone').textContent = '+1 (555) 123-4567';
    document.getElementById('candidateExp').textContent = '5+ years';
    
    // Mock skills
    const skills = [
        'JavaScript', 'Python', 'AWS', 'React', 'Node.js', 
        'Machine Learning', 'Data Analysis', 'SQL', 'Docker', 
        'Git', 'Agile', 'Problem Solving', 'Team Leadership'
    ];
    
    const skillsContainer = document.getElementById('skillsList');
    skillsContainer.innerHTML = '';
    
    skills.forEach((skill, index) => {
        setTimeout(() => {
            const skillTag = document.createElement('span');
            skillTag.className = 'skill-tag';
            skillTag.textContent = skill;
            skillsContainer.appendChild(skillTag);
        }, index * 100);
    });
    
    // Mock job matches
    const jobs = [
        {
            title: 'Senior Full Stack Developer',
            company: 'Tech Innovations Inc.',
            location: 'San Francisco, CA',
            match: 95
        },
        {
            title: 'Cloud Solutions Architect',
            company: 'Cloud Systems LLC',
            location: 'Seattle, WA',
            match: 88
        },
        {
            title: 'Machine Learning Engineer',
            company: 'AI Dynamics',
            location: 'New York, NY',
            match: 82
        },
        {
            title: 'DevOps Engineer',
            company: 'Enterprise Solutions',
            location: 'Austin, TX',
            match: 78
        }
    ];
    
    const jobsContainer = document.getElementById('jobMatches');
    jobsContainer.innerHTML = '';
    
    jobs.forEach(job => {
        const jobCard = document.createElement('div');
        jobCard.className = 'job-card';
        jobCard.innerHTML = `
            <div class="job-title">${job.title}</div>
            <div class="job-company">🏢 ${job.company}</div>
            <div>📍 ${job.location}</div>
            <span class="match-score">Match: ${job.match}%</span>
        `;
        jobsContainer.appendChild(jobCard);
    });
}

// Utility function for delay
function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// Add smooth scroll behavior
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Console message
console.log('%c Smart Resume Analyzer ', 'background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; font-size: 20px; padding: 10px;');
console.log('Powered by AWS Amplify + Textract + Comprehend');
