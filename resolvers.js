import { users , staffs,appointments } from "./db.js";
const resolvers = {
    Query:{
        getCustomer : async () => {
            try{
                const customers = await users.findAll();
                return customers;
            }catch(err){
                console.error('Error fetching customers:', err);
                throw new Error('Failed to fetch customers');
            }
    },

        getStaff : async () =>{
            try {
                const staff = await staffs.findAll();
                return staff
            } catch (error) {
                console.error('Error fetching Staffs:', err);
                throw new Error('Failed to fetch Staffs');
            }
        },
        getAppointment:async()=>{
            try {
                let d = await appointments.findAll();
                return d
            } catch (error) {
                console.error('Error fetching Appointments:', err);
                throw new Error('Failed to fetch Appoinment');
            }
        }
},

Mutation:{
    delStaff : async (_,{id})=>{
        try {
            const del = await staffs.destroy({where:{id}})
            return del
        } catch (error) {
            console.error('Error Delete Staffs:', error);
                throw new Error('Failed to Delete Staffs');
        }
    },
    delAppoinment:async (_,{id})=>{
        try {
            const del = await appointments.destroy({where:{id}})
            return del 
        } catch (error) {
            console.error('Error Delete Appoinment:', error);
            throw new Error('Failed to Delete Appoinment');
        }
    },
    delCustomer: async (_,{id})=>{
        try {
            let del = await users.destroy({where:{id}})
        } catch (error) {
            console.error('Error Delete Customer:', error);
                throw new Error('Failed to Delete Customer');
        }
    },
    createCustomer: async(_,{name,phone})=>{
        try {
            let crt = await users.create({name,phone});
            return crt
        } catch (error) {
            console.error('Error Create Customer:', error);
                throw new Error('Failed to Create Customer');
        }
    }
    ,
    createStaff:async(_,{name,phone,role})=>{
        try {
            let crt = await staffs.create({name,phone,role});
            return crt
        } catch (error) {
            console.error('Error Create Staff:', error);
                throw new Error('Failed to Create Staff');
        }
    },
    createAppoinment:async(_,{cust_name,staff_name,title,description,status,selected_date,selected_time})=>{
            try {
                let crt = await appointments.create({cust_name,staff_name,title,description,status,selected_date,selected_time});
                return crt
            } catch (error) {
                console.error('Error Create Appoinment:', error);
                throw new Error('Failed to Create Appoinment');
            }
    },
    updateCustomer:async(_,{id,name,phone}) => {
        try {
             await users.update({name:name,phone:phone},{where:{id}});
             let d  = await users.findByPk(id)
             return d
        } catch (error) {
             console.error('Error in update customer:', error);
             throw new Error('Failed to Update Customer');
        }
    },
    updateStaff: async (_, { id, name, phone, role }) => {
  try {
    await staffs.update(
      { name, phone, role },
      { where: { id } }
    );

    const updatedStaff = await staffs.findByPk(id);

    if (!updatedStaff) {
      throw new Error("Staff not found");
    }

    return updatedStaff;

  } catch (error) {
    console.error("Error in update Staff:", error);
    throw error;
  }
},
    updateAppoinment:async(_,{id,cust_name,staff_name,title,description,status})=>{
        try {
            await appointments.update({cust_name,staff_name,title,description,status},{where:{id}});
            let crt = await appointments.findOne({where:{id}})
            return crt
        } catch (error) {
             console.error('Error in update Appoinment:', error);
             throw new Error('Failed to Update Appoinment');
        }
    }
 }
}

export default resolvers