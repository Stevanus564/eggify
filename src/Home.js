import { Layout, Flex, Row, Col } from "antd"
import LeftTop from "./LayoutComponents/LeftTop";
import LeftMiddle from "./LayoutComponents/LeftMiddle";
import RightBottom from "./LayoutComponents/RightBottom";
import LeftBot from "./LayoutComponents/LeftBot";
import RightTop from './LayoutComponents/RightTop'
import "./styles/Home.css"

function Home() {
    return (
        <Layout.Content style={{
            width: '100%',
            height: '100%',
            marginRight: '2vw',
            padding:"0",
            background:"white"
        }}>
            <Flex gap="middle" style={{height: "100%"}}>
                <Col className="left-column" span={18} style={{height: "100%"}}>
                    <LeftTop />
                    <LeftMiddle/>
                    <Row className="left-column-item bottom" style={{height: "100%"}}>
                        <div className="bottom-item">
                            <LeftBot/>
                        </div>
                    </Row>
                </Col>

                <Col className="right-column" flex="auto" style={{padding:"0", background:"white"}}>
                    <RightTop />
                    <RightBottom />
                </Col>
            </Flex>
        </Layout.Content>
    )
}

export default Home;