

// =====================================
// MEDIEXPERT EXPERT SYSTEM
// =====================================


// 1. SYMPTOM DATABASE

const symptomCategories = {

    "General Health": [
        "Fever", "Fatigue", "Weakness", "Chills",
        "Night Sweats", "Loss of Appetite",
        "Unexplained Weight Loss", "Excessive Thirst",
        "Reduced Urination", "Dizziness"
    ],

    "Head and Nervous System": [
        "Headache", "Severe Headache",
        "Throbbing Headache", "Neck Pain",
        "Neck Stiffness", "Light Sensitivity",
        "Sound Sensitivity", "Blurred Vision",
        "Numbness", "Confusion"
    ],

    "Respiratory System": [
        "Cough", "Dry Cough", "Wet Cough",
        "Sore Throat", "Sneezing", "Runny Nose",
        "Nasal Congestion", "Breathing Difficulty",
        "Wheezing", "Facial Pressure"
    ],

    "Digestive System": [
        "Nausea", "Vomiting", "Diarrhoea",
        "Constipation", "Abdominal Pain",
        "Stomach Cramps", "Bloating", "Heartburn",
        "Sour Taste", "Blood in Stool"
    ],

    "Urinary System": [
        "Frequent Urination", "Painful Urination",
        "Urinary Urgency", "Cloudy Urine",
        "Blood in Urine", "Lower Abdominal Discomfort",
        "Flank Pain", "Difficulty Urinating",
        "Nighttime Urination", "Unusual Urine Odour"
    ],

    "Skin and Eyes": [
        "Skin Rash", "Itching", "Hives", "Dry Skin",
        "Skin Redness", "Skin Swelling", "Watery Eyes",
        "Red Eyes", "Eye Discharge", "Skin Blisters"
    ],

    "Muscles and Joints": [
        "Muscle Pain", "Joint Pain", "Back Pain",
        "Muscle Weakness", "Joint Stiffness",
        "Muscle Cramps", "Joint Swelling",
        "Difficulty Walking", "Limited Movement",
        "Chest Discomfort"
    ]

};


// 2. DISPLAY SYMPTOMS

const symptomGroups =
    document.getElementById("symptomGroups");

for (let category in symptomCategories) {

    let html = `
        <div class="symptom-category">
            <h3>${category}</h3>
            <div class="symptom-options">
    `;

    symptomCategories[category].forEach(symptom => {

        const id = "symptom-" +
            symptom.toLowerCase()
            .replace(/[^a-z0-9]+/g, "-");

        html += `
            <label>
                <input
                    type="checkbox"
                    name="symptoms"
                    id="${id}"
                    value="${symptom}"
                >
                ${symptom}
            </label>
        `;

    });

    html += `
            </div>
        </div>
    `;

    symptomGroups.innerHTML += html;

}


// 3. KNOWLEDGE BASE

const rules = [

    {
        condition: "Possible Common Cold",
        symptoms: ["Sneezing", "Runny Nose", "Sore Throat"],
        advice: "Rest, maintain hydration and seek medical advice if symptoms worsen."
    },

    {
        condition: "Possible Allergic Rhinitis",
        symptoms: ["Sneezing", "Watery Eyes", "Runny Nose"],
        advice: "Avoid known allergens and seek medical advice if symptoms persist."
    },

    {
        condition: "Possible Migraine Pattern",
        symptoms: ["Throbbing Headache", "Light Sensitivity", "Nausea"],
        advice: "Seek professional assessment for recurring or severe headaches."
    },

    {
        condition: "Possible Tension-Type Headache Pattern",
        symptoms: ["Headache", "Neck Pain", "Sound Sensitivity"],
        advice: "Seek professional assessment for persistent headaches."
    },

    {
        condition: "Possible Acid Reflux",
        symptoms: ["Heartburn", "Sour Taste", "Nausea"],
        advice: "Seek medical advice if symptoms persist."
    },

    {
        condition: "Possible Constipation",
        symptoms: ["Constipation", "Bloating", "Abdominal Pain"],
        advice: "Maintain hydration and seek medical advice if symptoms persist."
    },

    {
        condition: "Possible Gastroenteritis Pattern",
        symptoms: ["Diarrhoea", "Vomiting", "Stomach Cramps"],
        advice: "Maintain hydration and seek medical assessment."
    },

    {
        condition: "Possible Urinary Tract Infection Pattern",
        symptoms: ["Painful Urination", "Frequent Urination", "Urinary Urgency"],
        advice: "Consult a healthcare professional for appropriate testing."
    },

    {
        condition: "Possible Influenza-Like Illness",
        symptoms: ["Fever", "Chills", "Muscle Pain"],
        advice: "Rest, maintain hydration and seek medical advice."
    },

    {
        condition: "Possible Allergic Skin Reaction",
        symptoms: ["Skin Rash", "Itching", "Hives"],
        advice: "Avoid suspected triggers and seek medical advice."
    },

    {
        condition: "Possible Conjunctivitis Pattern",
        symptoms: ["Red Eyes", "Watery Eyes", "Eye Discharge"],
        advice: "Avoid rubbing your eyes and seek professional advice."
    },

    {
        condition: "Possible Dermatitis Pattern",
        symptoms: ["Dry Skin", "Itching", "Skin Rash"],
        advice: "Avoid skin irritants and seek medical advice."
    },

    {
        condition: "Possible Anaemia-Related Symptoms",
        symptoms: ["Fatigue", "Weakness", "Dizziness"],
        advice: "Consult a doctor for appropriate evaluation."
    },

    {
        condition: "Possible Dehydration Pattern",
        symptoms: ["Excessive Thirst", "Dizziness", "Reduced Urination"],
        advice: "Maintain appropriate fluid intake and seek medical attention if needed."
    },

    {
        condition: "Possible Musculoskeletal Pain",
        symptoms: ["Muscle Pain", "Joint Pain", "Joint Stiffness"],
        advice: "Seek professional assessment if symptoms persist."
    },

    {
        condition: "Possible Sinus Inflammation",
        symptoms: ["Facial Pressure", "Nasal Congestion", "Runny Nose"],
        advice: "Seek medical advice if symptoms worsen or persist."
    },

    {
        condition: "Possible Gastritis Pattern",
        symptoms: ["Abdominal Pain", "Nausea", "Bloating"],
        advice: "Seek medical assessment for persistent abdominal discomfort."
    },

    {
        condition: "Possible Respiratory Infection",
        symptoms: ["Cough", "Fever", "Sore Throat"],
        advice: "Rest, maintain hydration and seek medical advice."
    }

];


// 4. GET HTML ELEMENTS

const form = document.getElementById("symptomForm");

const result = document.getElementById("result");

const emergency = document.getElementById("emergency");


// 5. INFERENCE ENGINE

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const selectedSymptoms = Array.from(

        document.querySelectorAll(
            'input[name="symptoms"]:checked'
        )

    ).map(item => item.value);


    // Emergency warning

    if (emergency.checked) {

        result.innerHTML = `
            <div class="result-card">
                <h3>Emergency Warning</h3>
                <p>
                Do not rely on this website.
                Seek emergency medical care immediately.
                </p>
            </div>
        `;

        return;
    }


    // Empty selection

    if (selectedSymptoms.length === 0) {

        result.innerHTML = `
            <h3>No Symptoms Selected</h3>
            <p>Please select at least one symptom.</p>
        `;

        return;
    }


    // Compare symptoms

    let matchedRules = [];

    for (let rule of rules) {

        let score = 0;

        for (let symptom of rule.symptoms) {

            if (selectedSymptoms.includes(symptom)) {
                score++;
            }

        }

        if (score >= 2) {

            matchedRules.push({
                condition: rule.condition,
                score: score,
                total: rule.symptoms.length,
                advice: rule.advice
            });

        }

    }


    // Sort matching rules

    matchedRules.sort((a, b) => b.score - a.score);


    // Display results

    if (matchedRules.length > 0) {

        let output = `
            <h3>Assessment Results</h3>
            <p>
            These educational patterns matched some
            of your selected symptoms:
            </p>
        `;

        matchedRules.slice(0, 5).forEach(match => {

            output += `
                <div class="result-card">

                    <h4>${match.condition}</h4>

                    <p>
                    Matching features:
                    ${match.score} out of ${match.total}
                    </p>

                    <p>
                    <b>General Guidance:</b>
                    ${match.advice}
                    </p>

                </div>
            `;

        });

        result.innerHTML = output;

    }

    else {

        result.innerHTML = `
            <h3>No Matching Pattern Found</h3>

            <p>
            The selected symptoms do not match the
            predefined patterns in this educational
            expert system.
            </p>

            <p>
            Please consult a qualified healthcare
            professional.
            </p>
        `;

    }


    // Disclaimer

    result.innerHTML += `
        <div class="result-note">

            <b>Important Medical Disclaimer</b>

            <p>
            These are educational symptom associations,
            not confirmed diagnoses or probabilities.
            This website cannot rule out serious conditions
            and does not prescribe medicines.
            </p>

        </div>
    `;

});


// 6. RESET

form.addEventListener("reset", function() {

    result.innerHTML = "";

});
