export function calculateMatch(resumeSkills, jobRequiredSkills) {
    if (!resumeSkills || !jobRequiredSkills) return 0;

    const resumeSet = new Set(resumeSkills.map(s => s.toLowerCase()));
    const jobSet = new Set(jobRequiredSkills.map(s => s.toLowerCase()));

    const common = [...jobSet].filter(skill => resumeSet.has(skill));
    const percentage = (common.length / jobSet.size) * 100;

    return Math.round(percentage);
}
