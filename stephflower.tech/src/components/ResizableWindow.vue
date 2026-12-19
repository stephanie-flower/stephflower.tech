<template>

	<div class="window resizable-window" :style="style" @pointerdown="$emit('onFocus')">
        <div class="title-bar" @pointerdown="startDrag">
            <div class="title-bar-text"> {{ props.title }} </div>
            <div class="title-bar-controls">
                <button aria-label="Minimize" @click="$emit('hide')"></button>
                <button aria-label="Maximize"></button>
                <button aria-label="Close" @click="$emit('close')"></button>
            </div>
        </div>
        <div class="window-body">
            <slot/>
        </div>
        <div v-for="edge in edges"
            :key="edge"
            class="resize-handle"
            :class="`resize-${edge}`"
            @pointerdown="startResize($event, edge)" />
    </div>

</template>

<script setup lang="ts">
import "98.css";
import { computed, reactive } from 'vue';

const props = withDefaults(defineProps<{
	title:  string,
	minw?:  number,
	minh?:  number,
	initw?: number,
	inith?: number,
}>(), {
	minw:  200,
	minh:  150,
	initw: 260,
	inith: 460,
});

defineEmits<{
	'onFocus': [],
	'hide':    [],
	'close':   [],
}>();

// which sides each handle moves: n(orth), e(ast), s(outh), w(est)
const edges = ['n', 'e', 's', 'w', 'ne', 'se', 'sw', 'nw'] as const;
type Edge = typeof edges[number];

// how much of the title bar must stay on screen, so the window can't get lost
const keepVisible = 60;

const startY = 20;
const taskbarHeight = 32;

const rect = reactive({
	x: 110,
	y: startY,
	w: Math.max(props.initw, props.minw),
	// don't open behind the taskbar on short screens
	h: Math.max(props.minh, Math.min(props.inith, window.innerHeight - taskbarHeight - startY)),
});

const style = computed(() => ({
	left:   `${rect.x}px`,
	top:    `${rect.y}px`,
	width:  `${rect.w}px`,
	height: `${rect.h}px`,
}));

function clamp(value: number, min: number, max: number): number {
	return Math.max(min, Math.min(max, value));
}

// calls onMove with the distance from the starting point until the pointer is released
function trackPointer(event: PointerEvent, onMove: (dx: number, dy: number) => void) {
	if (event.button !== 0) return;
	event.preventDefault();

	const target = event.currentTarget as HTMLElement;
	target.setPointerCapture(event.pointerId);

	const move = (e: PointerEvent) => onMove(e.clientX - event.clientX, e.clientY - event.clientY);
	const stop = () => {
		target.removeEventListener('pointermove', move);
		target.removeEventListener('lostpointercapture', stop);
	};
	target.addEventListener('pointermove', move);
	target.addEventListener('lostpointercapture', stop);
}

function startDrag(event: PointerEvent) {
	if ((event.target as HTMLElement).closest('button')) return;

	const start = { ...rect };
	trackPointer(event, (dx, dy) => {
		rect.x = clamp(start.x + dx, keepVisible - rect.w, window.innerWidth - keepVisible);
		rect.y = clamp(start.y + dy, 0, window.innerHeight - keepVisible);
	});
}

function startResize(event: PointerEvent, edge: Edge) {
	const start = { ...rect };
	trackPointer(event, (dx, dy) => {
		if (edge.includes('e')) rect.w = Math.max(props.minw, start.w + dx);
		if (edge.includes('s')) rect.h = Math.max(props.minh, start.h + dy);
		// the top and left edges move the window too, so the opposite edge stays put
		if (edge.includes('w')) {
			rect.w = Math.max(props.minw, start.w - dx);
			rect.x = start.x + start.w - rect.w;
		}
		if (edge.includes('n')) {
			rect.h = clamp(start.h - dy, props.minh, start.y + start.h);
			rect.y = start.y + start.h - rect.h;
		}
	});
}

</script>

<style scoped>

.resizable-window {
	position: absolute;
	display: flex;
	flex-direction: column;
}

.title-bar {
	flex: none;
	user-select: none;
	touch-action: none;
}

.window-body {
	flex: 1;
	min-height: 0;
	margin: 2px;
}

.resize-handle {
	position: absolute;
	touch-action: none;
}

.resize-n, .resize-s {
	left: 0;
	right: 0;
	height: 5px;
	cursor: ns-resize;
}

.resize-e, .resize-w {
	top: 0;
	bottom: 0;
	width: 5px;
	cursor: ew-resize;
}

.resize-ne, .resize-se, .resize-sw, .resize-nw {
	width: 12px;
	height: 12px;
}

.resize-n, .resize-ne, .resize-nw { top: -2px; }
.resize-s, .resize-se, .resize-sw { bottom: -2px; }
.resize-e, .resize-ne, .resize-se { right: -2px; }
.resize-w, .resize-sw, .resize-nw { left: -2px; }

.resize-ne, .resize-sw { cursor: nesw-resize; }
.resize-se, .resize-nw { cursor: nwse-resize; }

/* the top right corner sits next to the close button */
.resize-ne { width: 5px; height: 5px; }

</style>
