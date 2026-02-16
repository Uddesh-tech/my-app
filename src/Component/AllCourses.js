import React, { useState, useEffect } from 'react';
import Course from "./Course";
import axios from 'axios';
import { toast } from 'react-toastify';
import { Button } from 'reactstrap';

function AllCourses() {

    const [courses, setCourses] = useState([]);

    useEffect(() => {
        getAllCoursesFromServer();
    }, []);

    // Get all Courses
    const getAllCoursesFromServer = () => {
        axios.get("http://localhost:8081/courses").then(
            (response) => {
                console.log(response.data);
                toast.success("Courses loaded successfully", { position: 'top-center' });
                setCourses(response.data);
            },
            (error) => {
                console.log(error);
                toast.error("Something went wrong", { position: 'top-center' });
            }
        );
    };

    // ✅ DELETE COURSE
    const deleteCourse = (id) => {
        axios.delete(`http://localhost:8081/courses/${id}`)
            .then(() => {
                toast.success("Course deleted successfully");

                // remove from UI
                setCourses(courses.filter(course => course.id !== id));
            })
            .catch((error) => {
                console.log(error);
                toast.error("Error deleting course");
            });
    };

    // ✅ UPDATE COURSE (simple prompt version)
    const updateCourse = (course) => {

        const newTitle = prompt("Enter new title:", course.title);
        const newDescription = prompt("Enter new description:", course.description);

        if (newTitle && newDescription) {

            const updatedCourse = {
                id: course.id,
                title: newTitle,
                description: newDescription
            };

            axios.put(`http://localhost:8081/courses/${course.id}`, updatedCourse)
                .then((response) => {
                    toast.success("Course updated successfully");

                    // update UI instantly
                    setCourses(
                        courses.map(c =>
                            c.id === course.id ? response.data : c
                        )
                    );
                })
                .catch((error) => {
                    console.log(error);
                    toast.error("Error updating course");
                });
        }
    };

    return (
        <div>
            <h1 className="text-center my-3">All Courses</h1>
            <p className="text-center my-3">List of courses are given below</p>

            {
                courses.length === 0
                    ? (
                        <p>No Data Added</p>
                    ) : (
                        <ul style={{ listStyle: "none", padding: 0 }}>
                            {courses.map((course) => (
                                <li
                                    key={course.id}
                                    style={{
                                        display: "flex",
                                        justifyContent: "space-between",
                                        alignItems: "center",
                                        padding: "10px",
                                        marginBottom: "10px",
                                        border: "1px solid #ddd",
                                        borderRadius: "6px",
                                        boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
                                    }}
                                >
                                    <div><b>{course.title}</b> - {course.description}</div>

                                    <div>
                                        <Button onClick={() => updateCourse(course)}
                                            style={{
                                                backgroundColor: "#ffc107",
                                                color: "black",
                                                padding: "6px 12px",
                                                border: "none",
                                                borderRadius: "5px",
                                                cursor: "pointer"
                                            }}>
                                            Update
                                        </Button>

                                        <Button onClick={() => deleteCourse(course.id)}
                                        
                                        style={{
                                            backgroundColor: "#dc3545",
                                            color: "white",
                                            padding: "6px 12px",
                                            border: "none",
                                            borderRadius: "5px",
                                            cursor: "pointer",
                                            marginRight: "8px"
                                        }}>
                                            Delete
                                        </Button>
                                    </div>


                                </li>
                            ))}
                        </ul>
                    )
            }
        </div>
    );
};

export default AllCourses;
