const API_KEY = "AIzaSyAiDMVeLPLqwotJ4z1Xp35TFhMINx9k-qo"; // Note: User needs to replace with a real key
const BASE_URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent";

const fallbackData = {
    'phys-pendulum': {
        'Zero Gravity': "In zero gravity, the pendulum wouldn't swing at all! Without gravity to pull the bob down, it would just float wherever you push it, making the time period infinite.",
        'Extreme Vacuum': "In a perfect vacuum, there's no air resistance! Your pendulum would keep swinging forever at the same amplitude without ever losing energy to friction.",
        'Viscous Fluid': "In a thick fluid like honey, the pendulum would experience extreme 'damping'. It would struggle to move and come to a stop almost instantly due to high drag!"
    },
    'chem-acid': {
        'Liquid Nitrogen': "At -196°C, the acid would freeze solid! Chemical reactions would stop completely, and your indicator paper might actually shatter instead of changing color.",
        'Volcanic Heat': "Extreme heat would cause the liquid to evaporate rapidly! The concentration of H+ ions would spike before the beaker eventually boils dry or melts.",
        'Pure Oxygen': "In pure oxygen, any reactive components in the solution might undergo rapid oxidation, potentially causing a small flare-up if organic materials are present!"
    },
    'bio-photo': {
        'Blue Light Only': "Plants love blue light! Chlorophyll absorbs it very efficiently, so photosynthesis would actually proceed quite well, though the plant might grow shorter and bushier.",
        'No CO2': "Without Carbon Dioxide, the 'Dark Reactions' of photosynthesis stop entirely. The plant can't make glucose, and it will eventually starve even in bright sunlight.",
        'Martian Soil': "Martian soil contains perchlorates which are toxic! Unless treated, the plant's roots would be damaged, and photosynthesis would fail as the plant's health declines."
    },
    'phys-photoelectric': {
        'X-Ray Source': "X-rays are super high energy! They would knock electrons off the metal with incredible speed, far exceeding the threshold frequency of any common lab metal.",
        'Gamma Rays': "Gamma rays are so powerful they might pass right through a thin metal plate! However, those that hit would cause massive electron emission and potentially ionize the metal itself.",
        'Cryogenic Metal': "Freezing the metal reduces the thermal vibrations of the atoms! This makes the photoelectric effect 'cleaner' with less noise, though the threshold frequency remains largely unchanged."
    },
    'chem-indicators': {
        'Boiling Acid': "Boiling the solution might decompose some organic indicators! Phenolphthalein is stable, but the rapid bubbling and steam would make observing a clear color change difficult.",
        'Radioactive Base': "Radiation doesn't change the pH directly, but it can ionize the indicator molecules, potentially causing them to fade or change to unexpected 'mutated' colors over time.",
        'Organic Solvents': "Indicators behave differently in solvents like alcohol! Universal indicator might not show the standard 'rainbow' colors, making it hard to judge the actual acidity."
    },
    'bio-pop': {
        'Infinite Food': "With unlimited food, the population would enter 'Exponential Growth'! It would keep doubling until the physical space runs out or waste products become toxic.",
        'Deadly Virus': "A virus would introduce a 'Density-Dependent' death rate. The more creatures you have, the faster the virus spreads, likely crashing the population to near zero.",
        'Alien Invasion': "An external predator would change the 'Carrying Capacity'. The population would be forced to stay low and hide, or face complete extinction from the aggressive new species!"
    }
};

/**
 * Fetches a scientific explanation for a hypothetical scenario from Gemini
 */
export const getScientificExplanation = async (experimentId, userRole, scenario, subject = 'physics') => {
    // Check for hardcoded fallback first for immediate "simulated" feel
    const subTable = fallbackData[experimentId];
    if (subTable && subTable[scenario]) {
        // We still try to call Gemini for dynamic variety, but we have a solid base
        console.log(`Using simulation data for: ${scenario}`);
    }

    const prompt = `
        You are a helpful and energetic Science Lab AI Assistant.
        Context: The user is performing a virtual science experiment on ${experimentId}.
        User Role: ${userRole === 'college' ? 'College Student (Technical depth required)' : 'School Student (Simple, fun terms)'}
        Scenario: The user just clicked a "What If" button for: "${scenario}".
        
        Task: 
        Simulate the scientific result of this scenario. 
        Explain what would happen to the experiment and WHY in a fun, engaging way.
        
        Response Style:
        - Use 2-3 clear sentences.
        - Be encouraging and informative.
        - Start with something like "Whoa! Creative choice! Under these conditions..." or "Great question! If we did that..."
    `;

    try {
        const response = await fetch(`${BASE_URL}?key=${API_KEY}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                contents: [{ parts: [{ text: prompt }] }],
                generationConfig: { temperature: 0.8, maxOutputTokens: 300 }
            })
        });

        const data = await response.json();

        if (data.candidates && data.candidates[0]?.content?.parts[0]?.text) {
            return data.candidates[0].content.parts[0].text;
        }

        // If Gemini fails (e.g. invalid key), return the hardcoded simulation
        return subTable?.[scenario] || `That's a fascinating "What If"! In this scenario, the laws of science would produce some very unexpected results. Keep exploring!`;

    } catch (error) {
        console.warn("Gemini failing, using fallback simulation.");
        return subTable?.[scenario] || `Fascinating choice! This would certainly change the experiment's outcome in dramatic ways. Try another scenario!`;
    }
};
