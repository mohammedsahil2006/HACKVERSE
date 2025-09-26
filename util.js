// --- Multilingual Content JSON (P6 Logic) ---
const translations = {
    'en': {
        'HOME': 'Home', 'DISEASE_AZ': 'Disease A-Z', 'WELLNESS': 'Prevention & Wellness', 'VACCINATION': 'Vaccination Hub', 'FIRST_AID': 'First-Aid & Home Care', 'GOVT_RES': 'Govt. Resources',
        'TIP_HEADER': "Today's Health Tip", 'SUGGESTION_HEADER': 'Quick Help (Click to Chat):', 'CHAT_TITLE': 'Arogya Mitra Chat', 'DISCLAIMER_HEADER': 'GUIDANCE ONLY. NOT A DOCTOR\'S ADVICE.',
        'INITIAL_GREETING': 'Namaste! I am Arogya Mitra, your AI Health Friend. How can I help you today?',
        'EMERGENCY_MSG': 'Confirm submission? This will notify your local hospital with your profile and location for emergency assistance.',
        'SUGGESTIONS': [
            "What are the symptoms of common fever?",
            "Is the COVID vaccine safe for all ages?",
            "When should I see a doctor instead of home care?"
        ],
        // --- Mock Content for Functional Tabs ---
        'CONTENT_DISEASE': '<h2>Disease A-Z: Verified Information</h2><p class="text-gray-600 mt-2">Find reliable information on common diseases. Search for "Tuberculosis" or "Malaria" for symptoms, transmission, and treatment plans approved by MoHFW.</p><div class="p-4 mt-4 bg-teal-50 rounded-lg border border-teal-200"><b>Example:</b> Tuberculosis is curable! Complete the full 6-9 month course of medicine.</div>',
        'CONTENT_VACCINATION': '<h2>Vaccination Hub: Schedules & Facts</h2><p class="text-gray-600 mt-2">Check vaccination schedules for children and adults. We debunk common myths using data from the Indian Council of Medical Research (ICMR).</p><div class="p-4 mt-4 bg-yellow-50 rounded-lg border border-yellow-200"><b>Fact:</b> Vaccines do not cause infertility. They are safe tools to protect your community.</div>',
        'CONTENT_GOVT': '<h2>Government Resources: Helplines & Schemes</h2><p class="text-gray-600 mt-2">Official links to emergency services, including national and state helplines, and information on Ayushman Bharat and other government health schemes.</p><div class="p-4 mt-4 bg-blue-50 rounded-lg border border-blue-200"><b>Emergency:</b> Call 108 or 102 for Ambulances. Find your nearest PHC (Public Health Center) through official links.</div>',
        'CONTENT_WELLNESS': '<h2>Prevention & Wellness</h2><p class="text-gray-600 mt-2">Guides on clean water practices, nutrition, and personal hygiene. Focus on simple, effective steps to prevent common seasonal illnesses.</p>',
        'CONTENT_FIRSTAID': '<h2>First-Aid & Home Care</h2><p class="text-gray-600 mt-2">Simple, verified steps to manage minor cuts, burns, and common colds at home. Always watch for red-flag symptoms that require a doctor\'s visit.</p>',

    },
    'hi': {
        'HOME': 'होम', 'DISEASE_AZ': 'बीमारी A-Z', 'WELLNESS': 'रोकथाम और स्वास्थ्य', 'VACCINATION': 'टीकाकरण केंद्र', 'FIRST_AID': 'प्राथमिक उपचार और घरेलू देखभाल', 'GOVT_RES': 'सरकारी संसाधन',
        'TIP_HEADER': 'आज का स्वास्थ्य सुझाव', 'SUGGESTION_HEADER': 'त्वरित सहायता (चैट के लिए क्लिक करें):', 'CHAT_TITLE': 'आरोग्य मित्र चैट', 'DISCLAIMER_HEADER': 'केवल मार्गदर्शन। डॉक्टर की सलाह नहीं।',
        'INITIAL_GREETING': 'नमस्ते! मैं आरोग्य मित्र हूँ, आपका एआई स्वास्थ्य दोस्त। मैं आज आपकी क्या मदद कर सकता हूँ?',
        'EMERGENCY_MSG': 'पुष्टि करें? यह आपातकालीन सहायता के लिए आपके स्थानीय अस्पताल को आपकी प्रोफ़ाइल और स्थान के साथ सूचित करेगा।',
        'SUGGESTIONS': [
            "सामान्य बुखार के लक्षण क्या हैं?", "क्या कोविड वैक्सीन सभी उम्र के लिए सुरक्षित है?", "घरेलू उपचार की बजाय डॉक्टर को कब दिखाना चाहिए?"
        ],
        'CONTENT_DISEASE': '<h2>बीमारी A-Z: सत्यापित जानकारी</h2><p class="text-gray-600 mt-2">सामान्य बीमारियों पर विश्वसनीय जानकारी प्राप्त करें। MoHFW द्वारा अनुमोदित लक्षणों, संचरण और उपचार योजनाओं के लिए "तपेदिक" या "मलेरिया" खोजें।</p><div class="p-4 mt-4 bg-teal-50 rounded-lg border border-teal-200"><b>उदाहरण:</b> तपेदिक (टीबी) साध्य है! दवा का पूरा 6-9 महीने का कोर्स पूरा करें।</div>',
        'CONTENT_VACCINATION': '<h2>टीकाकरण केंद्र: शेड्यूल और तथ्य</h2><p class="text-gray-600 mt-2">बच्चों और वयस्कों के लिए टीकाकरण कार्यक्रम की जाँच करें। हम ICMR के डेटा का उपयोग करके सामान्य मिथकों को दूर करते हैं।</p><div class="p-4 mt-4 bg-yellow-50 rounded-lg border border-yellow-200"><b>तथ्य:</b> टीके बांझपन का कारण नहीं बनते हैं। वे आपके समुदाय की सुरक्षा के लिए सुरक्षित उपकरण हैं।</div>',
        'CONTENT_GOVT': '<h2>सरकारी संसाधन: हेल्पलाइन और योजनाएँ</h2><p class="text-gray-600 mt-2">राष्ट्रीय और राज्य हेल्पलाइन सहित आपातकालीन सेवाओं के लिए आधिकारिक लिंक, और आयुष्मान भारत व अन्य सरकारी स्वास्थ्य योजनाओं की जानकारी।</p><div class="p-4 mt-4 bg-blue-50 rounded-lg border border-blue-200"><b>आपातकाल:</b> एम्बुलेंस के लिए 108 या 102 पर कॉल करें। आधिकारिक लिंक के माध्यम से अपना निकटतम PHC खोजें।</div>',
        'CONTENT_WELLNESS': '<h2>रोकथाम और स्वास्थ्य</h2><p class="text-gray-600 mt-2">स्वच्छ जल अभ्यास, पोषण और व्यक्तिगत स्वच्छता पर गाइड। सामान्य मौसमी बीमारियों को रोकने के लिए सरल, प्रभावी कदमों पर ध्यान दें।</p>',
        'CONTENT_FIRSTAID': '<h2>प्राथमिक उपचार और घरेलू देखभाल</h2><p class="text-gray-600 mt-2">मामूली कटौती, जलन और सामान्य सर्दी को घर पर प्रबंधित करने के लिए सरल, सत्यापित कदम। हमेशा लाल-झंडा लक्षणों पर ध्यान दें जिनके लिए डॉक्टर की यात्रा की आवश्यकता होती है।</p>',
    },
    'mr': {
        'HOME': 'होम', 'DISEASE_AZ': 'रोग A-Z', 'WELLNESS': 'प्रतिबंध आणि आरोग्य', 'VACCINATION': 'लसीकरण केंद्र', 'FIRST_AID': 'प्राथमिक उपचार आणि घरगुती काळजी', 'GOVT_RES': 'सरकारी साधने',
        'TIP_HEADER': 'आजची आरोग्य टीप', 'SUGGESTION_HEADER': 'त्वरित मदत (चॅटसाठी क्लिक करा):', 'CHAT_TITLE': 'आरोग्य मित्र चॅट', 'DISCLAIMER_HEADER': 'फक्त मार्गदर्शन. डॉक्टरांचा सल्ला नाही.',
        'INITIAL_GREETING': 'नमस्ते! मी आरोग्य मित्र, तुमचा AI आरोग्य मित्र आहे. मी तुम्हाला आज कशी मदत करू शकतो?',
        'EMERGENCY_MSG': 'पुष्टी करा? हे आणीबाणीच्या मदतीसाठी आपल्या स्थानिक हॉस्पिटलला आपल्या प्रोफाइल आणि स्थानासह सूचित करेल.',
        'SUGGESTIONS': [
            "सामान्य तापाची लक्षणे काय आहेत?", "कोविड लस सर्व वयोगटांसाठी सुरक्षित आहे का?", "घरगुती उपचारांऐवजी डॉक्टरांना कधी भेटायचे?"
        ],
        'CONTENT_DISEASE': '<h2>रोग A-Z: सत्यापित माहिती</h2><p class="text-gray-600 mt-2">सामान्य रोगांवर विश्वसनीय माहिती शोधा. MoHFW ने मंजूर केलेल्या लक्षणे, प्रसार आणि उपचार योजनांसाठी "क्षयरोग" किंवा "मलेरिया" शोधा.</p><div class="p-4 mt-4 bg-teal-50 rounded-lg border border-teal-200"><b>उदाहरण:</b> क्षयरोग (टीबी) बरा होऊ शकतो! औषधाचा पूर्ण 6-9 महिन्यांचा कोर्स पूर्ण करा.</div>',
        'CONTENT_VACCINATION': '<h2>लसीकरण केंद्र: वेळापत्रक आणि तथ्ये</h2><p class="text-gray-600 mt-2">मुलांसाठी आणि प्रौढांसाठी लसीकरण वेळापत्रक तपासा. आम्ही ICMR डेटा वापरून सामान्य मिथके दूर करतो.</p><div class="p-4 mt-4 bg-yellow-50 rounded-lg border border-yellow-200"><b>तथ्य:</b> लसींमुळे वंध्यत्व येत नाही. ते तुमच्या समाजाच्या संरक्षणासाठी सुरक्षित साधने आहेत.</div>',
        'CONTENT_GOVT': '<h2>सरकारी साधने: हेल्पलाइन आणि योजना</h2><p class="text-gray-600 mt-2">राष्ट्रीय आणि राज्य हेल्पलाइनसह आपत्कालीन सेवांसाठी अधिकृत दुवे आणि आयुष्मान भारत आणि इतर सरकारी आरोग्य योजनांची माहिती.</p><div class="p-4 mt-4 bg-blue-50 rounded-lg border border-blue-200"><b>आपत्कालीन:</b> रुग्णवाहिकांसाठी 108 किंवा 102 वर कॉल करा. अधिकृत लिंकद्वारे तुमचे जवळचे PHC शोधा.</div>',
        'CONTENT_WELLNESS': '<h2>प्रतिबंध आणि आरोग्य</h2><p class="text-gray-600 mt-2">स्वच्छ पाणी, पोषण आणि वैयक्तिक स्वच्छतेवरील मार्गदर्शक तत्त्वे. सामान्य हंगामी रोग टाळण्यासाठी सोप्या, प्रभावी चरणांवर लक्ष केंद्रित करा.</p>',
        'CONTENT_FIRSTAID': '<h2>प्राथमिक उपचार आणि घरगुती काळजी</h2><p class="text-gray-600 mt-2">किरकोळ जखमा, जळजळ आणि सामान्य सर्दी घरी व्यवस्थापित करण्यासाठी सोपी, सत्यापित पाऊले. डॉक्टरांना भेटण्याची गरज असलेल्या लाल-झेंडा लक्षणांवर नेहमी लक्ष ठेवा.</p>',

    }
};

let currentLang = localStorage.getItem('arogya_mitra_lang') || 'en';
const contentArea = document.getElementById('contentArea'); // Global reference to the main content div

// --- Navigation and Content Loading Logic ---
function loadContent(pageKey) {
    const lang = currentLang;
    const texts = translations[lang] || translations['en'];
    
    let content = '';
    
    if (pageKey === 'home') {
        // Load the initial home content structure (P2)
        content = `
            <div id="advisoryBanner" class="bg-red-50 border-l-4 border-red-600 text-red-800 p-5 rounded-xl shadow-lg mb-10 flex items-start space-x-4">
                <svg class="w-7 h-7 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                <div>
                    <h2 class="font-bold text-xl tracking-tight">LOCAL HEALTH ADVISORY</h2>
                    <p class="text-base">Monsoon Alert: High risk of Dengue. Please ensure no stagnant water near your home and use mosquito nets.</p>
                </div>
            </div>
            <div class="bg-white p-6 rounded-xl shadow-2xl mb-12 border-t-4 border-teal-primary">
                <p class="text-xl font-bold text-gray-800 mb-4" id="suggestionHeader" data-key="SUGGESTION_HEADER">${texts['SUGGESTION_HEADER']}</p>
                <div id="suggestionBox" class="flex flex-wrap gap-4">
                    </div>
            </div>
            <div class="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
                <div class="bg-white p-8 rounded-xl shadow-xl lg:col-span-2 border-l-4 border-teal-primary">
                    <h2 class="text-3xl font-bold text-gray-800 tracking-tight" id="welcomeMessage">${texts['INITIAL_GREETING'].split('!')[0] + '!' || 'Welcome!'}</h2>
                    <p class="mt-4 text-gray-600 text-lg">Your trusted AI friend for accurate, verified health guidance. We prioritize information from government and health experts to keep your family safe. **Use the AI Chat button (bottom right) for instant guidance.**</p>
                </div>
                <div class="teal-primary text-white p-8 rounded-xl shadow-2xl">
                    <h3 class="text-2xl font-bold mb-3 tracking-wide" id="tipHeader" data-key="TIP_HEADER">${texts['TIP_HEADER']}</h3>
                    <p class="text-base font-light">Remember to wash your hands with soap and water for 20 seconds before every meal. Good hygiene prevents many diseases.</p>
                </div>
            </div>
        `;
    } else {
        // Load mock content from JSON (P4 Logic)
        const contentKey = 'CONTENT_' + pageKey.toUpperCase();
        content = texts[contentKey] || `<h2>${texts[pageKey.toUpperCase()] || 'Page'} Content Missing</h2><p class="text-red-500">Could not load content for ${pageKey}. Please check back later.</p>`;
    }

    contentArea.innerHTML = content;
    
    // After content loads, re-apply translations to dynamic elements inside the loaded content
    applyTranslations(lang);
    
    // Re-bind suggestion box handlers if home page loaded
    if (pageKey === 'home') {
        const suggestionBox = document.getElementById('suggestionBox');
        const suggestionTexts = texts['SUGGESTIONS'];
        if (suggestionBox) {
            suggestionBox.innerHTML = '';
            suggestionTexts.forEach(q => {
                const button = document.createElement('button');
                button.className = 'suggestion-badge teal-primary text-white py-2 px-4 rounded-full shadow-md transition duration-200 hover:scale-105';
                button.textContent = q;
                button.onclick = () => handleSuggestionClick(q); 
                suggestionBox.appendChild(button);
            });
        }
    }
}

// --- P6: Function to apply translations ---
function applyTranslations(lang) {
    const texts = translations[lang] || translations['en'];
    
    // Update all elements with data-key (Header, Disclaimer, etc.)
    document.querySelectorAll('[data-key]').forEach(element => {
        const key = element.getAttribute('data-key');
        if (texts[key]) {
            element.textContent = texts[key];
        }
    });

    // Update Language Buttons in Header
    document.querySelectorAll('#langSelectorGroup button').forEach(button => {
        button.classList.remove('active-link');
        if (button.getAttribute('data-lang-switch') === lang) {
            button.classList.add('active-link');
        }
    });
    
    // Update Nav Links Active State and Text
    document.querySelectorAll('.nav-link').forEach(link => {
        const key = link.getAttribute('data-key');
        if (texts[key]) {
            link.querySelector('span').textContent = texts[key];
        }
        
        // Remove old active state
        link.classList.remove('active-link');
        
        // Check if the link matches the current URL hash or is the default home page
        if (link.getAttribute('data-page') === (window.location.hash.substring(1) || 'home')) {
             link.classList.add('active-link');
        }
    });
}

// --- P11: Logic to handle Suggestion Box clicks ---
function handleSuggestionClick(question) {
    document.getElementById('chatModal').classList.remove('hidden');
    document.getElementById('chatModal').classList.add('flex');
    
    document.getElementById('chatHistory').innerHTML = '';
    addUserMessage(question);
    
    mockSendToAI(question);
}

// --- P12 Logic: MOCK AI Function (Advanced Triage) ---
function mockSendToAI(message) {
    const thinkingMessage = addAIMessage("Thinking...");
    const lang = currentLang;

    setTimeout(() => {
        thinkingMessage.remove(); 
        let aiResponse = '';
        const lowerMsg = message.toLowerCase();

        // Triage Logic based on query keywords
        if (lowerMsg.includes('fever') || lowerMsg.includes('bukhar') || lowerMsg.includes('ताप')) {
             aiResponse = (lang === 'hi' ? 
                 "बुखार में आराम ज़रूरी है। <b>घरेलू उपाय:</b> खूब पानी/ORS पिएं, शरीर को गीले कपड़े से पोंछें। <b>अति-आवश्यक (URGENT): डॉक्टर को तुरंत दिखाएँ यदि</b> बुखार 103°F से ऊपर जाए या 3 दिन से ज़्यादा रहे।" :
                 lang === 'mr' ?
                 "तापात विश्रांती आवश्यक आहे. <b>घरगुती उपाय:</b> भरपूर पाणी प्या, ओल्या कपड्याने शरीर पुसून घ्या. <b>अति-आवश्यक (URGENT): डॉक्टरांना लगेच भेटा</b> जर ताप 103°F च्या वर गेला किंवा 3 दिवसांपेक्षा जास्त राहिला." :
                 "Fever symptoms usually mean rest is needed. <b>HOME CARE:</b> Rest, drink plenty of fluids (water, ORS), and sponge the body. <b>URGENT: SEE DOCTOR IF</b> fever goes above 103°F or lasts more than 3 days. This is Government-verified guidance."
             );
        } else if (lowerMsg.includes('vaccine safe') || lowerMsg.includes('टीकाकरण') || lowerMsg.includes('लस सुरक्षित')) {
             aiResponse = (lang === 'hi' ? 
                 "हाँ, टीके सुरक्षित हैं और सरकार/WHO द्वारा प्रमाणित हैं। <b>वे आपके शरीर को संक्रमण से लड़ने के लिए तैयार करते हैं।</b> किसी भी अफवाह पर ध्यान न दें।" :
                 "Yes. <b>Vaccines are safe and verified</b> by the Government/WHO. They train your body's immune system to fight the disease."
             );
        } else if (lowerMsg.includes('see a doctor') || lowerMsg.includes('कब दिखाना चाहिए') || lowerMsg.includes('urgent')) {
             aiResponse = (lang === 'hi' ?
                 "आपको तुरंत डॉक्टर को दिखाना चाहिए यदि: <b>1) सीने में तेज़ दर्द हो, 2) साँस लेने में दिक्कत हो, या 3) खून बह रहा हो।</b>" :
                 "You should always see a doctor immediately if you experience: <b>1) Severe Chest Pain, 2) Difficulty Breathing, or 3) Uncontrolled Bleeding.</b>"
             );
        } else {
             aiResponse = (lang === 'hi' ? "कृपया अपना सवाल हिंदी या अंग्रेजी में साफ-साफ लिखें। मैं आपको सत्यापित जानकारी प्रदान करूँगा।" : "Please write your query clearly. I will provide verified guidance.");
        }
        
        addAIMessage(aiResponse);
    }, 1200); 
}

// --- Chat Message Display Functions ---
function addUserMessage(text) {
    const chatHistory = document.getElementById('chatHistory');
    const msg = document.createElement('div');
    msg.className = 'flex justify-end';
    msg.innerHTML = `<div class="teal-primary text-white p-3 rounded-xl max-w-[80%] shadow-md">${text}</div>`;
    chatHistory.appendChild(msg);
    chatHistory.scrollTop = chatHistory.scrollHeight;
}

function addAIMessage(text) {
    const chatHistory = document.getElementById('chatHistory');
    const msg = document.createElement('div');
    msg.className = 'flex justify-start';
    msg.innerHTML = `<div class="bg-gray-100 text-gray-800 p-3 rounded-xl max-w-[80%] whitespace-pre-wrap shadow-md">${text}</div>`;
    chatHistory.appendChild(msg);
    chatHistory.scrollTop = chatHistory.scrollHeight;
    return msg; 
}

// --- New Feature Handlers (Functional Icons) ---
function handleEmergencySubmit() {
    const texts = translations[currentLang];
    const confirmMessage = texts['EMERGENCY_MSG'] || "Confirm submission? This will notify your local hospital...";
    
    if (confirm(confirmMessage)) {
        alert(currentLang === 'hi' ? "आपातकालीन अनुरोध भेजा गया! सहायता रास्ते में है।" : currentLang === 'mr' ? "आपत्कालीन विनंती पाठवली! मदत येत आहे." : "Emergency Request Sent! Help is on the way.");
    }
}

function handleVoiceCommand() {
    alert("🎤 Voice command activated! (This requires a real Speech-to-Text API, but the icon is functional.)");
}

function handleCursorSuggest() {
    const chatInput = document.getElementById('chatInput');
    const texts = translations[currentLang];
    // MOCK: Suggests a common symptom query for the user to confirm/edit
    chatInput.value = texts['SUGGESTIONS'][0] || "What are the symptoms of common fever?";
    chatInput.focus();
}

// --- Initialization and Event Listeners ---
document.addEventListener('DOMContentLoaded', () => {
    // Check hash for initial page load
    const initialPage = window.location.hash.substring(1) || 'home';
    loadContent(initialPage);
    applyTranslations(currentLang); 

    // Handle Nav Click and URL Hash Change
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const pageKey = link.getAttribute('data-page');
            window.location.hash = pageKey; // Change URL hash
            loadContent(pageKey); // Load content directly
            // Update active state
            document.querySelectorAll('.nav-link').forEach(nav => nav.classList.remove('active-link'));
            link.classList.add('active-link');
        });
    });

    // Language Selector Event
    document.querySelectorAll('#langSelectorGroup button').forEach(button => {
        button.addEventListener('click', (e) => {
            currentLang = e.target.getAttribute('data-lang-switch');
            localStorage.setItem('arogya_mitra_lang', currentLang);
            loadContent(window.location.hash.substring(1) || 'home'); // Reload content and UI
        });
    });

    // Chat Modal Toggles
    document.getElementById('chatIcon').addEventListener('click', () => {
        document.getElementById('chatModal').classList.remove('hidden');
        document.getElementById('chatModal').classList.add('flex');
        document.getElementById('chatHistory').innerHTML = `<div class="flex justify-start"><div class="bg-gray-100 text-gray-800 p-3 rounded-xl max-w-[80%] shadow-md">${translations[currentLang].INITIAL_GREETING}</div></div>`;
    });

    document.getElementById('closeChat').addEventListener('click', () => {
        document.getElementById('chatModal').classList.remove('flex');
        document.getElementById('chatModal').classList.add('hidden');
    });

    // Functional Icon Event Listeners
    document.getElementById('emergencyIcon').addEventListener('click', handleEmergencySubmit);
    document.getElementById('voiceCommand').addEventListener('click', handleVoiceCommand);
    document.getElementById('cursorSuggest').addEventListener('click', handleCursorSuggest);

    // Handle form submission inside the chat
    document.getElementById('chatForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const input = document.getElementById('chatInput');
        const userQuery = input.value.trim();
        if (userQuery) {
            addUserMessage(userQuery);
            input.value = '';
            mockSendToAI(userQuery); 
        }
    });
});