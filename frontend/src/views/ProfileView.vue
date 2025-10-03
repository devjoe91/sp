<template>
    <div class="space-y-6">
        <!-- Page Title -->
        <div class="text-2xl sm:text-3xl font-bold text-primary-text dark:text-white tracking-tight">
            My Profile
        </div>

        <!-- Profile Card -->
        <div class="bg-white dark:bg-gray-800 shadow-lg rounded-2xl p-6 sm:p-8 transition-all duration-300">
            <!-- Loading -->
            <div v-if="loading" class="flex items-center justify-center py-8">
                <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-primary dark:border-primary-dark"></div>
            </div>

            <!-- Error -->
            <div v-else-if="error" class="text-red-500 dark:text-red-400 text-center">
                {{ error }}
            </div>

            <!-- Profile Info -->
            <div v-else class="space-y-6">
                <!-- Name Section -->
                <div>
                    <h3
                        class="bg-gradient-to-r from-blue-500 to-indigo-500 text-white text-sm font-semibold px-4 py-2 rounded-t-md shadow">
                        Name
                    </h3>
                    <div
                        class="bg-gray-50 dark:bg-gray-700 text-gray-800 dark:text-gray-200 px-4 py-3 rounded-b-md shadow-inner text-lg font-medium">
                        {{ aboutName }}
                    </div>
                </div>

                <!-- Hobbies Section -->
                <div>
                    <h3
                        class="bg-gradient-to-r from-pink-500 to-purple-500 text-white text-sm font-semibold px-4 py-2 rounded-t-md shadow">
                        Hobbies
                    </h3>
                    <div class="bg-gray-100 dark:bg-gray-700 rounded-b-md p-4 shadow-inner">
                        <ul class="space-y-3">
                            <li v-for="(hobby, index) in aboutHobbies" :key="index"
                                class="flex items-center text-gray-800 dark:text-gray-100 text-base">
                                <span class="mr-3 text-xl">
                                    {{ getHobbyIcon(hobby) }}
                                </span>
                                <span>{{ hobby }}</span>
                            </li>
                        </ul>
                    </div>
                </div>
                <!-- Hobbies from database -->
                <div>
                    <h3
                        class="bg-gradient-to-r from-pink-500 to-purple-500 text-white text-sm font-semibold px-4 py-2 rounded-t-md shadow">
                        Hobbies from database
                    </h3>
                    <div class="bg-gray-100 dark:bg-gray-700 rounded-b-md p-4 shadow-inner">
                        <ul class="space-y-3">
                            <li v-for="hobby in hobbies" :key="hobby.id"
                                class="flex flex-col text-gray-800 dark:text-gray-100 text-base">
                                <div>
                                    {{ hobby.name }}
                                </div>

                            </li>
                        </ul>
                    </div>
                </div>

            </div>
        </div>

    </div>
</template>

<script setup lang="ts">
import { computed, ref, onMounted } from 'vue'
import { useTitle } from '@/composables/ui/useTitle'
import { hobbiesApi } from '@/services/api'
import { profileApi } from '@/services/api'


const appTitle = computed(() => process.env.VUE_APP_TITLE || 'SP Team Template')
useTitle(`${appTitle.value} - About`)

const aboutName = ref('')
const aboutHobbies = ref<string[]>([])
const loading = ref(true)
const error = ref('')
const hobbies = ref<Hobby[]>([])

interface Hobby {
    id: number;
    name: string;
    created_at: string | null;
    updated_at: string | null;
}

// Optional: icon mapping
const getHobbyIcon = (hobby: string) => {
    const icons: Record<string, string> = {
        'Play Instruments': '🎵',
        'Play Intruments': '🎸',
        'Long rides': '🛵',
        'Watching Movies': '🎬',
    }
    return icons[hobby] || '✨'
}
const getHobbies = async () => {
    try {
        loading.value = true
        error.value = ''
        const response = await hobbiesApi.getMessage()
        console.log('Hobbies response:', response) 
        hobbies.value = response 
    } catch (err) {
        error.value = 'Failed to fetch hobbies from Laravel API'
        console.error('API Error:', err)
    } finally {
        loading.value = false
    }
}

const fetchApiMessage = async () => {
    try {
        loading.value = true
        error.value = ''
        const response = await profileApi.getMessage()
        aboutName.value = response.name
        aboutHobbies.value = response.hobbies
    } catch (err) {
        error.value = 'Failed to fetch message from Laravel API'
        console.error('API Error:', err)
    } finally {
        loading.value = false
    }
}

onMounted(() => {
    fetchApiMessage()
    getHobbies()
})
</script>
