import React from "react";
import { Link } from "react-router-dom";
import { ListGroup, ListGroupItem } from "reactstrap";

const Menu =()=>{
    return (
        <ListGroup>

            <Link className="list-group-item list-group-item-action"  to="/" >Home</Link>
            <Link className="list-group-item list-group-item-action"  to="/add-courses" >Add Courses</Link>
            <Link className="list-group-item list-group-item-action"  to="/view-courses" >View Courses</Link>
            <Link className="list-group-item list-group-item-action" to="/about" >About</Link>
            <Link className="list-group-item list-group-item-action"  to="/contact" >Contact</Link>
        </ListGroup>

        
    )
}
export default Menu;