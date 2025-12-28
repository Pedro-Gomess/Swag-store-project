'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
  
    await queryInterface.createTable('products', {
      id:{
        type: Sequelize.INTEGER,
        allowNull: false,
        autoIncrement:true,
        primaryKey:true
      },

      name:{
        type: Sequelize.STRING,
        allowNull:false,
      },
      type:{
        type: Sequelize.STRING,
        allowNull:false,
      },
      gender:{
        type: Sequelize.STRING,
        allowNull:false,
      },
      size:{
        type: Sequelize.STRING,
        allowNull:false,
      },
      color:{
        type: Sequelize.STRING,
        allowNull:false,
      },
      price:{
        type: Sequelize.FLOAT,
        allowNull:false,
      }
    
    });
    
  },

  async down (queryInterface, Sequelize) {
    /**
     * Add reverting commands here.
     *
     * Example:
     * await queryInterface.dropTable('products');
     */
  }
};
