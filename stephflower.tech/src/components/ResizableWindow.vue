<template>

	<div class="window">
        <div class="title-bar no-user-select" :draggable="draggable" @drag="dragging">
            <div class="title-bar-text"> {{ props.title }} </div>
            <div class="title-bar-controls">
                <button aria-label="Minimize" @click="$emit('hide')"></button>
                <button aria-label="Maximize"></button>
                <button aria-label="Close" @click="$emit('close')"></button>
            </div>
        </div>
        <div class="window-body">
			window content, remove me
                <slot/>
        </div>
    </div>

</template>

<script setup lang="ts">
import "98.css";

const props = defineProps<{
	title:     string,
	minw:      number,
	draggable: boolean,
}>();

const emit = defineEmits<{
	'onFocus': [],
	'hide':    [],
	'close':   [],
}>();

function dragging(event: DragEvent) {
	console.log(event);
}


</script>

<style scoped>

.no-user-select {
	user-select: none;
}

</style>