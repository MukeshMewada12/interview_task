const db=require("../database")
class employeeModel{
    static async getLogin(email)
    {
        try{
            const [result]= await db.query("select * from user where email=?",[email]);
    
            return result;

        }

    
    catch(error)
    {
        console.log("Error :",error);
        throw error;
        }

}
static async getSalary(employee_id)
{
    
    try{
        const [result]=await db.query("select * from user where employee_id=?",[employee_id]);
        return result;

    }
    catch(error)
    {
        console.log("Error: ",error);
        throw error;
    }
}
}
module.exports=employeeModel;