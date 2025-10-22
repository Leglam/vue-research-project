<script setup lang="ts">
const hello = inject<any>("$helloWorld");

const handleClicked = () => {
  hello.show("Hi there!");
};
</script>

<template>
  <div>
    <h1>Home Page</h1>
    <RouterLink to="/about">Go to About</RouterLink>
  </div>
  <button @click="handleClicked">คลิกสิ</button>
</template>
