<template>

    <div class="msn">
        <div class="menu">
            <span><u>F</u>ile</span>
            <span><u>A</u>ctions</span>
            <span><u>T</u>ools</span>
            <span><u>H</u>elp</span>
        </div>

        <div class="frame">
            <div class="me">
                <BuddyIcon class="me-icon" status="online" />
                <div>
                    <div class="me-label">My Status:</div>
                    <div><b class="me-name">Steph</b> (Online)</div>
                </div>
            </div>
            <div class="stripe"></div>

            <div class="contacts">
                <div class="watermark">
                    <BuddyIcon status="watermark" />
                    <BuddyIcon status="watermark" />
                </div>

                <div class="list">
                    <div class="mail"><img src="/explorer/mail.png" alt="" /> No new e-mail messages</div>

                    <div v-for="group in groups" :key="group.title">
                        <button class="group" :aria-expanded="group.open" @click="toggle(group.title)">
                            <span class="chevron" :class="{ closed: !group.open }">«</span>
                            {{ group.title }} ({{ group.friends.length }})
                        </button>
                        <template v-if="group.open">
                            <a v-for="friend in group.friends"
                                :key="friend.name"
                                class="friend"
                                :href="friend.url"
                                :title="friend.url"
                                target="_blank"
                                rel="noopener noreferrer">
                                <BuddyIcon class="friend-icon" :status="friend.online ? 'online' : 'offline'" />
                                <span>{{ friend.name }}<template v-if="friend.message"> ({{ friend.message }})</template></span>
                            </a>
                        </template>
                    </div>
                </div>
            </div>

            <div class="actions">
                <div class="actions-title"><span class="chevron closed">«</span> I want to...</div>
                <div v-for="action in actions" :key="action.text" class="action">
                    <span class="action-icon">{{ action.icon }}</span> {{ action.text }}
                </div>
            </div>
        </div>

        <div class="brand">
            <span class="brand-msn">msn</span>
            <svg class="butterfly" viewBox="0 0 32 28" aria-hidden="true">
                <ellipse cx="9" cy="9" rx="8" ry="5.5" fill="#2f6fd0" transform="rotate(35 9 9)" />
                <ellipse cx="23" cy="9" rx="8" ry="5.5" fill="#e8562a" transform="rotate(-35 23 9)" />
                <ellipse cx="11" cy="20" rx="6" ry="4.5" fill="#57a639" transform="rotate(-35 11 20)" />
                <ellipse cx="21" cy="20" rx="6" ry="4.5" fill="#f5c211" transform="rotate(35 21 20)" />
            </svg>
            <span class="brand-name">Messenger</span>
        </div>
        <div class="stripe"></div>
    </div>

</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import BuddyIcon from './BuddyIcon.vue';
import { friends } from '@/data/friends';

const closedGroups = ref<string[]>([]);

const sortedFriends = [...friends].sort((a, b) => a.name.localeCompare(b.name));

const groups = computed(() => [
    { title: 'Online',     friends: sortedFriends.filter((friend) => friend.online) },
    { title: 'Not Online', friends: sortedFriends.filter((friend) => !friend.online) },
].map((group) => ({ ...group, open: !closedGroups.value.includes(group.title) })));

function toggle(title: string) {
    closedGroups.value = closedGroups.value.includes(title)
        ? closedGroups.value.filter((closed) => closed !== title)
        : [...closedGroups.value, title];
}

// just for show, like the buttons in the Contact browser
const actions = [
    { icon: '+', text: 'Add a Contact' },
    { icon: '✉', text: 'Send an Instant Message' },
    { icon: '➜', text: 'Send a File or Photo' },
    { icon: '✆', text: 'Make a Phone Call' },
    { icon: '☺', text: 'Go to Chat Rooms' },
];

</script>

<style scoped>

.msn {
    height: 100%;
    display: flex;
    flex-direction: column;
    line-height: 1.4;
    user-select: none;
}

.menu {
    flex: none;
    display: flex;
    gap: 12px;
    padding: 2px 6px 4px;
}

.frame {
    flex: 1;
    min-height: 0;
    display: flex;
    flex-direction: column;
    background: white;
    border: 3px solid #5b7fd0;
    border-radius: 6px 6px 0 0;
    overflow: hidden;
}

.me {
    flex: none;
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 6px;
}

.me-icon {
    flex: none;
    width: 32px;
    height: 32px;
}

.me-label {
    color: #808080;
}

.me-name {
    font-size: 14px;
}

.stripe {
    flex: none;
    height: 3px;
    background: linear-gradient(90deg, #2f6fd0 0 40%, #e8562a 40% 60%, #57a639 60% 80%, #f5c211 80%);
}

.contacts {
    flex: 1;
    min-height: 0;
    position: relative;
    overflow: hidden;
}

.watermark {
    position: absolute;
    right: 4px;
    bottom: 0;
    display: flex;
    align-items: flex-end;
    pointer-events: none;
}

.watermark svg {
    width: 84px;
    height: 84px;
}

.watermark svg + svg {
    width: 112px;
    height: 112px;
    margin-left: -28px;
}

.list {
    position: relative;
    height: 100%;
    overflow-y: auto;
    padding: 4px;
}

.mail {
    display: flex;
    align-items: center;
    gap: 6px;
    width: fit-content;
    padding-right: 6px;
    color: white;
    background: navy;
}

.mail img {
    height: 16px;
}

/* undo the 98.css button look */
.group, .group:active, .group:focus {
    display: block;
    min-width: 0;
    min-height: 0;
    margin-top: 4px;
    padding: 0 2px;
    border: none;
    background: none;
    box-shadow: none;
    text-shadow: none;
    color: navy;
    font-weight: bold;
    cursor: pointer;
}

.group:focus-visible {
    outline: 1px dotted navy;
}

.chevron {
    display: inline-block;
    margin-right: 2px;
    transform: rotate(90deg);
}

.chevron.closed {
    transform: rotate(-90deg);
}

.friend {
    display: flex;
    align-items: center;
    gap: 6px;
    width: fit-content;
    max-width: 100%;
    margin-left: 18px;
    padding: 1px 4px 1px 2px;
    color: black;
    transition: none;
}

.friend span {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}

.friend:hover, .friend:focus-visible {
    color: white;
    background: navy;
    outline: none;
}

.friend-icon {
    flex: none;
    width: 16px;
    height: 16px;
}

.actions {
    flex: none;
    padding-bottom: 4px;
    background: #f0f4fc;
}

.actions-title {
    padding: 2px 6px;
    color: white;
    background: #7f9fe0;
    font-weight: bold;
}

.action {
    padding: 1px 6px;
    white-space: nowrap;
}

.action-icon {
    display: inline-block;
    width: 16px;
    color: #1c5f6e;
    text-align: center;
}

.brand {
    flex: none;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 4px;
    padding: 4px;
    background: white;
    font-family: Arial, sans-serif;
    font-size: 18px;
    white-space: nowrap;
    overflow: hidden;
}

.brand-msn {
    color: #1a4fa8;
    font-size: 26px;
    font-style: italic;
    font-weight: bold;
    line-height: 1;
}

.butterfly {
    flex: none;
    width: 26px;
}

</style>
