<template>
    <div>
        <main>
            <h1>Welcome to the Platform</h1>
            <NuxtLink to="/login">Get Started</NuxtLink>
        </main>


    </div>
</template>

<script setup lang="ts">
    definePageMeta({
        layout: 'default',
        title: 'Home'
    })
</script>