# Smart Resume Analyzer

An AI-powered resume analysis and job matching platform built with AWS services.

## Features

### **1. Resume Parsing**
- Automatically extract structured data from resumes
- Support for PDF, DOC, and DOCX formats
- Extract contact information, experience, and education

### **2. Skill Extraction**
- Identify technical and soft skills
- Categorize skills by proficiency
- Natural language processing for accurate detection

### **3. Job Matching**
- Match candidates with relevant job opportunities
- Intelligent scoring algorithm
- Personalized job recommendations

## Technology Stack

- **AWS Amplify**: Full-stack development and hosting
- **AWS Textract**: Document text and data extraction
- **AWS Comprehend**: Natural language processing and entity recognition
- **HTML5/CSS3**: Modern, responsive UI
- **JavaScript**: Interactive functionality

## Getting Started

1. Open `index.html` in your web browser
2. Upload your resume (PDF, DOC, or DOCX)
3. Click "Analyze Resume" to process
4. View extracted information, skills, and job matches

## Demo Mode

This demo version includes simulated AWS service responses. To integrate with actual AWS services:

1. Set up AWS Amplify project
2. Configure AWS Textract API
3. Configure AWS Comprehend API
4. Add authentication with AWS Cognito
5. Store data in AWS DynamoDB

## File Structure

```
aws/
├── index.html      # Main HTML page
├── styles.css      # Styling and animations
├── script.js       # Interactive functionality
└── README.md       # Documentation
```

## Future Enhancements

- Real AWS service integration
- User authentication
- Resume database storage
- Advanced analytics dashboard
- PDF report generation
- Email notifications
- Multi-language support

## License

MIT License - Feel free to use for personal or commercial projects.

---

**Powered by AWS AI Services** ☁️
