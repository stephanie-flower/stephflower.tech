<template>

    <div class="device-manager">
        <ul :key="treeKey" class="tree-view tree">
            <li>
                <details open>
                    <summary><span class="label"><img src="/desktopIcons/skills.png" alt="" /> Steph</span></summary>
                    <ul>
                        <li v-for="category in skillCategories" :key="category.name">
                            <details open>
                                <summary :title="category.area">
                                    <span class="label"><DeviceIcon :name="category.icon" /> {{ category.name }}</span>
                                </summary>
                                <ul>
                                    <li v-for="skill in category.skills" :key="skill.name">
                                        <a href="#"
                                            class="label device"
                                            :class="{ selected: selected?.skill === skill }"
                                            @focus="select(category, skill)"
                                            @click.prevent="select(category, skill)"
                                            @dblclick="dialog = 'properties'"
                                            @keydown.enter.prevent="dialog = 'properties'">
                                            <DeviceIcon :name="skill.icon ?? category.icon" :warning="!!skill.problem" />
                                            <span>{{ skill.name }}</span>
                                        </a>
                                    </li>
                                </ul>
                            </details>
                        </li>
                    </ul>
                </details>
            </li>
        </ul>

        <div class="buttons">
            <button :disabled="!selected" @click="dialog = 'properties'">Properties</button>
            <button @click="refresh">Refresh</button>
            <button :disabled="!selected" @click="dialog = 'remove'">Remove</button>
        </div>

        <div v-if="selected && dialog" class="overlay" @keydown.esc="dialog = null">
            <div class="window dialog" role="dialog" aria-modal="true" :aria-label="dialogTitle">
                <div class="title-bar">
                    <div class="title-bar-text">{{ dialogTitle }}</div>
                    <div class="title-bar-controls">
                        <button aria-label="Close" @click="dialog = null"></button>
                    </div>
                </div>
                <div class="window-body">
                    <template v-if="dialog === 'properties'">
                        <div class="dialog-heading">
                            <DeviceIcon class="dialog-icon" :name="selected.skill.icon ?? selected.category.icon" :warning="!!selected.skill.problem" />
                            <b>{{ selected.skill.name }}</b>
                        </div>
                        <dl>
                            <dt>Device type:</dt>
                            <dd>{{ selected.category.name }}</dd>
                            <dt>Used for:</dt>
                            <dd>{{ selected.category.area }}</dd>
                        </dl>
                        <fieldset>
                            <legend>Device status</legend>
                            {{ selected.skill.problem ?? 'This device is working properly.' }}
                        </fieldset>
                    </template>
                    <p v-else>{{ selected.skill.name }} is in use and cannot be removed.</p>
                    <div class="dialog-buttons">
                        <button ref="okButton" @click="dialog = null">OK</button>
                    </div>
                </div>
            </div>
        </div>
    </div>

</template>

<script setup lang="ts">
import '98.css';
import { computed, nextTick, ref, shallowRef, watch } from 'vue';
import DeviceIcon from './DeviceIcon.vue';
import { skillCategories, type Skill, type SkillCategory } from '@/data/skills';

type Dialog = 'properties' | 'remove';

const selected = shallowRef<{ category: SkillCategory, skill: Skill } | null>(null);
const dialog = ref<Dialog | null>(null);
const okButton = ref<HTMLButtonElement | null>(null);
const treeKey = ref(0);

const dialogTitle = computed(() => {
    if (dialog.value === 'remove') {
        return 'Confirm Device Removal';
    }
    return `${selected.value?.skill.name} Properties`;
});

function select(category: SkillCategory, skill: Skill) {
    selected.value = { category, skill };
}

function refresh() {
    selected.value = null;
    treeKey.value += 1;
}

watch(dialog, async (current) => {
    if (current) {
        await nextTick();
        okButton.value?.focus();
    }
});

</script>

<style scoped>

.device-manager {
    position: relative;
    box-sizing: border-box;
    height: 100%;
    padding: 8px;
    display: flex;
    flex-direction: column;
    gap: 8px;
    line-height: 16px;
    user-select: none;
}

.tree {
    flex: 1;
    min-height: 0;
    overflow: auto;
}

.label {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    vertical-align: top;
}

.label img {
    width: 16px;
    height: 16px;
}

.tree summary::before {
    margin-top: 3px;
}

.tree .device {
    color: black;
    cursor: default;
    transition: none;
}

.tree .device:hover, .tree .device:focus {
    color: black;
    background: none;
    outline: none;
}

.device span {
    padding: 0 2px;
}

.device.selected span {
    color: white;
    background: navy;
}

.buttons {
    flex: none;
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
}

.overlay {
    position: absolute;
    inset: 0;
    z-index: 2;
    display: flex;
    align-items: center;
    justify-content: center;
}

.dialog {
    width: 270px;
    max-width: 95%;
}

.dialog .title-bar-text {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}

.dialog-heading {
    display: flex;
    align-items: center;
    gap: 10px;
}

.dialog-icon {
    width: 32px;
    height: 32px;
}

dl {
    display: grid;
    grid-template-columns: auto 1fr;
    gap: 4px 12px;
    margin: 12px 0;
}

dd {
    margin: 0;
}

.dialog-buttons {
    display: flex;
    justify-content: flex-end;
    margin-top: 12px;
}

</style>
