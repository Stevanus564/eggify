import { Layout, Typography, Input, Switch, Badge, Avatar, Menu } from 'antd';
import {
    SearchOutlined,
    SunFilled,
    MoonFilled,
    BellOutlined,
    UserOutlined,
    HomeOutlined,
    CalendarOutlined,
    BookOutlined,
    SettingOutlined,
    QuestionCircleOutlined,
    CoffeeOutlined,
    DiscordOutlined,
    LogoutOutlined
} from '@ant-design/icons';
import './App.css';
import Telur from './telur.png';
import Home from './Home';

const { Header, Content, Sider } = Layout;
const { Title } = Typography;

function App() {
    const menuItems = [
        { key: '1', icon: <HomeOutlined className="menu-icon"/>, label: 'Home' },
        { key: '2', icon: <CalendarOutlined className="menu-icon"/>, label: 'Calendar' },
        { key: '3', icon: <CoffeeOutlined className="menu-icon"/>, label: 'Meals' },
        { key: '4', icon: <BookOutlined className="menu-icon"/>, label: 'Recipe' },
        { key: '5', icon: <SettingOutlined className="menu-icon"/>, label: 'Setting' },
        { key: '6', icon: <SettingOutlined className="menu-icon"/>, label: 'Setting' },
        { key: '7', icon: <QuestionCircleOutlined className="menu-icon"/>, label: 'Help' },
        { key: '8', label: 'Discord', icon: <DiscordOutlined className="menu-icon"/> },
        { key: '9', label: 'Log out', icon :<LogoutOutlined className="menu-icon"/>}
    ];

    return (
        <div className="App">
            <Layout className="layout">
                <Sider className="sider">
                    <div className="side-container">
                        <div className="logo">
                            <img src={Telur} alt="logo" />
                        </div>
                        <Menu mode="inline" defaultSelectedKeys={['1']} className="menu">
                            {menuItems.slice(0, 7).map((item) => (
                                <Menu.Item key={item.key} icon={item.icon} className="menu-container">
                                    {item.label}
                                </Menu.Item>
                            ))}
                            <div className="menu-spacer" />
                            {menuItems.slice(7).map((item) => (
                                <Menu.Item key={item.key} icon={item.icon} className="menu-container menu-container-bot">
                                    {item.label}
                                </Menu.Item>
                            ))}
                        </Menu>
                    </div>
                </Sider>

                <Layout>
                    <Header className="header">
                        <Title level={1} style={{ color: "#539689", margin: "0" }}>
                            Eggify
                        </Title>
                        <Input className="search-bar" placeholder="Search anything" prefix={<SearchOutlined />}/>
                        <div className="component">
                            <div className="switch-theme">
                                <SunFilled className="icon-theme-sun" />
                                <Switch className="switch-btn" />
                                <MoonFilled className="icon-theme-moon" />
                            </div>
                            <Badge count={3} showZero>
                                <BellOutlined className="bell" />
                            </Badge>
                            <Avatar icon={<UserOutlined />} className="avatar"/>
                        </div>
                    </Header>
                    <Content style={{ padding: '24px', background: "white" }} className="content-main">
                        <Home />
                    </Content>
                </Layout>
            </Layout>
        </div>
    );
}

export default App;