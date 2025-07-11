// Protected test route
// app.get('/protected', verifyToken, (req, res) => {
//   res.json({ message: "You are authorized!", user: req.user });
// });


try {
  //   const created = await dataProfile.create({
  //     author: "Ali",
  //     title: "Devops Developer",
  //     description: "This is a simple CRUD tutorial"
  //   });

  //   console.log(" Data inserted:", created);
  // } catch (error) {
  //   console.error(" Error inserting data:", error.message);
  // } finally {
  //   process.exit(); 
  // }
	
	//Update Data
// 	const updateData=async()=>{
// 	 try {
//     const result = await dataProfile.updateOne(
//       { author:"Husnain" },                
//       { $set: { author: "Husnain Mansoor" } } 
//     );
    
//     console.log(" Update Result:", result);
//   } catch (err) {
//     console.error("Update Error:", err);
//   }
// };
// updateData()

const deleteData =async ()=>{
	try{
		const result = await dataProfile.deleteOne(
			{author:"Ahmad"}			
		)
		    console.log(" Delete Result:", result);
	}catch(err){
		    console.error("Delete Error:", err);

	}
}
deleteData()
----------------------------------------------------------------------

// const express = require("express");
// const router = express.Router();
// const {
//   createData,
//   getAllData,
//   // getDataById,
//   // updateData,
//   // deleteData,
// } = require("../controllers/dataControl");

// router.post("/", createData);
// router.get("/", getAllData);
// // router.get("/:id", getDataById);
// // router.put("/:id", updateData);
// // router.delete("/:id", deleteData);

// module.exports = router;





postman://auth/callback?code=69579870cede5b364c39e912b94eb0b11cf84a978ff39fac55fca1273f6c41a5