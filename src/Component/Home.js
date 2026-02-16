import React, { useEffect } from "react";
import { jumbotron, Container, Button } from "reactstrap"


const Home = () => {


    useEffect(() => {
        document.title = "Home";
    }, []);

    return (
        <div>
            <jumbotron className="text-center">
                <h1>Learn with Uddesh</h1>
                <p>This is developed by uddesh wani, you can learn this free </p>
                <Container>
                    <Button color="primary">
                        Start
                    </Button>
                    <br />
                    <br />
                </Container>
            </jumbotron>
        </div>
    )
}
export default Home;