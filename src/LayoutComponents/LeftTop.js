import React from 'react';
import { Typography, Button, Card } from "antd"
import "../styles/leftTop.css"
import Burger from  "../burger.png"

const { Title, Paragraph} = Typography;

function LeftTop() {
    return (
        <Card className="container">
            <div className="left-container">
                <Title style={{ color:"white"}}>Elevate Your Culinary <br/>
                    Experience with Eggify
                </Title>
                <Paragraph style={{ color:"white"}}>Explore recipes, plan your week, and shop seamlessly. Elevate your dining experience effortlessly.<br/>
                    From curated recipes to nutrition insights, we've cracked the code for a tasteful journey in every bite.
                </Paragraph>
                <Button style={{ color:"#019973", fontWeight: "bold"}}>Get started</Button>
            </div>
            <div className="right-container">
                <img src={Burger} alt="Burger"/>
            </div>
        </Card>
    );
}

export default LeftTop;