import { fakerEN_US as faker } from "@faker-js/faker";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.VITE_SUPABASE_URL,
  process.env.SERVICE_ROLE_KEY
);

const seedProfesores = async (num) => {
  const log = (tablaName, error) => {
    console.error(`❌ Ha ocurrido un error en la tabla '${tablaName}' con código ${error.code}: ${error.message}`);
    process.exit(1);
  };

  const mensaje = (stepMessage) => {
    console.log(stepMessage);
  };

  mensaje(`🌱 Preparando ${num} profesores de inicial...`);

  const registros = [];

  // Especialidades para educación inicial/jardín
  const especialidades = [
    'Educación Inicial',
    'Psicomotricidad',
    'Estimulación Temprana',
    'Música y Expresión Corporal',
    'Arte para Niños',
    'Inglés para Inicial',
    'Auxiliar de Educación Inicial',
    'Coordinadora Pedagógica',
    'Educación Especial Inicial',
    'Desarrollo Infantil'
  ];

  for (let i = 0; i < num; i++) {
    const nombre = faker.person.firstName();
    const apellido = faker.person.lastName();

    registros.push({
      nombre: nombre,
      apellido: apellido,
      email: `${nombre.toLowerCase()}.${apellido.toLowerCase()}@jardin.edu.pe`,
      telefono: faker.phone.number('+51 9## ### ###'),
      direccion: `${faker.location.streetAddress()}, ${faker.location.city()}, Lima`,
      fecha_contrato: faker.date.between({ from: '2015-01-01', to: '2024-12-31' }).toISOString().split('T')[0],
      edad: faker.number.int({ min: 23, max: 55 }),
      especialidad: faker.helpers.arrayElement(especialidades)
    });
  }

  mensaje('📤 Enviando datos a Supabase...');

  const { data, error } = await supabase
    .from('profesores')
    .insert(registros)
    .select('id');

  if (error) return log('profesores', error);

  mensaje(`✅ ${data.length} profesores de inicial insertados correctamente`);
  return data;
};

const envioData = async (cantidad) => {
  await seedProfesores(cantidad);
  process.exit(0);
};

const cantidad = 50;
envioData(cantidad);