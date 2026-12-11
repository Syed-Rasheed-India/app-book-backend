import {Sequelize,DataTypes } from 'sequelize';


const sequelize = new Sequelize(
    'AppoinmentBookingSystem',
    'root',
    'syedrasheed123'
,   {

    localhost: 'localhost',
    dialect: 'mysql'
});

let users = sequelize.define('users' ,{
    id:{
        type:DataTypes.INTEGER,
        autoIncrement:true,
        primaryKey:true,
},
     name:{
        type:DataTypes.STRING,
        allowNull:false
     },
     phone:{
        type:DataTypes.STRING,
        allowNull:false
     }
});

let staffs = sequelize.define('staffs',{
    id:{
        type:DataTypes.INTEGER,
        autoIncrement:true,
        primaryKey:true,
        allowNull:false
    },
    name:{
        type:DataTypes.STRING,
        allowNull:false
    },
    phone:{
        type:DataTypes.STRING,
        allowNull:false
    },
    role:{
        type:DataTypes.STRING,
        enum:['Barbar','Massager','Nail Care'],
        allowNull:false
    }
})

let appointments = sequelize.define('appointments',{
    id:{
        type:DataTypes.INTEGER,
        autoIncrement:true,
        primaryKey:true,
        allowNull:false
    },
    cust_name:{
        type:DataTypes.STRING,
        allowNull:false
    },
    staff_name:{
        type:DataTypes.STRING,
        allowNull:false 
    },
    title:{
        type:DataTypes.STRING,
        allowNull:false
    
    },
    description:{
        type:DataTypes.STRING,
        allowNull:false
    }
    ,
    status:{
        type:DataTypes.STRING,
        enum:['Pending','Completed','Cancelled'],
        allowNull:false
    },
    selected_date:{
        type:DataTypes.DATEONLY,
        allowNull:false
    },
    selected_time:{
        type:DataTypes.TIME,
        allowNull:false
    }
})

// try{
//     await sequelize.authenticate();
//     console.log('Connection has been established successfully.');
   
// } catch (error) {
//     console.error('Unable to connect to the database:', error);
// }

export {sequelize,users,staffs,appointments};