<template>
    <svg viewBox="0 0 32 32" aria-hidden="true">
        <defs>
            <radialGradient :id="id" cx="40%" cy="30%" r="75%">
                <stop offset="0" stop-color="#fff" />
                <stop offset="0.45" :stop-color="colours[status][0]" />
                <stop offset="1" :stop-color="colours[status][1]" />
            </radialGradient>
        </defs>
        <path d="M3 31c0-9 5-14 13-14s13 5 13 14z" :fill="`url(#${id})`" />
        <circle cx="16" cy="9.5" r="8" :fill="`url(#${id})`" />
    </svg>
</template>

<script setup lang="ts">

type Status = 'online' | 'offline' | 'watermark';

defineProps<{ status: Status }>();

const colours: Record<Status, [string, string]> = {
    online:    ['#5fb56b', '#1c5f6e'],
    offline:   ['#e07070', '#8c1c1c'],
    watermark: ['#e9eef8', '#c3d0ea'],
};

// gradients are looked up by id, so each icon needs its own
const id = `buddy-${Math.random().toString(36).slice(2)}`;

</script>
