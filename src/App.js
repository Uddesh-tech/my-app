import logo from './logo.svg';
import './App.css';
import React from 'react';
import { Button, Col, Container, Row } from 'reactstrap';
import { ToastContainer, toast } from 'react-toastify';
import Home from "./Component/Home";
import AllCourses from "./Component/AllCourses";
import 'bootstrap/dist/css/bootstrap.min.css';
import Header from './Component/Header';
import Menu from './Component/Menu';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import About from './Component/About';
import Contact from './Component/Contact';
import AddCourses from './Component/AddCourses';

function App() {
  return (
    <div>
      <Router>
        <ToastContainer />
        <Container>
          <Header />
          <Row>
            <Col md={4}>
              <Menu />
            </Col>

            <Col md={8}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/add-courses" element={<AddCourses />} />
                <Route path="/view-courses" element={<AllCourses />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />
              </Routes>
            </Col>
          </Row>
        </Container>
      </Router>
    </div>
  );
}

export default App;
