// script.js
function analyzeURL() {
    const url = document.getElementById('urlInput').value.trim();
    const resultDiv = document.getElementById('result');
    
    if (!url) return alert("Please enter a URL");

    let score = 0;
    let flags = [];

    // Feature 1: Check for IP address instead of domain
    const ipPattern = /\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}/;
    if (ipPattern.test(url)) {
        score += 40;
        flags.push("Uses IP address instead of domain");
    }

    // Feature 2: Length check
    if (url.length > 75) {
        score += 20;
        flags.push("URL is unusually long");
    }

    // Feature 3: Check for "@" symbol
    if (url.includes('@')) {
        score += 30;
        flags.push("Contains '@' symbol (masking technique)");
    }

    // Feature 4: Subdomain count
    const dots = (url.match(/\./g) || []).length;
    if (dots > 3) {
        score += 20;
        flags.push("Too many subdomains");
    }

    // Feature 5: Suspicious keywords
    const keywords = ['login', 'verify', 'update', 'banking', 'secure', 'wp-content'];
    keywords.forEach(word => {
        if (url.toLowerCase().includes(word)) {
            score += 15;
            flags.push(`Contains sensitive keyword: "${word}"`);
        }
    });

    displayResult(score, flags);
}
// This is a simplified representation of how the AI "Predicts"
async function realAIPrediction(urlFeatures) {
    // 1. Load a pre-trained model (converted from Python to JSON)
    const model = await tf.loadLayersModel('model_js/model.json');

    // 2. Convert our URL features into a Tensor (AI-readable format)
    const inputTensor = tf.tensor2d([urlFeatures], [1, urlFeatures.length]);

    // 3. Let the AI decide (Inference)
    const prediction = model.predict(inputTensor);
    const score = prediction.dataSync()[0]; // Returns a value between 0 and 1

    return score; 
}

function displayResult(score, flags) {
    const resultDiv = document.getElementById('result');
    resultDiv.style.display = "block";
    
    if (score > 50) {
        resultDiv.className = "danger";
        resultDiv.innerHTML = `<strong>⚠️ High Risk (${score}%)</strong><br><small>${flags.join(', ')}</small>`;
    } else {
        resultDiv.className = "safe";
        resultDiv.innerHTML = `<strong>✅ Likely Safe (${score}%)</strong><br><small>No major red flags detected.</small>`;
    }
}
// This is now REAL AI logic
async function runRealAI() {
    // Load the brain you just trained
    const model = await tf.loadLayersModel('web_model/model.json');
    
    // Get the URL features (converted to numbers)
    const input = tf.tensor2d([ [75, 4, 1, 0] ]); // Example numbers
    
    // The AI actually calculates the probability
    const prediction = model.predict(input);
    const score = await prediction.data();
    
    console.log(`AI Certainty: ${score[0] * 100}%`);
}
// Add these "Pro" features to your analyzeURL function
function getEntropy(str) {
    const len = str.length;
    const freq = Array.from(str).reduce((acc, char) => {
        acc[char] = (acc[char] || 0) + 1;
        return acc;
    }, {});
    return Object.values(freq).reduce((sum, f) => {
        const p = f / len;
        return sum - p * Math.log2(p);
    }, 0);
}

async function proAnalysis(url) {
    let risk = 0;
    
    // 1. High Entropy (Is the URL "random" looking?)
    if (getEntropy(url) > 4.5) risk += 35;

    // 2. Punycode Check (Detects 'googIe.com' tricks)
    if (url.includes('xn--')) risk += 50;

    // 3. Real-Time Reputation (The 'Real' AI part)
    // You would call a real API here like Google Safe Browsing
    const isBlacklisted = await checkGlobalBlacklist(url);
    if (isBlacklisted) risk = 100;

    return risk;
}
async function checkGlobalDatabase(url) {
    const API_KEY = 'YOUR_GOOGLE_CLOUD_API_KEY';
    const apiURL = `https://safebrowsing.googleapis.com/v4/threatMatches:find?key=${API_KEY}`;
    
    const body = {
        "client": {"clientId": "my-phish-detector", "clientVersion": "1.0.0"},
        "threatInfo": {
            "threatTypes": ["MALWARE", "SOCIAL_ENGINEERING"],
            "platformTypes": ["ANY_PLATFORM"],
            "threatEntryTypes": ["URL"],
            "threatEntries": [{"url": url}]
        }
    };

    const response = await fetch(apiURL, { method: 'POST', body: JSON.stringify(body) });
    const data = await response.json();
    return data.matches ? true : false; // Returns true if the world knows it's a scam
}
function detectHomograph(url) {
    // Check for 'xn--' which indicates encoded non-latin characters
    if (url.includes("xn--")) return true; 
    
    // Check for "look-alike" Latin characters
    const suspiciousPairs = [['l', 'I'], ['0', 'O'], ['w', 'vv']];
    // ... logic to flag these visual similarities
    return false;
}
chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
    // Only scan when the page has finished loading
    if (changeInfo.status === 'complete' && tab.url) {
        const url = tab.url;
        
        // 1. Run your AI/Heuristic logic here
        const riskScore = calculateRisk(url); 

        if (riskScore > 70) {
            // 2. Alert the user immediately if it's dangerous
            chrome.notifications.create({
                type: 'basic',
                iconUrl: 'icon.png',
                title: '🚨 DANGER: Phishing Detected!',
                message: `The site ${url} looks highly suspicious. Proceed with extreme caution.`,
                priority: 2
            });
        }
    }
});
function getEntropy(str) {
    const len = str.length;
    const freq = Array.from(str).reduce((acc, char) => {
        acc[char] = (acc[char] || 0) + 1;
        return acc;
    }, {});
    return Object.values(freq).reduce((sum, f) => {
        const p = f / len;
        return sum - p * Math.log2(p);
    }, 0);
}

// Usage: If entropy is > 4.0, the URL is likely a randomly generated phishing link.