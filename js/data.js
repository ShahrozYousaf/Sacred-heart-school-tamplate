/**
 * SAcred Heart Girls High School Treeza Town
 * Dynamic Data Loader & Fallback System
 */

const SchoolData = {
  async fetchJSON(path) {
    try {
      const response = await fetch(path);
      if (!response.ok) {
        throw new Error(`Failed to load ${path}: ${response.statusText}`);
      }
      return await response.json();
    } catch (err) {
      console.warn(`Data fetch note for ${path}, using embedded cache:`, err);
      return this.getFallback(path);
    }
  },

  getFallback(path) {
    if (path.includes('school.json')) {
      return {
        name: "Sacred Heart Girls High School Treeza Town",
        shortName: "Sacred Heart High School",
        tagline: "Virtue, Wisdom, and Excellence in Girls' Education",
        established: "1968",
        motto: "To Learn, To Lead, To Serve",
        location: {
          address: "Treeza Town, Main Campus Road",
          city: "Treeza Town"
        },
        contact: {
          phone: "+92 42 3789 4521",
          email: "info@sacredhearttreezatown.edu.pk",
          officeHours: "Monday - Friday: 7:30 AM - 2:30 PM | Saturday: 8:00 AM - 12:30 PM"
        }
      };
    }
    if (path.includes('classes.json')) {
      return [
        {
          "id": "class-1",
          "name": "Class 1",
          "level": "Primary",
          "category": "primary",
          "ageRange": "5 - 6 Years",
          "description": "Nurturing early literacy and mathematical foundations through phonics, joyful storybooks, basic numeracy, and motor skill exercises.",
          "subjects": ["English Phonics & Reading", "Urdu Qaida & Spoken", "Basic Mathematics", "General Knowledge", "Arts & Crafts", "Islamiat / Ethics"],
          "highlights": ["Interactive phonics & alphabet mastery", "Number recognition & visual addition", "Moral storytelling & circle time"],
          "timings": "8:00 AM - 1:00 PM",
          "seatsAvailable": 60
        },
        {
          "id": "class-2",
          "name": "Class 2",
          "level": "Primary",
          "category": "primary",
          "ageRange": "6 - 7 Years",
          "description": "Advancing sentence composition, conversational fluency, fundamental arithmetic operations, and introductory nature studies.",
          "subjects": ["English Language & Reader", "Urdu Insha & Reading", "Mathematics", "General Science & Environment", "Arts & Drawing", "Islamiat / Ethics"],
          "highlights": ["Guided reading & spelling bees", "Times tables & mental math games", "Nature observation"],
          "timings": "8:00 AM - 1:15 PM",
          "seatsAvailable": 60
        },
        {
          "id": "class-3",
          "name": "Class 3",
          "level": "Primary",
          "category": "primary",
          "ageRange": "7 - 8 Years",
          "description": "Developing independent reading comprehension, multi-digit arithmetic, structured paragraph writing, and hands-on environmental exploration.",
          "subjects": ["English Grammar", "Urdu Literature", "Mathematics", "General Science", "Social Studies", "Computer Literacy Basics", "Islamiat / Ethics"],
          "highlights": ["Introduction to basic computer lab sessions", "Creative writing & presentations", "Science mini-experiments"],
          "timings": "7:45 AM - 1:30 PM",
          "seatsAvailable": 65
        },
        {
          "id": "class-4",
          "name": "Class 4",
          "level": "Primary",
          "category": "primary",
          "ageRange": "8 - 9 Years",
          "description": "Strengthening critical reasoning, scientific hypothesis formulation, bilingual composition, and typing fundamentals.",
          "subjects": ["English Language Arts", "Urdu Insha", "Mathematics & Fractions", "General Science", "Social Studies", "Computer Studies", "Islamiat / Ethics"],
          "highlights": ["Typing speed & word processing drills", "Fractions and geometry introduction", "Pakistan geography modules"],
          "timings": "7:45 AM - 1:30 PM",
          "seatsAvailable": 65
        },
        {
          "id": "class-5",
          "name": "Class 5",
          "level": "Primary",
          "category": "primary",
          "ageRange": "9 - 10 Years",
          "description": "Primary graduation benchmark year preparing students for middle school through advanced problem-solving, project inquiry, and leadership roles.",
          "subjects": ["English", "Mathematics", "Science", "Computer Studies", "Urdu", "Social Studies", "Islamiat / Ethics", "Arts"],
          "highlights": ["Primary wing capstone projects", "Junior student council elections", "Public speaking and declamation contests"],
          "timings": "7:45 AM - 1:45 PM",
          "seatsAvailable": 70
        },
        {
          "id": "class-6",
          "name": "Class 6",
          "level": "Middle",
          "category": "middle",
          "ageRange": "10 - 11 Years",
          "description": "Middle school orientation transitioning girls to dedicated subject specialist teachers, laboratory explorations, and digital coding logic.",
          "subjects": ["English Language & Literature", "Mathematics", "General Science", "Computer Studies", "Social Studies & Geography", "Urdu", "Islamiat / Ethics"],
          "highlights": ["Hands-on physics, chemistry, and biology demonstrations", "Block-based programming fundamentals", "Middle school debating society"],
          "timings": "7:45 AM - 1:45 PM",
          "seatsAvailable": 70
        },
        {
          "id": "class-7",
          "name": "Class 7",
          "level": "Middle",
          "category": "middle",
          "ageRange": "11 - 12 Years",
          "description": "Deepening analytical reasoning in algebra, integrated natural sciences, historical inquiry, and bilingual literary analysis.",
          "subjects": ["English Literature & Grammar", "Mathematics (Algebra & Geometry)", "Integrated Science", "Computer Science", "History & Civics", "Urdu Literature", "Islamiat / Ethics"],
          "highlights": ["Annual Science Exhibition model exhibits", "Junior Girl Guides scout training", "Bilingual debate competitions"],
          "timings": "7:45 AM - 1:45 PM",
          "seatsAvailable": 65
        },
        {
          "id": "class-8",
          "name": "Class 8",
          "level": "Middle",
          "category": "middle",
          "ageRange": "12 - 13 Years",
          "description": "Culminating middle education year with rigorous aptitude assessment, board-stream career counseling, and comprehensive science foundation.",
          "subjects": ["Advanced English", "Comprehensive Mathematics", "Physics & Chemistry Foundations", "Biology & Environmental Studies", "Computer Studies", "Pakistan Studies", "Urdu Compulsory"],
          "highlights": ["Matriculation stream selection counseling", "Board pattern mock test drills", "Community outreach initiatives"],
          "timings": "7:45 AM - 2:00 PM",
          "seatsAvailable": 60
        },
        {
          "id": "class-9-science",
          "name": "Class 9 (Matric Science)",
          "level": "Secondary",
          "category": "secondary",
          "ageRange": "13 - 14 Years",
          "description": "BISE Board registered secondary certificate program for Biology (Medical) and Computer Science (Engineering/Tech) streams with intensive lab practicals.",
          "subjects": ["Physics", "Chemistry", "Biology OR Computer Science", "Mathematics (Science)", "English Compulsory", "Urdu Compulsory", "Islamiat / Ethics", "Pakistan Studies"],
          "highlights": ["Structured laboratory practicals twice weekly", "Weekly BISE past-paper quizzes", "Individual faculty mentoring"],
          "timings": "7:30 AM - 2:15 PM",
          "seatsAvailable": 90
        },
        {
          "id": "class-10-science",
          "name": "Class 10 (Matric Science Final)",
          "level": "Secondary",
          "category": "secondary",
          "ageRange": "14 - 15 Years",
          "description": "Matriculation board final year with rigorous test series, extensive laboratory practical notebooks completion, and pre-board mock examinations.",
          "subjects": ["Physics & Lab Practicals", "Chemistry & Lab Practicals", "Biology OR Computer & Practicals", "Mathematics (Science)", "English Compulsory", "Urdu Compulsory", "Pakistan Studies", "Islamiat"],
          "highlights": ["100% Board distinction target coaching", "Past 10 years BISE solved papers workshops", "Pre-board examination series"],
          "timings": "7:30 AM - 2:30 PM",
          "seatsAvailable": 85
        },
        {
          "id": "class-9-10-arts",
          "name": "Class 9 & 10 (Matric Arts & Humanities)",
          "level": "Secondary",
          "category": "secondary",
          "ageRange": "13 - 15 Years",
          "description": "Secondary education in Humanities, Social Sciences, Fine Arts, and Civic Studies cultivating analytical thinkers, writers, and public leaders.",
          "subjects": ["General Science", "General Mathematics", "English Compulsory", "Urdu Compulsory", "Pakistan Studies", "Islamiat / Ethics", "Electives: Fine Arts, Civics, Education, Computer Studies"],
          "highlights": ["Visual arts studio exhibition", "Creative writing publications", "Public speaking and leadership seminars"],
          "timings": "7:30 AM - 2:00 PM",
          "seatsAvailable": 50
        }
      ];
    }
    return [];
  }
};

window.SchoolData = SchoolData;
