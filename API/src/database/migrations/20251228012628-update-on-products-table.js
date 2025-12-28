'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.addColumn('products', 'created_at', { type: Sequelize.DATE, 
    allowNull:false });
    await queryInterface.addColumn('products', 'updated_at', { type: Sequelize.DATE, 
    allowNull:false });
    await queryInterface.addColumn('products', 'model', { type: Sequelize.STRING, 
    allowNull:false });
    await queryInterface.addColumn('products', 'brand', { type: Sequelize.STRING, 
    allowNull:false });
 
  },

  async down (queryInterface, Sequelize) {
    /**
     * Add reverting commands here.
     *
     * Example:
     * await queryInterface.dropTable('users');
     */
  }
};
