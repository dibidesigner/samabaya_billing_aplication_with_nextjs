import { FaRegEye,FaRegEyeSlash } from "react-icons/fa";
import { IconType } from "react-icons";
import { IoPrint } from "react-icons/io5";
import { MdBlock } from 'react-icons/md';
import { RiDeleteBin6Line } from "react-icons/ri";
import { CgWebsite } from "react-icons/cg";
import { BiSolidDashboard } from "react-icons/bi";
import { GoGraph } from "react-icons/go";
import { FaUsers } from "react-icons/fa6";
import { CiBag1 } from "react-icons/ci";
import { BsCart3 } from "react-icons/bs";
import { LuUsers } from "react-icons/lu";
import { MdOutlineCategory } from "react-icons/md";
import { IoSettingsOutline } from "react-icons/io5";
import { AiOutlineDownload } from "react-icons/ai";
import { LuPower } from "react-icons/lu";
import { FaPlus } from "react-icons/fa";
import { IoCloseCircle } from "react-icons/io5";
import { FaRegKeyboard } from "react-icons/fa6";
import { PiBarcodeLight } from "react-icons/pi";
import { FiSearch } from "react-icons/fi";
import { FaMinus } from "react-icons/fa6";
import { LiaEditSolid } from "react-icons/lia";



const ReactIcons:Record<string, IconType> ={
    openeye: FaRegEye,
    closeeye:FaRegEyeSlash,
    printer:IoPrint,
    block:MdBlock,
    delete:RiDeleteBin6Line,
    website:CgWebsite,
    dashboard:BiSolidDashboard,
    graph:GoGraph,
    groupUsers:FaUsers,
    bag:CiBag1,
    cart:BsCart3,
    twouser:LuUsers,
    category:MdOutlineCategory,
    setting:IoSettingsOutline,
    download:AiOutlineDownload,
    logout:LuPower,
    Add:FaPlus,
    close:IoCloseCircle,
    keyboard:FaRegKeyboard,
    barscan:PiBarcodeLight,
    search:FiSearch,
    minus:FaMinus,
    edit:LiaEditSolid,
}

export default ReactIcons