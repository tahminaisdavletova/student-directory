<template>
    <input
      type="text"
      :value="value"
      @input="$emit('input', $event.target.value)"
      placeholder="Search student..."
    />
</template>

<style scoped>
    .search {
    padding: 10px;
    border-radius: 8px;
    border: 1px solid #ccc;
    width: 60%;
    max-width: 400px;
    font-size: 16px;
    }
</style>