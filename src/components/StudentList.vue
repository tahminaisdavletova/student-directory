<template>
  <div class="students-grid">
    <StudentCard
      v-for="student in students"
      :key="student.id"
      :student="student"
      @edit="$emit('edit', student)"
      @delete="$emit('delete', student.id)"
    />
  </div>
</template>

<script setup>
import StudentCard from "./StudentCard.vue";
defineProps(["students"]);
</script>

<style scoped>
.students-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
  padding: 30px;
}
</style>