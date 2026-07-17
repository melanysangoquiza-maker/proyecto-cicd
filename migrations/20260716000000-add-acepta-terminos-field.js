module.exports = {
  async up(db, client) {
    await db.collection('formentries').updateMany(
      { edad: { $exists: false } },
      { $set: { edad: null } }
    );
  },

  async down(db, client) {
    await db.collection('formentries').updateMany(
      {},
      { $unset: { edad: '' } }
    );
  },
};