// ================================
// Imports & Initial Setup
// ================================
import { error } from 'console';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const router = express.Router();

// ES module dirname setup
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Path to student.json file
const studentFilepath = path.join(__dirname, '../Data/student.json');



// ================================
// Helper Functions
// ================================

// Read all students from student.json
async function getAllStudents() {
  try {
    const data = await fs.promises.readFile(studentFilepath, 'utf8');
    return JSON.parse(data);
  } catch (err) {
    console.log('Error reading students data:', err);
    return [];
  }
}

// Write updated students to student.json
async function writeStudents(students) {
  await fs.promises.writeFile(studentFilepath, JSON.stringify(students, null, 2));
}



// ================================
// Routes
// ================================

// --------------------------------
// GET: All Students
// --------------------------------
router.get('/students', async (req, res) => {
  try {
    const students = await getAllStudents();
    res.json(students);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Something went wrong" });
  }
});



// --------------------------------
// GET: Student by ID
// --------------------------------
router.get('/students/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const students = await getAllStudents();

    const student = students.find((s) => s.id == id);

    if (!student) {
      return res.status(404).json({ message: 'Oops! Student not found.' });
    }

    res.json(student);

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Something went wrong" });
  }
});



// --------------------------------
// POST: Create/Add New Student
// --------------------------------
router.post("/students", async (req, res) => {
  try {
    const { name, age, grade, major } = req.body;

    // Validate required fields
    if (!name || !age) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    const students = await getAllStudents();

    // Generate new unique ID
    const newId =
      students.length > 0
        ? Math.max(...students.map((s) => parseInt(s.id))) + 1
        : 1;

    const newStudent = {
      id: newId,
      name,
      age: parseInt(age),
      grade,
      major,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    // Add student to list
    students.push(newStudent);

    // Save to JSON file
    await writeStudents(students);

    // Respond with created data
    res.status(201).json(newStudent);

  } catch (err) {
    res.status(400).json({ message: "Something went wrong", error: err });
  }
});


// --------------------------------
// Put: Update Student
// --------------------------------

router.put('/students/:id', async (req, res) =>{
  try{

        // 1. Get the ID from the URL
    const{ id }= req.params;

    // 2. Get fields that the user wants to update
    const {name,age,grade,major}= req.body

    // 3. Load all students from student.json
    const students= await getAllStudents();

      // 4. Find student index in the array
     const index = students.findIndex((s) => s.id == id);

    // 5. If student does not exist
       if (index === -1) {
      return res.status(404).json({ message: "Student not found" });
    }

     // 6. Update only fields that the user sent
    // (If the field is not sent, keep the old value)
    students[index] = {
      ...students[index],
      name: name ?? students[index].name,
      age: age ? parseInt(age) : students[index].age,
      grade: grade ?? students[index].grade,
      major: major ?? students[index].major,
      updatedAt: new Date().toISOString(),
    };

     // 7. Save updated array back to student.json
    await writeStudents(students);

    // 8. Send updated student back to the client
    res.json({ message: "Student updated successfully", student: students[index] });

  }catch(err){
    res.status(401).json({message:"Something went wrong", error: err})
  }
})
// ---------------------------------------------
// DELETE: Remove Student by ID
// ---------------------------------------------
router.delete('/students/:id', async (req, res) => {
  try {
    // 1. Get the student ID from URL
    const { id } = req.params;

    // 2. Load all students from JSON file
    const students = await getAllStudents();

    // 3. Filter out the student with this ID
    const filtered = students.filter((s) => s.id != id);

    // 4. If no student was removed = ID not found
    if (students.length === filtered.length) {
      return res.status(404).json({ message: "Student not found" });
    }

    // 5. Write the updated student list back to JSON
    await writeStudents(filtered);

    // 6. Send success response
    res.json({ message: "Student deleted successfully" });

  } catch (err) {
    // Handle errors
    res.status(500).json({ message: "Something went wrong", error: err });
  }
});




// ================================
// Export Router
// ================================
export default router;
