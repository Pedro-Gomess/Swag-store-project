'use strict';

const e = require('express');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
     await queryInterface.createTable('person',
       { 
        person_id:{
          type: Sequelize.STRING(36),
          allowNull: false,
          primaryKey:true,
          defaultValue: Sequelize.UUIDV4
        },
        name:{
          type: Sequelize.STRING,
          allowNull:false
        },
        email:{
          type: Sequelize.STRING,
          allowNull:false,
          unique:true
        },
        password_hash:{
          type: Sequelize.STRING,
          allowNull:false
        },
        tel:{
          type: Sequelize.INTEGER,
          allowNull:false,
          unique:true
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
