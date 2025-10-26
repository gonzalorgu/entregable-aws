<template>
  <div>
      <h1>Lista de Profesores</h1>
      <RouterLink :to="{name:'/'}">← Volver al Dashboard</RouterLink>

      <ul v-if="profesores.length > 0">
        <li v-for="profesor in profesores" :key="profesor.id">
          <strong>{{ profesor.nombre }} {{ profesor.apellido }}</strong><br>
          Email: {{ profesor.email }}<br>
          Teléfono: {{ profesor.telefono }}<br>
          Edad: {{ profesor.edad }} años<br>
          Especialidad: {{ profesor.especialidad }}<br>
          <RouterLink :to="`/profesor/${profesor.id}`" class="ver-detalle">
            Ver detalle completo →
          </RouterLink>
        </li>
      </ul>
      <p v-else>Cargando profesores...</p>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { supabase } from "@/lib/supabaseClient";

const profesores = ref<any[]>([]);

(async () => {
  const { data, error } = await supabase.from('profesores').select('*');

  if (error) {
      console.error('Error:', error);
  } else {
      profesores.value = data;
      console.log('Profesores:', data);
  }
})();
</script>

<style scoped>
li {
  margin-bottom: 20px;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 5px;
}

strong {
  font-size: 18px;
  color: #333;
}

.ver-detalle {
  display: inline-block;
  margin-top: 10px;
  color: #4CAF50;
  text-decoration: none;
  font-weight: bold;
}
</style>