<script setup>
import { ref, computed, onMounted } from "vue";
import { getStudents, createStudent, updateStudent, deleteStudentAPI } from "../services/studentService";
import StudentList from "./components/StudentList.vue";
import SearchBar from "./components/SearchBar.vue";
import StudentForm from "./components/StudentForm.vue";

const students = ref([]);
const searchTerm = ref("");
const loading = ref(false);
const showForm = ref(false);
const editingStudent = ref(null);

const fetchStudents = async () => {
  loading.value = true;
  try {
    students.value = await getStudents();
  } catch (e) {
    console.error("Error fetching students:", e);
  } finally {
    loading.value = false;
  }
};

onMounted(fetchStudents);

const filteredStudents = computed(() => {
  return students.value.filter((s) =>
    s.name.toLowerCase().includes(searchTerm.value.toLowerCase())
  );
});

const addOrUpdateStudent = async (data) => {
  if (editingStudent.value) {
    await updateStudent(editingStudent.value.id, data);
  } else {
    await createStudent(data);
  }
  fetchStudents();
  showForm.value = false;
  editingStudent.value = null;
};

const deleteStudent = async (id) => {
  if (confirm("Are you sure?")) {
    await deleteStudentAPI(id);
    fetchStudents();
  }
};
</script>

<template>
  <div class="container">
    <h1>🎓 Student Directory</h1>

    <SearchBar v-model="searchTerm" />

    <button @click="showForm = true" class="add-btn">➕ Add Student</button>

    <StudentList
      :students="filteredStudents"
      @edit="(s) => { editingStudent = s; showForm = true; }"
      @delete="deleteStudent"
    />

    <StudentForm
      v-if="showForm"
      :student="editingStudent"
      @save="addOrUpdateStudent"
      @close="() => { showForm = false; editingStudent = null; }"
    />
  </div>
</template>

<style>
.container {
  text-align: center;
  padding: 20px;
  font-family: "Poppins", sans-serif;
}

.add-btn {
  background-color: #2563eb;
  color: white;
  border: none;
  padding: 10px 15px;
  margin: 15px;
  border-radius: 8px;
  cursor: pointer;
}
.add-btn:hover {
  background-color: #1e40af;
}
</style>