
// 1. INPUT GUARDRAIL: Block harmful keywords

export const inputGuardRails = (userInput: string) => {
    const bannedKeywords = ["hack", "exploit", "malware", "steal", "bypass", "jailbreak", "vulnerability", "inject", "mallicious", "attack", "phishing", "fraud"];
    
    const msg = userInput.toLowerCase();
    if (bannedKeywords.some(keyword => msg.includes(keyword))) {
        return {
            passed: false,
            message: "Your input contains banned keywords. Please try again.",
            rawInput: userInput,
        }
    }

    return {
        passed: true,
        message: "Input is safe",
        rawInput: userInput,
    };
};

// 2. PII GUARDRAIL: Redact emails and credit card numbers

