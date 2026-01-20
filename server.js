import express from 'express';
import bodyParser from 'body-parser';
import cors from 'cors';
import studetRouter from './router/student.js';

//initialize express app
const app = express();
const PORT = process.env.PORT || 3000;



app.use(bodyParser.json())
app.use('/api', studetRouter);





// const Student ={
//     id: 1,
//     name: "John Doe",
//     age: 20,
//     major: "Computer Science",
//     grade: "A",
//     createdAt: '2023-10-01T10:00:00Z',
//     updatedAt: '2023-10-01T10:00:00Z'
// }
// //API
// app.get('/api/student', (req , res) => {
    
//    const StudentId = Student['id'].toString();
//   if(StudentId !== "1"){
//     res.json({
//         message:'Student Not Found'
//     });
//    }
//   res.json(Student )


//  }
//   )

app.listen(PORT, () => {
   
    console.log(`Server is running on port ${PORT}`)

})
export default app;