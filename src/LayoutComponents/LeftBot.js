'use client'
import { Card, Row, Col, Typography, Button, Table, Checkbox, Divider} from 'antd';
import "../styles/LeftBot.css"
import React from "react";

const { Text, Title } = Typography;

const dataSource = [
    {
        key: '1',
        itemName: 'Avocado toast',
        calories: '250cal',
        ingredients: 'Avocado, Bread, Eggs',
        time: '15 mins',
        state: 'In Progress'
    },
    {
        key: '2',
        itemName: 'Alfredo Pasta',
        calories: '400cal',
        ingredients: 'Alfredo, Chicken, Pasta',
        time: '20 mins',
        state: 'To Do'
    },
    {
        key: '3',
        itemName: 'Quinoa Salad',
        calories: '200cal',
        ingredients: 'Carrot, Tomato, Mints',
        time: '10 mins',
        state: 'Canceled'
    },
];

const columns = [
    {
        title: '',
        dataIndex: 'checkbox',
        render: (_, record) => <Checkbox />
    },
    {
        title: 'Item Name',
        dataIndex: 'itemName',
        key: 'itemName',
    },
    {
        title: 'Calories',
        dataIndex: 'calories',
        key: 'calories',
    },
    {
        title: 'Ingredients',
        dataIndex: 'ingredients',
        key: 'ingredients',
    },
    {
        title: 'Time',
        dataIndex: 'time',
        key: 'time',
    },
    {
        title: 'State',
        dataIndex: 'state',
        key: 'state',
        render: (state) => {
            let color = '';
            if(state === 'In Progress') color = 'green';
            else if(state === 'To Do') color = 'blue';
            else if(state === 'Canceled') color = 'red';
            return <span style={{ color }}>{state}</span>
        }
    }
];

const notes = [
    '1. Try the new Mango Tango Smoothie recipe for a refreshing breakfast tomorrow!',
    '2. Incorporate at least one plant-based meal into dinner routine for a balanced diet.',
    '3. Saute spinach with garlic for a entire burst of flavor in my favorite dish.'
];

function LeftBot() {

    return (
        <Row gutter={[16, 16]} style={{height: "100%", background:"white"}}>
            <Col lg={15}>
                <Card style={{height:"100%", border: "1px solid black"}}>
                    <div className="top-container-bot">
                        <div className="title-top-bottom">
                            <Text className="title-top-bottom-text">Upcoming task</Text>
                            <Button className="title-top-bottom-btn">+</Button>
                        </div>
                        <Text className="title-top-bottom-text">All Task ></Text>
                    </div>
                    <Table
                        dataSource={dataSource}
                        columns={columns}
                        pagination={false}
                        style={{marginTop: 16}}
                    />
                </Card>
            </Col>
            <Col lg={9}>
                <Card style={{background:"#feffdf", border: "1px solid black"}}>
                    <div className="top-container-note">
                        <div className="left-container-note">
                            <Title level={4}>Sticky Note</Title>
                            <Button className="left-container-note-btn">+</Button>
                        </div>
                        <div className="right-container-note">
                            <Button className="left-container-note-btn">{"<"}</Button>
                            <Button className="left-container-note-btn">{">"}</Button>
                        </div>
                    </div>
                    <Divider />
                    <div className="note">
                        {notes.map((note, index) => (
                            <React.Fragment key={index}>
                                <Text>{note}</Text>
                                {index < notes.length - 1 && <Divider />}
                            </React.Fragment>
                        ))}
                    </div>
                </Card>
            </Col>
        </Row>
    );
}

export default LeftBot;