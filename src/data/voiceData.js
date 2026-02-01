export const personas = {
    physics: {
        name: "Dr. Atom",
        icon: "/cartoon_assets/dr_atom.png",
        color: "var(--color-electric-purple)",
        greeting: "Quantum greetings! I am Dr. Atom. Ready to explore the laws of physics?",
    },
    chemistry: {
        name: "Chemi the Cat",
        icon: "/cartoon_assets/chemi.png",
        color: "var(--color-toy-red)",
        greeting: "Purr-fect timing! I'm Chemi. Together, we'll master the art of molecules!",
    },
    biology: {
        name: "Bio-Bunny",
        icon: "/cartoon_assets/bio_bunny.png",
        color: "var(--color-toxic-green)",
        greeting: "Hop into science! I'm Bio-Bunny. Let's dig into the mysteries of life!",
    },
    general: {
        name: "Proton",
        icon: "/cartoon_assets/proton.png",
        color: "var(--color-sunny-yellow)",
        greeting: "Hey there! I'm Proton. I'll be your lab partner today!",
    }
};

export const responses = [
    {
        keywords: ["hello", "hi", "hey"],
        getReply: (subject) => personas[subject]?.greeting || personas.general.greeting
    },
    {
        keywords: ["thank you", "thanks"],
        getReply: () => "You're welcome! Scientific cooperation is key."
    },
    {
        keywords: ["reset", "restart", "clear"],
        getReply: () => "Initializing reset sequence. All parameters restored to default."
    },
    {
        keywords: ["what is pendulum", "define pendulum"],
        getReply: () => "A simple pendulum is a device that is made by attaching a heavy ball (bob) to a rigid (unstretched) string and suspending it from a fixed base"
    },
    {
        keywords: ["what is photosynthesis", "define photosynthesis"],
        getReply: () => "The process by which plants make their own food is called photosynthesis"
    },
    {
        keywords: ["what is acid-base indicators", "what is acid-base indicator", "define acid-base indicator"],
        getReply: () => "Substances used to determine whether a solution is acidic or basic are called acid-base indicators"
    },
    {
        keywords: ["working of pendulum"],
        getReply: () => "A weight (bob) suspended from a fixed point oscillates in a regular pattern due to the force of gravity"
    },
    {
        keywords: ["working of photosynthesis"],
        getReply: () => "Plants use sunlight to convert water and carbon dioxide into food (glucose) and oxygen."
    },
    {
        keywords: ["working of indicators", "working of indicator"],
        getReply: () => "It identifies whether a solution is acidic or basic by changing its color or odor depending on its pH level"
    },
    {
        keywords: ["what", "do", "how"],
        getReply: (subject) => {
            if (subject === 'physics') return "Observe the forces at play. Adjust the length or mass to see how gravity influences the system.";
            if (subject === 'chemistry') return "You can test different substances. Drag them into the beaker and observe the color change.";
            if (subject === 'biology') return "Interact with the biological samples to see how they react to environmental changes.";
            return "Follow the on-screen instructions to proceed with the experiment.";
        }
    },
    {
        keywords: ["pendulum", "swing", "gravity"],
        getReply: () => "The period of a pendulum is determined by its length and the local acceleration due to gravity. The mass does not affect the period!"
    },
    {
        keywords: ["acid", "base", "ph", "litmus"],
        getReply: () => "Acids turn blue litmus red. Bases turn red litmus blue. Neutral solutions like pure water cause no change."
    },
    {
        keywords: ["photosynthesis", "light", "plant"],
        getReply: () => "Photosynthesis converts light energy into chemical energy. Carbon dioxide and water are transformed into glucose and oxygen."
    },
    {
        keywords: ["photoelectric", "photon", "electron"],
        getReply: () => "The photoelectric effect occurs when light shines on a material and causes it to emit electrons. It proved light behaves like a particle!"
    },
    {
        keywords: ["population", "growth", "dna"],
        getReply: () => "Population dynamics are influenced by birth rates, death rates, and environmental carrying capacity."
    }
];
