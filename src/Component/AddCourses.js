import React, { useState } from "react";
import axios from "axios";

function AddCourses() {

    const [course, setCourse] = useState({
        title: "",
        description: ""
    });

    const handleChange = (e) => {
        setCourse({
            ...course,
            [e.target.name]: e.target.value
        });
    };

    const saveCourse = (e) => {
        e.preventDefault();

        axios.post("http://localhost:8081/courses", course)
            .then((response) => {
                console.log("Course Added:", response.data);
                alert("Course Added Successfully ✅");

                // clear form
                setCourse({
                    title: "",
                    description: ""
                });
            })
            .catch((error) => {
                console.error("Error adding course:", error);
                alert("Something went wrong ❌");
            });
    };

    return (
        <div>
            <h2 className="text-center my-3">Add Course</h2>

            <form onSubmit={saveCourse}>
                <div>
                    <label>Course Title:</label><br />
                    <input
                        type="text"
                        name="title"
                        value={course.title}
                        onChange={handleChange}
                        required
                        style={{
                            width: "100%",
                            height: "40px",
                            padding: "8px",
                            fontSize: "16px"
                        }}
                    />
                </div>

                <br />

                <div>
                    <label >Description:</label><br />
                    <input
                        type="text"
                        name="description"
                        value={course.description}
                        onChange={handleChange}
                        required
                        style={{
                            width: "100%",
                            padding: "8px",
                            fontSize: "16px",
                            resize: "vertical"
                        }}
                    />
                </div>

                <br />

                <div style={{ textAlign: "center" }}>
                    <button type="submit" style={{
                        width: "20%",
                        height: "40px",
                        fontSize: "16px",
                        backgroundColor: "blue",
                        color: "white",
                        padding: "10px 25px",
                        border: "none",
                        borderRadius: "5px",
                        cursor: "pointer"
                    }}>Add Course</button>
                </div>

            </form>
        </div>
    );
}

export default AddCourses;

