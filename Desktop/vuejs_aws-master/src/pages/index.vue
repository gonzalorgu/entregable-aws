<template>
  <div>
      <h1>Dashboard</h1>
      <p>Bienvenido al sistema de gestión de profesores</p>

      <button @click="mostrarProfesores = !mostrarProfesores" class="btn-toggle">
        {{ mostrarProfesores ? 'Ocultar Lista' : 'Ver Lista de Profesores' }}
      </button>

      <div v-if="mostrarProfesores">
        <h2>Lista de Profesores</h2>
        <ul v-if="profesores.length > 0">
          <li v-for="profesor in profesores" :key="profesor.id">
            <strong>{{ profesor.nombre }} {{ profesor.apellido }}</strong><br>
            Email: {{ profesor.email }}<br>
            Teléfono: {{ profesor.telefono }}<br>
            Dirección: {{ profesor.direccion }}<br>
            Edad: {{ profesor.edad }} años<br>
            Especialidad: {{ profesor.especialidad }}<br>
            Fecha de contrato: {{ profesor.fecha_contrato }}<br>
            <RouterLink :to="`/profesor/${profesor.id}`" class="ver-detalle">
              Ver detalle completo →
            </RouterLink>
          </li>
        </ul>
        <p v-else>Cargando profesores...</p>
      </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { supabase } from "@/lib/supabaseClient";

const profesores = ref<any[]>([]);
const mostrarProfesores = ref(false);

(async () => {
  const { data, error } = await supabase.from('profesores').select('*');

  if (error) {
      console.error('Error al cargar profesores:', error);
  } else {
      profesores.value = data;
      console.log('Profesores cargados:', data);
  }
})();
</script>

<style scoped>
.btn-toggle {
  padding: 12px 24px;
  background-color: #4CAF50;
  color: white;
  border: none;
  border-radius: 5px;
  font-size: 16px;
  font-weight: bold;
  cursor: pointer;
  margin: 20px 0;
}

.btn-toggle:hover {
  background-color: #45a049;
}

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

.ver-detalle:hover {
  text-decoration: underline;
}
</style>