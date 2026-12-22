export type DeviceIconName = 'display' | 'phone' | 'chip' | 'gamepad' | 'unknown' | 'robot';

export type Skill = {
    name:     string;
    icon?:    DeviceIconName;
    problem?: string;
}

export type SkillCategory = {
    name:   string;
    area:   string;
    icon:   DeviceIconName;
    skills: Skill[];
}

export const skillCategories: SkillCategory[] = [
    {
        name: 'Display adapters',
        area: 'Frontend development',
        icon: 'display',
        skills: [
            { name: 'TypeScript' },
            { name: 'Vue.js' },
            { name: 'React' },
        ],
    },
    {
        name: 'Portable devices',
        area: 'Native Android development',
        icon: 'phone',
        skills: [
            { name: 'Kotlin (Jetpack Compose)' },
        ],
    },
    {
        name: 'System devices',
        area: 'Backend development',
        icon: 'chip',
        skills: [
            { name: 'Java' },
            { name: 'Rust' },
            { name: 'Python' },
        ],
    },
    {
        name: 'Sound, video and game controllers',
        area: 'Games and consoles',
        icon: 'gamepad',
        skills: [
            { name: 'C# (Unity and Monogame)' },
            { name: 'Handheld game console modding' },
            { name: 'ROM hacking' },
        ],
    },
    {
        name: 'Other devices',
        area: 'Unknown',
        icon: 'unknown',
        skills: [
            {
                name: 'Telling robots to do code for me',
                icon: 'robot',
                problem: 'This device is writing code by itself. (Code 10)',
            },
        ],
    },
];
