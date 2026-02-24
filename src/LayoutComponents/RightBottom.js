import React from 'react';
import {Card, Typography} from "antd";
import Burgers from "../burger-2.jpeg"
import '../styles/RightBottom.css'

const { Title, Paragraph} = Typography;
function RightBottom() {
    return (
        <Card style={{height: "50%", border: "1px solid black"}}>
            <div className="top-container-right-bot">
                <Title level={3}>Offers for you</Title>
                <Paragraph>Personalized deals for you! Discover exclusive discounts and culinary delights.</Paragraph>
            </div>
            <img src={Burgers} alt=""/>
        </Card>
    );
}

export default RightBottom;