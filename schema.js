const typeDefs = `
    type Query{
        getCustomer:[User]
        getStaff:[Staff]
        getAppointment:[Appoinment]
        }

    type User{
        id:ID!
        name:String!
        phone:String!
    }
    
    type Staff{
         id:ID!
         name:String!
         phone:String!
         role:String!
         }

    type Mutation{
        delStaff(id:ID) : delResponse 
        delCustomer(id:ID):delResponse
        createCustomer(name:String,phone:String):User
        createStaff(name:String,phone:String,role:String):Staff
        createAppoinment(cust_name:String,staff_name:String,title:String,description:String,status:String,selected_date:String,selected_time:String):Appoinment
        delAppoinment(id:ID):delResponse
        updateCustomer(id:ID,name:String,phone:String):User
        updateStaff(id:ID,name:String,phone:String,role:String):Staff
        updateAppoinment(id:ID,cust_name:String,staff_name:String,title:String,description:String,status:String):Appoinment
    }

    type Appoinment{
      id:String
      cust_name:String
      staff_name:String
      title:String
      description:String
      status:String
      selected_date:String
      selected_time:String
    }


    type delResponse{
        response:Boolean
        deleteCount:Int
        deleteIds:ID
    }
`

export default typeDefs