import React from 'react';
import {Card,CardBody,CardTitle,CardSubtitle,CardText,CardFooter,Button,Container} from 'reactstrap';

const Course=({course})=>{
return(
    <Card className="mb-3">
        <CardBody>
            <CardSubtitle className="font-weight-bold mb-2">{course?.title}</CardSubtitle>
            <CardText>{course?.description}</CardText>
            <Container >
                <Button color="danger" className="me-2">Delete</Button>
                <Button color="warning">Update</Button>
            </Container>
        </CardBody>
    </Card>
);
};
export default Course;