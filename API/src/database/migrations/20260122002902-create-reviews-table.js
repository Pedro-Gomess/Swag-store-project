'use strict';

const { SELECT } = require('sequelize/lib/query-types');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {

   await queryInterface.createTable('review', { 
      review_id:{
          type:Sequelize.STRING(36),
          allowNull:false,
          primaryKey:true,
          defaultValue:Sequelize.UUIDV4
      },
      user_id:{
        type:Sequelize.STRING(36),
        allowNull:true,
        references:{
          model:'user',
          key:'user_id'
        },  onDelete: 'SET NULL', 
            onUpdate: 'CASCADE'
          },
      product_id:{
        type:Sequelize.STRING(36),
        allowNull:true, 
        references:{
          model:'product',
          key:'product_id'
        },  onDelete: 'SET NULL', 
            onUpdate: 'CASCADE'
          },
      score:{
        type:Sequelize.INTEGER,
        allowNull:false,
      },
      description:{
          type: Sequelize.STRING(750),
          allowNull:true
      },
      subjetic:{
          type: Sequelize.STRING,
          allowNull:true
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
