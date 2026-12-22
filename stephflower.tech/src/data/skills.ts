export type Skill = {
    name:     string;
    icon?:    string;
    problem?: string;
}

export type SkillCategory = {
    name:   string;
    area:   string;
    icon:   string;
    skills: Skill[];
}

export const skillCategories: SkillCategory[] = [
    {
        name: 'Display adapters',
        area: 'Frontend development',
        icon: '/deviceManager/display.png',
        skills: [
            { name: 'TypeScript' },
            { name: 'Vue.js' },
            { name: 'React' },
        ],
    },
    {
        name: 'Portable devices',
        area: 'Native Android development',
        icon: '/deviceManager/phone.png',
        skills: [
            { name: 'Kotlin (Jetpack Compose)' },
        ],
    },
    {
        name: 'System devices',
        area: 'Backend development',
        icon: '/deviceManager/chip.png',
        skills: [
            { name: 'Java' },
            { name: 'Rust' },
            { name: 'Python' },
        ],
    },
    {
        name: 'Sound, video and game controllers',
        area: 'Games and consoles',
        icon: '/deviceManager/gamepad.png',
        skills: [
            { name: 'C# (Unity and Monogame)' },
            { name: 'Handheld game console modding' },
            { name: 'ROM hacking' },
        ],
    },
    {
        name: 'Other devices',
        area: 'Unknown',
        icon: '/deviceManager/unknown.png',
        skills: [
            {
                name: 'Telling robots to do code for me',
                icon: '/deviceManager/robot.png',
                problem: 'This device is writing code by itself. (Code 10)',
            },
        ],
    },
];
