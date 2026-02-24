'use client'
import { Card, Row, Col, Typography, Button } from 'antd';
import { ClockCircleFilled, FireFilled } from '@ant-design/icons';
import "../styles/LeftMid.css"
import React from "react";
const { Paragraph, Title } = Typography;

function LeftMiddle() {

    const mealList = [
        { id: 1, name: "Bread & jam, Coffee"},
        { id: 2, name: "Grilled Chicken, Salad"},
        { id: 3, name: "Fruit tarts, Chocolate mousse"},
    ];

    return (
        <Row gutter={[16, 16]} style={{height: "100%"}}>
            <Col xs={24} sm={12} md={12} lg={9}>
                <Card style={{height:"100%", background: "#fef0e2"}}>
                    <div className="top-container">
                        <div className="date">
                            <p className="num">16</p>
                            <p className="text-date">Wed</p>
                        </div>
                        <Title style={{color:"#019973", margin: "0"}}>Your Meal Today</Title>
                    </div>

                    <div className="mid-container">
                        {mealList.map(meal => (
                            <Paragraph key={meal.id} className="meal-item" style={{margin: "0.4vw 0"}}>
                                • {meal.name}
                            </Paragraph>
                        ))}
                    </div>

                    <div className="bottom-container">
                        <div className="icon" >
                            <div className="time" >
                                <ClockCircleFilled />
                                <span>30</span>
                            </div>
                            <div className="cook" >
                                <FireFilled />
                                <span>30</span>
                            </div>
                        </div>
                        <Button className="btn-bot" type="primary" >
                            Details
                        </Button>
                    </div>
                </Card>
            </Col>

            <Col xs={24} sm={12} md={12} lg={5}>
                <Card style={{height: "100%", background: "#fee4e5"}}>
                    <div className="card-mid">
                        <Paragraph className="title-card" style={{margin:0}}>Red Bread & Jam</Paragraph>
                        <div className="img-menu"></div>
                        <div className="bot-container-2">
                            <Button className="btn-2">See recipe</Button>
                            <div className="icon-2" >
                                <div className="time-2" >
                                    <ClockCircleFilled />
                                    <span>4</span>
                                </div>
                                <div className="cook-2" >
                                    <FireFilled />
                                    <span>250 kcal</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </Card>
            </Col>

            <Col xs={24} sm={12} md={12} lg={5}>
                <Card style={{height: "100%", background: "#dcf2e1"}}>
                    <div className="card-mid" style={{background:"#dcf2e1"}}>
                        <Paragraph className="title-card" style={{margin:0}}>Grilled Chicken</Paragraph>
                        <div className="img-menu"></div>
                        <div className="bot-container-2">
                            <Button className="btn-2" style={{background: "#dcf2e1"}}>See recipe</Button>
                            <div className="icon-2" >
                                <div className="time-2" >
                                    <ClockCircleFilled />
                                    <span>4</span>
                                </div>
                                <div className="cook-2" >
                                    <FireFilled />
                                    <span>250 kcal</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </Card>
            </Col>

            <Col xs={24} sm={12} md={12} lg={5}>
                <Card style={{height: "100%", background: "#e2f2ff"}}>
                    <div className="card-mid" style={{background:"#e2f2ff"}}>
                        <Paragraph className="title-card" style={{margin:0}}>Cashew Nut Salad</Paragraph>
                        <div className="img-menu"></div>
                        <div className="bot-container-2">
                            <Button className="btn-2" style={{background:"#e2f2ff"}}>See recipe</Button>
                            <div className="icon-2" >
                                <div className="time-2" >
                                    <ClockCircleFilled />
                                    <span>4</span>
                                </div>
                                <div className="cook-2" >
                                    <FireFilled />
                                    <span>250 kcal</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </Card>
            </Col>
        </Row>
    );
}

export default LeftMiddle;