// Constants
const prompts = [
    ["give me","provide ","tell me"],
    ["hi", "hii", "hiii", "hey", "hello", "hiiiiii"],
    ["how many departments are there in the college ","departments", "college departments", "clg departments", "what branches are there", "branches ", "clg depts", "tell me about departments", "what are the departments", "department details"],
    ["courses offered", "available courses", "what courses are there", "programs available", "courses in clg", "tell me about courses", "what are the courses", "please give me course details"],
    ["admission process", "how to get admission", "admission details", "apply for admission", "clg admission", "tell me about admission", "what is the admission process", "please give me admission details"],
    ["what is the fee structure of ","what is fees for","fee structure", "fees details", "course fees", "tuition fees", "fee info", "fe structure", "fee strctr", "fee stucture", "tell me about fees", "what is the fee structure","college fee", "please give me fee details"],
    ["scholarships available", "is there any scholarship", "clg scholarships", "financial aid", "merit scholarship", "tell me about scholarships", "what scholarships are available", "please give me scholarship details"],
    ["college facilities", "clg facilities", "what facilities are available", "infrastructure", "campus facilities", "tell me about facilities", "what are the college facilities", "please give me facility details"],
    ["hostel facilities", "hostel details", "is hostel available", "clg hostel", "living on campus", "tell me about hostel", "what are the hostel facilities", "please give me hostel details"],
    ["library timings", "library hours", "when is library open", "clg library timing", "study hours", "tell me about library timings", "what are the library timings", "please give me library timing details"],
    ["placement opportunities", "placements", "job opportunities", "campus recruitment", "placement details", "average package", "tell me about placements", "what are the placement opportunities", "please give me placement details"],
    ["faculty details", "teachers ", "professors info", "faculty info", "who are the faculty", "tell me about faculty", "what are the faculty details", "please give me faculty information"],
    ["contact information", "how to contact", "clg contact details", "phone number", "email address", "tell me about contact details", "what is the contact information", "please give me contact details"],
    ["total seats in","seats  for department", "available seats", "department seat count", "how many seats per branch", "seat matrix", "seat availability", "tell me about seats", "what are the available seats", "please give me seat details","intake for ","intake of department"],
    ["about clg", "about college", "college details", "about college", "what is the college about", "please give me college details"],
    ["address", "college address", "location", "where is college", "address og clg ", "clg location"],
    ["name of college fest", "what is the name of the fest", "college fest name", "what is the college festival called", "tell me the name of the fest", "college annual fest name", "what's the name of the fest"],
    ["name of the principal", "who is the principal of the college", "who is the head of the college", "name of the head of the college", "who is the principal", "tell me the name of the principal", "who is in charge of the college"],
    ["name of HOD of computer science", "who is the HOD of computer science", "HOD of CSE department", "who is in charge of the computer science department", "HOD name for computer science", "who is the head of computer science department", "tell me the name of the HOD of CSE"],
    ["name of HOD of mechanical engineering", "who is the HOD of mechanical engineering", "HOD of ME department", "who is in charge of the mechanical engineering department", "HOD name for mechanical engineering", "who is the head of mechanical engineering department", "tell me the name of the HOD of ME"],
    ["name of HOD of civil engineering", "who is the HOD of civil engineering", "HOD of CE department", "who is in charge of the civil engineering department", "HOD name for civil engineering", "who is the head of civil engineering department", "tell me the name of the HOD of CE"],
    ["who is the head of EXTC department","name of HOD of electronics and communication", "who is the HOD of electronics and communication", "HOD of Extc department", "who is in charge of the electronics and communication department", "HOD name for electronics and communication", "who is the head of ECE department", "tell me the name of the HOD of ECE"],
    ["who is the hod of it","name of HOD of information technology", "who is the HOD of information technology", "HOD of IT department", "who is in charge of the information technology department", "HOD name for information technology", "who is the head of information technology department", "tell me the name of the HOD of IT"],
    ["name of HOD of AIDS", "who is the HOD of AIDS", "HOD of Artificial Intelligence and Data Science", "who is in charge of AIDS department", "HOD name for AIDS", "who is the head of AIDS department"],
    ["name of HOD of IoT", "who is the HOD of IoT", "HOD of Internet of Things", "who is in charge of IoT department", "HOD name for IoT", "who is the head of IoT department"],
    ["name of HOD of MBA", "who is the HOD of MBA", "HOD of Business Administration", "who is in charge of MBA department", "HOD name for MBA", "who is the head of MBA department"],
    ["name of HOD of MCA", "who is the HOD of MCA", "HOD of Computer Applications", "who is in charge of MCA department", "HOD name for MCA", "who is the head of MCA department"],
    ["name of head of training and placement", "who is the head of training and placement", "T&P department head", "who is in charge of training and placement", "head of training and placement", "who is the head of T&P", "name of the head of placement cell","T&P Dean"]

];

const replies = [+
    ["Could you clarify what you're asking for?"],
    ["Hi! What do you want to know about PRMIT&R?","Hello! How can I assist you?", "Hey there! Hope you're doing great!"],
    ["There are 10 departments IT / CSE / Mechanical / Extc / Civil / AIDS / IoT / MCA / MBA / Department of Science and Humanity"],
    ["B.Tech, M.Tech, MBA, MCA , Diploma"],
    ["Visit the official website or contact the admission office for details."],
    ["Open & Institute Level - 1,31,500 OBC/EBC- 73,926   SC/ST - 0000 TFWS- 16,353 SBC/VJ/NT/DT-16,353"],
    ["Merit-based and need-based scholarships are available."],
    ["Library, Labs, Sports Complex, Auditorium, Canteen, Wi-Fi."],
    ["Separate hostels for boys and girls with mess facilities."],
    ["Library is open from 8 AM to 8 PM on weekdays."],
    ["Top companies visit for campus placements; average package is 4.5 LPA."],
    ["Experienced faculty with Ph.D. and industry expertise."],
    ["Contact us at 0721-2681246, 0721-2681337 (Ext. -202) or email: principal@mitra.ac.in"],
    ["IT - 120, CSE - 180, Extc - 120, Civil - 120, AIDS - 120, IoT - 60, Mechanical - 120"],
    ["The Vidarbha Youth Welfare Society’s Prof. Ram Meghe Institute of Technology & Research is a top technical institute in Maharashtra, established in 1983. Accredited with A+ NAAC and NBA, affiliated to SGBAU Amravati, offers UG, PG, Ph.D courses."],
    ["The address is Prof. Ram Meghe Square, Anjangaon Bari Rd, Badnera, Amravati, Maharashtra 444701."],
    ["Yes there are 2 Events Aashayein & Esperanza and also there is Mitra Champion Trophy"],
    ["Dr. G. R. Bamnote sir"],
    ["Dr. Mahendra A. Pund"],
    [" Dr. A. D. Shirbhate"],
    ["Dr. Nitin W. Ingole"],
    ["Dr. Shirish V. Pattalwar"],
    ["Dr. Prashant V. Ingole"],
    ["Dr. Sunil R. Gupta"],
    ["Prof. A. V. Deshmukh"],
    ["Prof. R. R. Sherekar"],
    ["Dr. Nikkoo N. Khalsa"]
];

const corrections = {
    "adress": "address", "clg": "college", "collage": "college", "admissin": "admission",
    "departmnt": "department", "departmnts": "departments", "schollarship": "scholarship",
    "fess": "fees", "cours": "course", "plcements": "placements", "tution": "tuition","fee":"fees"
};

const alternative = [
    "Could you please rephrase?",
    "Try asking in another way!",
    "I didn't get that, can you try again?"
];

// Flatten prompts for better search
const flatPrompts = prompts.flat();
const flatReplies = prompts.map((_, i) => replies[i]);

// Initialize Fuse.js
const fuse = new Fuse(flatPrompts, { includeScore: true, threshold: 0.4 });

// Auto-correct
function autocorrect(input) {
    let words = input.split(" ");
    words = words.map(word => corrections[word] || word);
    return words.join(" ");
}

// Normalize and clean user input
function normalizeInput(input) {
    // Remove common question phrases
    const questionPhrases = ["what is", "tell me", "tell me about", "please give me", "can you tell me", "could you tell me", "could you please tell me" ,"please", "i want to know", "details"];
    let text = input.toLowerCase().replace(/[^\w\s]/gi, "").trim();

    // Remove question phrases
    questionPhrases.forEach(phrase => {
        text = text.replace(phrase, "").trim();
    });

    // Auto-correct misspelled words
    return autocorrect(text);
}

// Fuzzy matching using Fuse.js
function compare(input) {
    const result = fuse.search(input);
    
    if (result.length > 0) {
        const matchIndex = flatPrompts.indexOf(result[0].item);
        for (let i = 0; i < prompts.length; i++) {
            if (prompts[i].includes(result[0].item)) {
                return flatReplies[i][0]; // Return corresponding reply
            }
        }
    }
    return null;
}

// Text-to-speech
/*function textToSpeech(message) {
    const speech = new SpeechSynthesisUtterance(message);
    speech.volume = 10;
    speech.rate = 1;
    speech.pitch = 1;
    window.speechSynthesis.speak(speech);
}*/