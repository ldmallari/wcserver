<template>
  <div>
    <h3 align="center">Student List</h3>
    <div class="text-end mb-3">
      <RouterLink class="btn btn-success" to="/create">Add Student</RouterLink>
    </div>
    <table class="table table-striped">
      <thead>
        <tr>
          <th>Name</th>
          <th>Email</th>
          <th>Course</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="student in students" :key="student._id">
          <td>{{ student.name }}</td>
          <td>{{ student.email }}</td>
          <td>{{ student.course }}</td>
          <td>
            <RouterLink class="btn btn-primary btn-sm" :to="`/edit/${student._id}`">Edit</RouterLink>
            <button class="btn btn-danger btn-sm ms-2" @click="remove(student._id)">Delete</button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
import axios from 'axios'
import { ref, onMounted } from 'vue'
import { RouterLink } from 'vue-router'

const students = ref([])

async function fetchStudents() {
  const { data } = await axios.get('http://localhost:4000/student')
  students.value = data
}

async function remove(id) {
  await axios.delete(`http://localhost:4000/student/delete/${id}`)
  await fetchStudents()
}

onMounted(fetchStudents)
</script>


