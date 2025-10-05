<template>
  <div>
    <h3 align="center">Add New Item</h3>
    <div class="row">
      <div class="col-md-6 offset-md-3">
        <div class="mb-3">
          <label class="form-label">Name</label>
          <input type="text" class="form-control" v-model="form.name" />
        </div>
        <div class="mb-3">
          <label class="form-label">Email</label>
          <input type="email" class="form-control" v-model="form.email" />
        </div>
        <div class="mb-3">
          <label class="form-label">Course</label>
          <input type="text" class="form-control" v-model="form.course" />
        </div>
        <button class="btn btn-primary" @click="create">Create</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import axios from 'axios'
import { reactive } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const form = reactive({
  name: '',
  email: '',
  course: ''
})

async function create() {
  await axios.post('http://localhost:4000/student/add', form)
  router.push('/')
}
</script>


