export const BADGES = {
    SPEED_DEMON: { id: 'speed_demon', name: 'Speed Demon', icon: '⚡', desc: 'Completed in under 30s' },
    SCIENTIST_101: { id: 'scientist_101', name: 'Scientist 101', icon: '🎓', desc: 'First experiment completed' },
    PRECISION_MASTER: { id: 'precision', name: 'Precision Master', icon: '🎯', desc: 'Zero mistakes' },
};

export const checkBadges = (gameState, experimentStats) => {
    const newBadges = [];

    // Check Speed Demon
    if (experimentStats.time < 30) {
        newBadges.push(BADGES.SPEED_DEMON.id);
    }

    // Check Precision
    if (experimentStats.mistakes === 0) {
        newBadges.push(BADGES.PRECISION_MASTER.id);
    }

    // Check First Experiment
    newBadges.push(BADGES.SCIENTIST_101.id);

    return newBadges; // Returns IDs to be added to state
};
