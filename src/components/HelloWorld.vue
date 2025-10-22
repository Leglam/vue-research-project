<script setup lang="ts">
defineProps<{ msg: string }>();
const emit = defineEmits<{
  (e: "close"): void;
}>();

const count = ref(0);

const handleClick = () => {
  count.value++;
  emit("close");
};
</script>

<template>
  <div class="modal">
    <h1>{{ msg }}</h1>
    <div class="card">
      <button type="button" @click="handleClick">count is {{ count }}</button>
    </div>
  </div>
</template>

<style scoped>
.modal {
  background-color: rgba(12, 12, 12, 0.877);
  position: fixed;
  left: 0;
  top: 0;
  width: 100vw;
  height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}
</style>
