<template>
    <svg class="device-icon" viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true">
        <rect v-for="([x, y, w, h, fill], index) in shapes"
            :key="index"
            :x="x"
            :y="y"
            :width="w"
            :height="h"
            :fill="fill" />
    </svg>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import type { DeviceIconName } from '@/data/skills';

type Shape = [x: number, y: number, w: number, h: number, fill: string];

const props = defineProps<{
    name:     DeviceIconName;
    warning?: boolean;
}>();

const icons: Record<DeviceIconName, Shape[]> = {
    display: [
        [1, 1, 14, 11, '#000'],
        [2, 2, 12, 9, '#c0c0c0'],
        [3, 3, 10, 7, '#008080'],
        [4, 4, 3, 1, '#8bf7f5'],
        [6, 12, 4, 1, '#808080'],
        [3, 13, 10, 2, '#000'],
        [4, 13, 8, 1, '#c0c0c0'],
    ],
    phone: [
        [4, 0, 9, 16, '#000'],
        [5, 1, 7, 14, '#c0c0c0'],
        [6, 3, 5, 6, '#9cfcae'],
        [6, 10, 1, 1, '#000'],
        [8, 10, 1, 1, '#000'],
        [10, 10, 1, 1, '#000'],
        [6, 12, 1, 1, '#000'],
        [8, 12, 1, 1, '#000'],
        [10, 12, 1, 1, '#000'],
    ],
    chip: [
        [1, 3, 14, 1, '#808080'],
        [1, 6, 14, 1, '#808080'],
        [1, 9, 14, 1, '#808080'],
        [1, 12, 14, 1, '#808080'],
        [3, 1, 10, 14, '#000'],
        [4, 2, 8, 12, '#404040'],
        [5, 3, 2, 2, '#f9abf9'],
        [6, 8, 4, 1, '#c0c0c0'],
        [6, 10, 4, 1, '#c0c0c0'],
    ],
    gamepad: [
        [1, 4, 14, 9, '#000'],
        [2, 5, 12, 7, '#c0c0c0'],
        [4, 6, 1, 5, '#000'],
        [3, 8, 3, 1, '#000'],
        [7, 9, 2, 1, '#808080'],
        [10, 9, 1, 2, '#f00'],
        [12, 7, 1, 2, '#f00'],
    ],
    unknown: [
        [4, 1, 8, 3, '#000'],
        [3, 2, 4, 4, '#000'],
        [9, 2, 4, 6, '#000'],
        [6, 6, 5, 5, '#000'],
        [6, 11, 5, 5, '#000'],
        [5, 2, 6, 1, '#f5e400'],
        [4, 3, 2, 2, '#f5e400'],
        [10, 3, 2, 4, '#f5e400'],
        [7, 7, 3, 3, '#f5e400'],
        [9, 6, 2, 1, '#f5e400'],
        [7, 12, 3, 3, '#f5e400'],
    ],
    robot: [
        [7, 0, 2, 3, '#000'],
        [2, 3, 12, 10, '#000'],
        [3, 4, 10, 8, '#c0c0c0'],
        [0, 6, 2, 4, '#808080'],
        [14, 6, 2, 4, '#808080'],
        [4, 6, 3, 2, '#1084d0'],
        [9, 6, 3, 2, '#1084d0'],
        [5, 10, 6, 1, '#000'],
        [5, 13, 6, 2, '#808080'],
    ],
};

const warningBadge: Shape[] = [
    [0, 9, 5, 7, '#000'],
    [1, 10, 3, 5, '#f5e400'],
    [2, 10, 1, 3, '#000'],
    [2, 14, 1, 1, '#000'],
];

const shapes = computed(() => props.warning ? [...icons[props.name], ...warningBadge] : icons[props.name]);

</script>

<style scoped>

.device-icon {
    flex: none;
    width: 16px;
    height: 16px;
}

</style>
