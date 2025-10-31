<template>
    <div class="modal">
      <div class="form-box">
        <h3>{{ student ? "Edit Student" : "Add Student" }}</h3>
        <form @submit.prevent="save">
          <input v-model="form.name" placeholder="Name" required />
          <input v-model.number="form.age" type="number" placeholder="Age" required />
          <input v-model="form.group" placeholder="Group" required />
          <input v-model="form.email" type="email" placeholder="Email" required />
          <input v-model="form.avatar" placeholder="Avatar URL" required />
          <div class="btns">
            <button type="submit">Save</button>
            <button type="button" @click="$emit('close')">Close</button>
          </div>
        </form>
      </div>
    </div>
</template>
  
<script setup>
  import { reactive, watch } from "vue";
  const props = defineProps(["student"]);
  const emit = defineEmits(["save", "close"]);
  
  const form = reactive({
    name: "",
    age: "",
    group: "",
    email: "",
    avatar: "",
  });
  
  watch(
    () => props.student,
    (val) => {
      if (val) Object.assign(form, val);
    },
    { immediate: true }
  );
  
  const save = () => {
    emit("save", { ...form });
  };
</script>
  
<style scoped>
  .modal {
    position: fixed;
    inset: 0;
    background: rgba(0, 0, 0, 0.6);
    display: flex;
    justify-content: center;
    align-items: center;
  }
  .form-box {
    background: white;
    padding: 20px;
    border-radius: 10px;
    width: 300px;
    text-align: center;
  }
  input {
    width: 100%;
    margin: 8px 0;
    padding: 8px;
    border-radius: 6px;
    border: 1px solid #ccc;
  }
  .btns {
    display: flex;
    justify-content: space-around;
    margin-top: 10px;
  }
</style>