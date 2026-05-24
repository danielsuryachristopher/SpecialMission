import { useState } from 'react'
import '../App.css'
import Navbar from '../components/Organisms/Navbar';
import Buku from '../assets/images/Buku.jpg'

const studentList = [
    {
        id: 1,
        name: "Daniel Surya Christopher",
        path: "Fullstack",
    },
    {
        id: 2,
        name: "Muhammad Dahlan",
        path: "Data Science",
    }
]

function App() {
    const [students, setStudents] = useState(studentList)
    console.log("renderr")

    const [name, setName] = useState('')
    const [path, setPath] = useState('')

    //store selected student
    const [selectedStudent, setSelectedStudent] = useState()

    const addNewStudent = () => {
        let newId = 0;
        if (students.length > 0) {
            const lastStudent = students[students.length - 1];
            newId = lastStudent + 1
        }

        const newStudent = {
            id: newId,
            name: name,
            path: path
        }

        setStudents([
            ...students,
            newStudent
        ])
        setName('')
        setPath('')
    }

    const editStudent = () => {
        const newStudentList = students.map(student => {
            if (selectedStudent.id === student.id) {
                return {
                    id: selectedStudent.id,
                    name: name,
                    path: path
                }
            } else {
                return student;
            }
        })

        setStudents(newStudentList)
        setSelectedStudent(null)
        setName('')
        setPath('')
    }

    const deleteStudent = (id) => {
        setStudents(students.filter(student =>
            student.id !== id
        ))
    }

    return (
        <>
            <div className="border">
                <Navbar />
            </div>

            <div className='p-6 bg-red-100 rounded-xs border-inherit outline '>
                <h1 className='font-bold text-4xl font-serif subpixel-antialiased text-blue-700 mb-8'>Fill the list below</h1>

                <h2 className='font-bold text-2xl font-serif decoration-grey-900 underline subpixel-antialiased font-extrabold text-red-700 mb-4'>Student List</h2>

                <div className='flex flex-col mb-2 gap-2'>
                    <div className='flex gap-2'>
                        <label htmlFor='name'>Name</label>
                        <input
                            type='text'
                            className='border'
                            value={
                                // selectedStudent ? selectedStudent.name : 
                                name}
                            onChange={(e) => setName(e.target.value)}
                        />
                    </div>

                    <div className='flex gap-2'>
                        <label htmlFor='path'>Path</label>
                        <input
                            type='text'
                            className='border'
                            value={
                                // selectedStudent ? selectedStudent.path : 
                                path}
                            onChange={(e) => setPath(e.target.value)}
                        />
                    </div>
                    <button className='text-white border bg-purple-400 cursor-pointer hover:opacity-90'
                        onClick={selectedStudent ? editStudent : addNewStudent}>
                        {selectedStudent ? 'Edit' : 'Add'}</button>
                </div>

                <div className='flex flex-col gap-2'>
                    {students.map(student => {
                        return (
                            <div className='p-2 border flex justify-between' key={student.id}>
                                <h3>
                                    <b>{student.name}</b> - {student.path}
                                </h3>

                                <div className='flex gap-2'>
                                    <button
                                        className='text-green-700 italic cursor-pointer hover:opacity-20'
                                        onClick={() => {
                                            setSelectedStudent(student)
                                            setName(student.name)
                                            setPath(student.path)
                                        }

                                        }>Edit</button>
                                    <button className='text-red-700 italic cursor-pointer hover:opacity-70' onClick={() => deleteStudent(student.id)}>Delete</button>
                                </div>
                            </div>
                        )
                    })}
                </div>

            </div>
            <img className="m-5 rounded" src={Buku} alt='Profile' />
        </>

    )

}
export default App
