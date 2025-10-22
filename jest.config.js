/** @type {import('ts-jest').JestConfigWithTsJest} */
module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'node',

    // --- LÍNEA AGREGADA ---
  // Le dice a Jest que cargue tu .env antes de ejecutar cualquier prueba
  setupFiles: ['dotenv/config'],
  // --- FIN DE LA LÍNEA ---

  transform: {
    '^.+\\.tsx?$': [
      'ts-jest',
      {
        tsconfig: {
          module: 'commonjs', 
        },
      },
    ],
  },
};