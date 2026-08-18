exports.seed = function(knex) {
  return knex('pet_type').del()
    .then(() => {
      return knex('pet_type').insert([
        { id: 1, name: 'Bird' },
        { id: 2, name: 'Cat' },
        { id: 3, name: 'Dog' },
        { id: 4, name: 'Fish' },
      ]);
    });
};