import Header from "../components/Header";
import Sidebar from "../components/Sidebar";

export default function Mainlayout({children}){
    return (
        <>
        <Header/>
        <Sidebar/>
        <main>{children}</main>
        </>
    );
}