'use strict';

const e = require('express');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
     await queryInterface.createTable('product',
       { 
        product_id:{
          type: Sequelize.STRING(36),
          allowNull: false,
          primaryKey:true,
          defaultValue: Sequelize.UUIDV4
        },
        name:{
          type: Sequelize.STRING,
          allowNull:false,
          unique:true        
        },
        description:{
          type: Sequelize.STRING,
          allowNull:false,
        },
        brand:{
          type: Sequelize.STRING,
          allowNull:false,
        },
        gender:{
          type: Sequelize.STRING,
          allowNull:false,
        },
        use:{
          type: Sequelize.STRING,
          allowNull:false,        
        },
        color:{
          type: Sequelize.STRING,
          allowNull:false,
        },
        size:{
          type: Sequelize.STRING,
          allowNull:false,
        },
        price:{
          type: Sequelize.FLOAT,
          allowNull:false,
        },
        administrator_id:{
        type:Sequelize.STRING(36),
        allowNull:true,
        references:{
          model:'administrator',
          key:'administrator_id'
        },  onDelete: 'SET NULL',
            onUpdate: 'CASCADE'
          },
        created_at:{
          type: Sequelize.DATE,
          allowNull:false
        },
        updated_at:{
          type: Sequelize.DATE,
          allowNull:false
        },
        });
   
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
