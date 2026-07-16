module.exports = {
  // Se ejecuta al aplicar la migración: agrega el campo nuevo con valor por defecto
  async up(db, client) {
    await db.collection('formentries').updateMany(
      { aceptaTerminos: { $exists: false } },
      { $set: { aceptaTerminos: false } }
    );
  },

  // Se ejecuta si se revierte la migración: elimina el campo agregado
  async down(db, client) {
    await db.collection('formentries').updateMany(
      {},
      { $unset: { aceptaTerminos: '' } }
    );
  },
};
