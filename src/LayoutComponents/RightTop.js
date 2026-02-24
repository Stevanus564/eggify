import { Card, Typography, Button, Table, Divider, Checkbox } from "antd";
import React, { useState } from "react";
import { FileImageOutlined, ShoppingCartOutlined } from '@ant-design/icons';
import '../styles/RightTop.css'

const { Title, Text } = Typography;

function RightTop() {
    const [selectedRowKeys, setSelectedRowKeys] = useState([]);

    const onSelectChange = (key, checked) => {
        if (checked) {
            setSelectedRowKeys(prev => [...prev, key]);
        } else {
            setSelectedRowKeys(prev => prev.filter(k => k !== key));
        }
    };

    const columns = [
        {
            title: '',
            key: 'checkbox',
            width: 40,
            render: (_, record) => (
                <Checkbox
                    checked={selectedRowKeys.includes(record.key)}
                    onChange={e => onSelectChange(record.key, e.target.checked)}
                    className="custom-checkbox"
                />
            ),
        },
        {
            dataIndex: "name",
            key: "name",
            render: (text) => (
                <div className="item-cell">
                    <FileImageOutlined className="item-icon" />
                    <span>{text}</span>
                </div>
            ),
        },
        {
            dataIndex: "unit",
            key: "unit",
            align: "right"
        },
    ];

    const data = [
        { key: "1", name: "Eggs", unit: "2 dozens" },
        { key: "2", name: "Chicken Breast", unit: "1.5kg" },
        { key: "3", name: "Cheese", unit: "300gr" },
        { key: "4", name: "Milk", unit: "5ltr" },
        { key: "5", name: "Chocolate", unit: "2pc" },
        { key: "6", name: "Bread", unit: "4pc" },
        { key: "7", name: "Potatoes", unit: "3kg" },
    ];

    return (
        <Card style={{ height: "50%", border: "1px solid black" }} className="right-top-card">
            <div className="right-top-header">
                <Title level={4} className="right-top-title">
                    <ShoppingCartOutlined />
                    Shopping list
                </Title>
                <Text className="see-all">See all &gt;</Text>
            </div>

            <Divider className="right-top-divider" />

            <div className="right-top-content">
                <Table
                    columns={columns}
                    dataSource={data}
                    pagination={false}
                    showHeader={false}
                    size="small"
                    rowKey="key"
                />
            </div>

            <Button type="primary" className="shop-button">
                Shop now
            </Button>
        </Card>
    );
}

export default RightTop;