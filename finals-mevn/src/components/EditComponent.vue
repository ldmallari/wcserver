<template>
  <div>
    <h3 align="center">Update Item</h3>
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
        <button class="btn btn-primary" @click="update">Update</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import axios from 'axios'
import { reactive, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()

const form = reactive({ name: '', email: '', course: '' })

onMounted(async () => {
  const { data } = await axios.get(`http://localhost:4000/student/edit/${route.params.id}`)
  form.name = data.name
  form.email = data.email
  form.course = data.course
})

async function update() {
  await axios.post(`http://localhost:4000/student/update/${route.params.id}`, form)
  router.push('/')
}
</script>


